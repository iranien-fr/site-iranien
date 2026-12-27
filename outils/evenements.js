/* Données structurées d'un événement (schema.org/Event), déduites de la ligne de data.js.
   Heure, prix et ville sont lus dans « texte » et « lieu ». Champs facultatifs de data.js :
   artistes : ["Nom", …] (un groupe s'écrit "groupe:Nom") ; orga : "Organisateur" ; img : "a-la-une/img/x.jpg".
   Règle : une information inconnue est omise, jamais inventée. */
const FUSEAUX = { FR: 'Europe/Paris', BE: 'Europe/Brussels', CH: 'Europe/Zurich', LU: 'Europe/Luxembourg' };
const VILLES_CA = { 'Montréal': 'America/Toronto', 'Québec': 'America/Toronto', 'Ottawa': 'America/Toronto', 'Toronto': 'America/Toronto', 'Vancouver': 'America/Vancouver' };
const horodate = (jour, h, m, tz) => {
  const hm = `${jour}T${String(h).padStart(2, '0')}:${m || '00'}:00`;
  const o = new Intl.DateTimeFormat('en-US', { timeZone: tz, timeZoneName: 'longOffset' }).formatToParts(new Date(hm + 'Z')).find(p => p.type === 'timeZoneName').value;
  return hm + (o.replace('GMT', '') || '+00:00');
};
module.exports = (e, { SITE, page, code }) => {
  const parts = e.lieu.split(',').map(s => s.trim());
  const nom = parts.shift(), fin = parts.length ? parts.pop() : nom;
  const ville = fin.replace(/^\d{4,5}\s+/, '').replace(/\s*\(.*\)$/, '').replace(/\s+\d{1,2}er?$/, '');
  const arr = fin.match(/^Paris (\d{1,2})er?$/), cp = fin.match(/^(\d{4,5})\s/);
  const lien = /^https?:/.test(e.lien || '') ? e.lien : page;
  const tz = FUSEAUX[code] || VILLES_CA[ville];
  let debut = e.d, end = e.fin || undefined;
  /* Horaires : seulement pour une date unique (ceux d'une exposition sont des heures d'ouverture) */
  const h = !e.fin && tz && (e.texte.match(/spectacle à (\d{1,2})\sh(?:\s(\d{2}))?/) || e.texte.match(/(?:^|[\s,])(\d{1,2})\sh(?:\s(\d{2}))?(?!\w)/));
  if (h) {
    debut = horodate(e.d, h[1], h[2], tz);
    const f = e.texte.match(/[Dd]e \d{1,2}\sh(?:\s\d{2})? à (\d{1,2})\sh(?:\s(\d{2}))?/);
    if (f && +f[1] > +h[1]) end = horodate(e.d, f[1], f[2], tz);
  } else if (!e.fin) end = e.d;
  /* Tarif : le plus bas annoncé */
  const prix = [...e.texte.matchAll(/(\d+(?:,\d+)?)(?:\sà\s\d+(?:,\d+)?)?\s€/g)].map(m => +m[1].replace(',', '.'));
  const gratuit = /\bgratuit\b|entrée libre/i.test(e.texte);
  const offers = prix.length || gratuit ? { '@type': 'Offer', price: prix.length ? Math.min(...prix) : 0, priceCurrency: { CA: 'CAD', CH: 'CHF' }[code] || 'EUR', url: lien } : undefined;
  return {
    '@type': { Exposition: 'ExhibitionEvent', 'Théâtre': 'TheaterEvent', Concert: 'MusicEvent' }[e.type] || 'Event',
    name: e.titre.replace(/\s+/g, ' ').trim(), startDate: debut, endDate: end, description: e.texte, url: lien,
    image: e.img ? [`${SITE}/${e.img}`] : undefined,
    eventStatus: 'https://schema.org/EventScheduled', eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: { '@type': 'Place', name: nom, address: { '@type': 'PostalAddress', streetAddress: parts.join(', ') || undefined,
      postalCode: arr ? '750' + arr[1].padStart(2, '0') : cp ? cp[1] : undefined, addressLocality: ville, addressCountry: code } },
    performer: e.artistes ? e.artistes.map(a => a.startsWith('groupe:') ? { '@type': 'PerformingGroup', name: a.slice(7) } : { '@type': 'Person', name: a }) : undefined,
    organizer: e.orga ? { '@type': 'Organization', name: e.orga } : undefined,
    offers,
  };
};
