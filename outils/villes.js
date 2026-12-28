/*
 * Pages par ville d'Iranien.org (adresses-iraniennes-<ville>.html), dans chaque espace national
 * Générées à partir de data.js : fiches de l'annuaire et événements de l'agenda.
 * Lancé automatiquement par outils/prerender.js ; peut aussi se lancer seul :
 *    node outils/villes.js
 */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..');
const SITE = 'https://iranien.org';

/* Villes publiées : on ne crée une page que là où il y a assez d'adresses */
const VILLES = [
  { slug: 'paris', nom: 'Paris', fa: 'پاریس', match: /\bParis\b/, intro:
    'La région parisienne réunit la plus grande partie des persanophones de France. Dans le 15<sup>e</sup> arrondissement, la rue des Entrepreneurs et ses environs forment depuis les années 1990 un petit quartier iranien, avec ses épiceries, ses traiteurs et une librairie consacrée au monde persan.' },
  { slug: 'lyon', nom: 'Lyon', fa: 'لیون', match: /\bLyon\b|Villeurbanne/, intro:
    'Restaurants iraniens et afghans, supermarché persan : les adresses persanophones de Lyon et de sa métropole.' },
  { slug: 'strasbourg', nom: 'Strasbourg', fa: 'استراسبورگ', match: /Strasbourg|Schiltigheim|Entzheim|Illkirch/, intro:
    'Strasbourg compte un département d’études persanes à l’université et accueille chaque printemps le festival Strass’Iran, consacré aux arts, à la poésie et au cinéma persans. Voici les adresses de la ville et de ses environs.' },
  { slug: 'nantes', nom: 'Nantes', fa: 'نانت', match: /Nantes|Rezé|Saint-Herblain/, intro:
    'Les adresses persanophones de Nantes et de son agglomération : restaurants, commerces et lieux où l’on parle persan.' },
  { slug: 'marseille', nom: 'Marseille', fa: 'مارسی', match: /Marseille|Aix-en-Provence/, intro:
    'Les adresses persanophones de Marseille et de ses environs : restaurants, commerces et lieux où l’on parle persan.' },
  { slug: 'nice', nom: 'Nice', fa: 'نیس', match: /\bNice\b|Antibes|Cannes/, intro:
    'Les adresses persanophones de Nice et de la Côte d’Azur : restaurants, commerces et lieux où l’on parle persan.' },
  { slug: 'bruxelles', pays: 'BE', nom: 'Bruxelles', fa: 'بروکسل', match: /Bruxelles|Auderghem|Uccle|Etterbeek|Ixelles|Saint-Gilles|Schaerbeek|Woluwe|Anderlecht|Molenbeek|Forest|Jette/, intro:
    'Les adresses persanophones de Bruxelles et de sa région : restaurants iraniens, épicerie persane et lieux où l’on parle persan, du centre-ville à Uccle et Auderghem.' },
  { slug: 'geneve', pays: 'CH', nom: 'Genève', fa: 'ژنو', match: /Genève|Carouge|Vernier|Lancy|Meyrin|Onex|Thônex|Chêne-Bourg|Plan-les-Ouates/, intro:
    'Les adresses persanophones de Genève et de ses environs : restaurants iraniens des Pâquis aux Eaux-Vives, et ateliers où l’on apprend la musique iranienne.' },
  { slug: 'montreal', pays: 'CA', nom: 'Montréal', fa: 'مونترال', match: /Montréal|Laval|Longueuil|Brossard|Candiac|Westmount/, intro:
    'Montréal accueille l’une des plus importantes communautés persanophones du Canada francophone. Voici les restaurants iraniens et afghans de la ville et de ses environs.' },
];
VILLES.sort((a, b) => a.nom.localeCompare(b.nom, 'fr')); /* listes de villes par ordre alphabétique */
const PAYS_DE = v => v.pays || 'FR';

const sandbox = {}; sandbox.window = sandbox; /* comme dans le navigateur : window = contexte global */
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'data.js'), 'utf8'), sandbox);
const D = sandbox, esc = D.esc;
const PX = v => D.PAYS.find(p => p.code === PAYS_DE(v));
const file = v => `adresses-iraniennes-${v.slug}.html`;
const today = new Date().toISOString().slice(0, 10);

function fiche(f) {
  return `<div class="fiche"><b>${esc(f.nom)}</b><span class="cui">${esc(f.cuisine || '')}</span>${esc([f.adresse, f.ville].filter(Boolean).join(', '))}${f.langues ? ' · ' + esc(f.langues) : ''}`
    + `${f.tel ? `<br><a href="tel:${esc(f.tel.replace(/\s/g, ''))}">${esc(f.tel)}</a>` : ''}${f.web ? `<br><a href="${esc(f.web)}" rel="noopener" target="_blank">Site web</a>` : ''}`
    + `${f.verif === false ? `<span class="nv">Fiche non vérifiée par l'établissement · <a href="mailto:contact@iranien.org?subject=${encodeURIComponent('Fiche ' + f.nom + ' – ' + f.ville)}">corriger ou retirer</a></span>` : ''}</div>`;
}

function page(v) {
  const P = PX(v);
  const fs_ = D.FICHES.filter(f => (D.paysDe(f) || {}).code === P.code && v.match.test(f.ville || ''));
  const cats = D.CATS.map(c => [c, fs_.filter(f => f.cat === c[0])]).filter(([, l]) => l.length);
  const evs = D.upcoming().filter(e => (D.paysDe(e) || {}).code === P.code && v.match.test(e.lieu || ''));
  const autres = VILLES.filter(x => x !== v && PAYS_DE(x) === P.code).map(x => `<a href="${file(x)}">${x.nom}</a>`).join('');
  const titre = `Adresses iraniennes à ${v.nom} : restaurants, épiceries, associations – Iranien.org`;
  const noms = cats.map(([c]) => c[1].toLowerCase()).slice(0, 3).join(', ');
  const desc = `${fs_.length} adresses persanophones à ${v.nom} : ${noms}. Annuaire gratuit, indépendant et apolitique des persanophones de toutes origines.`;
  const url = `${SITE}/${file(v)}`;
  const ld = {
    '@context': 'https://schema.org', '@type': 'CollectionPage', name: `Adresses iraniennes et persanophones à ${v.nom}`, url, inLanguage: 'fr',
    about: { '@type': 'City', name: v.nom, containedInPlace: { '@type': 'Country', name: P.nom } },
    breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil international', item: SITE + '/' },
      { '@type': 'ListItem', position: 2, name: P.nom, item: SITE + '/' + P.slug + '/' },
      { '@type': 'ListItem', position: 3, name: v.nom, item: url }] },
  };
  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titre)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Iranien.org">
<meta property="og:title" content="${esc(titre)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/og.png">
<meta property="og:locale" content="${P.locale}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="style.css">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
</head>
<body data-page="annuaire" data-pays="${P.code}">
<header class="top" id="top"></header>
<style>
.dir{display:grid;gap:14px;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));margin-top:26px}
.sec{border:1px solid var(--line);border-radius:18px;padding:18px 20px;background:var(--bg)}
.sec h2{margin:0;font-size:1.25rem}.sec .fa{color:var(--tq);font-size:15px}
.fiche{border-top:1px dashed var(--line);padding-top:10px;margin-top:10px}
.fiche b{display:block}.fiche .cui{display:block;font-size:13.5px;color:var(--tq)}.fiche .nv{display:block;font-size:12.5px;color:var(--mute);margin-top:4px}.cnt{font-size:13.5px;color:var(--mute);margin:8px 0 0}
.wide{grid-column:1/-1}.evs{display:grid;gap:14px;margin-top:18px}
.villes{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.villes a{min-height:40px;display:inline-flex;align-items:center;padding:0 14px;border-radius:999px;border:1px solid var(--line);background:var(--bg)}
.crumb{font-size:14px;color:var(--mute)}.crumb a{color:inherit}
</style>
<section class="band soft">
 <div class="wrap">
  <p class="crumb"><a href="/">Accueil international</a> › <a href="/${P.slug}/">${esc(P.nom)}</a> › ${esc(v.nom)}</p>
  <h1>Adresses iraniennes à ${esc(v.nom)} <span class="fa" style="display:block;font-size:.5em;color:var(--tq);margin-top:10px">نشانی‌های فارسی‌زبانان در ${v.fa}</span></h1>
  <p class="lead">${v.intro}</p>
  <p class="cnt">${fs_.length} adresse${fs_.length > 1 ? 's' : ''} · mise à jour le ${new Date(today).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
  <div class="dir">
${cats.map(([c, l]) => `   <section class="sec${l.length > 6 ? ' wide' : ''}" id="${c[0]}"><h2>${esc(c[1])} à ${esc(v.nom)}</h2><div class="fa">${esc(c[2])}</div><p class="cnt">${l.length} adresse${l.length > 1 ? 's' : ''}</p>${l.map(fiche).join('')}</section>`).join('\n')}
  </div>
${evs.length ? `  <h2 style="margin-top:34px">Prochains rendez-vous à ${esc(v.nom)}</h2>\n  <div class="evs">${evs.map(D.evCard).join('')}</div>\n  <p><a href="/agenda.html?pays=${P.slug}">Tout l'agenda culturel ${esc(P.en)} →</a></p>` : ''}
  <h2 style="margin-top:34px">Vous connaissez une adresse à ${esc(v.nom)} ?</h2>
  <p>Restaurant, commerce, professionnel, professeur ou association où l'on parle persan : l'inscription est gratuite. <a class="btn" href="/proposer.html?pays=${P.slug}#fiche">Proposer une adresse</a></p>
  <h2 style="margin-top:34px">${autres ? 'Les autres villes' : 'Plus d’adresses'}</h2>
  <div class="villes">${autres}<a href="/${P.slug}/">Tout l’espace ${esc(P.nom)}</a><a href="/">Autres pays</a></div>
 </div>
</section>
<footer class="tile foot" id="foot"></footer>
<script src="data.js"></script>
<script src="main.js"></script>
<script data-goatcounter="https://iranien.goatcounter.com/count" async src="https://gc.zgo.at/count.v5.js" crossorigin="anonymous" integrity="sha384-atnOLvQb9t+jTSipvd75X2yginT4PjVbqDdlJAmxMm+wYElFmeR6EmLP5bYeoRVQ"></script>
</body>
</html>
`;
}

function main() {
  for (const v of VILLES) { fs.writeFileSync(path.join(ROOT, file(v)), page(v)); console.log('✓', file(v)); }
  /* bloc de liens « Par ville » dans l'annuaire (HTML en dur, hors zone remplie par le JS) */
  const a = path.join(ROOT, 'annuaire.html');
  let s = fs.readFileSync(a, 'utf8');
  const bloc = `<!--villes--><p class="villes-annu" style="margin-top:18px"><b>Pages ville :</b> ${VILLES.map(v => `<a href="${file(v)}">${v.nom}</a>`).join(' · ')}</p><!--/villes-->`;
  s = /<!--villes-->[\s\S]*?<!--\/villes-->/.test(s) ? s.replace(/<!--villes-->[\s\S]*?<!--\/villes-->/, bloc) : s.replace('<div class="dir" id="dir">', bloc + '\n  <div class="dir" id="dir">');
  fs.writeFileSync(a, s);
  /* sitemap */
  let sm = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
  for (const v of VILLES) {
    const loc = `${SITE}/${file(v)}`, line = `  <url><loc>${loc}</loc><lastmod>${today}</lastmod></url>`;
    sm = sm.includes(`<loc>${loc}</loc>`) ? sm.replace(new RegExp(`  <url><loc>${loc.replace(/\./g, '\\.')}</loc>.*</url>`), line) : sm.replace('</urlset>', line + '\n</urlset>');
  }
  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sm);
}

module.exports = { VILLES, file };
if (require.main === module) main(); else main();
