/*
 * Espaces nationaux d'Iranien.org : une page /<slug>/ par pays déclaré dans PAYS (data.js)
 * ---------------------------------------------------------------
 * Ajouter un pays = ajouter une ligne dans PAYS, puis lancer :
 *    node outils/prerender.js      (ou seulement : node outils/pays.js)
 * Rien n'est inventé : chaque page n'affiche que les fiches, associations et
 * événements réellement présents dans data.js. Un espace encore peu alimenté
 * affiche un appel à contributions et n'est pas proposé aux moteurs de recherche
 * (noindex, absent du sitemap) tant qu'il n'a pas assez de contenu.
 */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..');
const SITE = 'https://iranien.org';
const SEUIL = 5; /* nombre minimal d'adresses pour qu'un espace soit indexé */
const { VILLES, file: villeFile } = require('./villes.js');
const { GUIDES, fichier: guideFile } = require('./pratique.js');

const sandbox = {}; sandbox.window = sandbox;
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'data.js'), 'utf8'), sandbox);
const D = sandbox, esc = D.esc;
const today = new Date().toISOString().slice(0, 10);
const code = x => (D.paysDe(x) || {}).code;
const compte = (l, k) => { const m = new Map(); for (const x of l) { const v = k(x); if (v) m.set(v, (m.get(v) || 0) + 1); } return [...m].sort((a, b) => a[0].localeCompare(b[0], 'fr')); };
const pl = (n, s) => `${n} ${s}${n > 1 ? 's' : ''}`;

function page(p) {
  const fiches = D.FICHES.filter(f => code(f) === p.code);
  const assos = D.ASSOS.filter(a => code(a) === p.code);
  const evs = D.upcoming().filter(e => e.pays && code(e) === p.code);
  const indexable = fiches.length >= SEUIL;
  const url = `${SITE}/${p.slug}/`;
  const q = `?pays=${p.slug}`;
  const titre = p.autres
    ? 'Persanophones dans les autres pays francophones : annuaire, associations, agenda – Iranien.org'
    : `Persanophones ${p.en} : annuaire, associations, agenda – Iranien.org`;
  const desc = p.autres
    ? 'Adresses, associations, professionnels et événements persanophones dans les pays qui n’ont pas encore leur propre espace sur Iranien.org.'
    : fiches.length
      ? `${pl(fiches.length, 'adresse')} persanophone${fiches.length > 1 ? 's' : ''} ${p.en} : professionnels, commerces, restaurants, associations, services et événements culturels. Annuaire gratuit, indépendant et apolitique.`
      : `L’espace ${p.nom} d’Iranien.org : adresses, associations, professionnels, commerces, services et événements persanophones ${p.en}. Inscription gratuite.`;
  const h1 = p.autres ? 'Persanophones dans les autres pays' : `Persanophones ${p.en}`;
  const h1fa = p.autres ? 'فارسی‌زبانان در کشورهای دیگر' : `فارسی‌زبانان ${p.fa}`;
  const intro = p.autres
    ? 'Cet espace regroupe les adresses et les événements des pays qui n’ont pas encore leur propre rubrique. Dès qu’un pays rassemble assez de contributions, il reçoit son espace dédié.'
    : `L’espace ${esc(p.nom)} d’Iranien.org ${fiches.length ? 'réunit' : 'est destiné à réunir'} les informations locales utiles aux persanophones ${esc(p.en)} et à tous ceux qui aiment la culture persane : associations, professionnels, commerces, services et événements.`;
  const autresPays = D.PAYS.filter(x => x !== p).map(x => `<a href="/${x.slug}/">${esc(x.nom)}</a>`).join('');
  const ld = {
    '@context': 'https://schema.org', '@type': 'CollectionPage', name: h1, url, inLanguage: 'fr', description: desc,
    isPartOf: { '@type': 'WebSite', name: 'Iranien.org', url: SITE + '/', sameAs: ['https://www.facebook.com/iranien.org'] },
    breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil international', item: SITE + '/' },
      { '@type': 'ListItem', position: 2, name: p.nom, item: url }] },
  };
  if (!p.autres) { ld.about = { '@type': 'Country', name: p.nom }; ld.spatialCoverage = { '@type': 'Country', name: p.nom }; }

  /* Annuaire */
  const cats = D.CATS.map(c => [c, fiches.filter(f => f.cat === c[0]).length]).filter(([, n]) => n);
  const regs = compte(fiches, f => f.region);
  const villes = compte(fiches, f => D.villeNom(f.ville));
  const paysAutres = p.autres ? compte(fiches, f => f.paysNom || '') : [];
  const pagesVille = VILLES.filter(v => (v.pays || 'FR') === p.code);
  const annuaire = fiches.length ? `
  ${fiches.length <= 30 ? `<div class="grid" style="margin-top:20px">${fiches.map(f => `<div class="card"><span class="chip tq">${esc((D.CATS.find(c => c[0] === f.cat) || [, ''])[1])}</span><h3 style="font-size:21px;margin:4px 0 0">${esc(f.nom)}</h3><p style="margin:0;color:var(--tq);font-size:14px">${esc(f.cuisine || '')}</p><p style="margin:0">${esc([f.adresse, f.ville].filter(Boolean).join(', '))}${f.tel ? `<br><a href="tel:${esc(f.tel.replace(/\s/g, ''))}">${esc(f.tel)}</a>` : ''}${f.web ? `<br><a href="${esc(f.web)}" rel="noopener" target="_blank">Site web</a>` : ''}</p>${f.verif === false ? `<p class="note" style="margin:4px 0 0">Fiche non vérifiée par l’établissement · <a href="mailto:contact@iranien.org?subject=${encodeURIComponent('Fiche ' + f.nom + ' – ' + f.ville)}">corriger ou retirer</a></p>` : ''}</div>`).join('')}</div>` : ''}
  <div class="cats" style="margin-top:20px">${cats.map(([c, n]) => `<a class="cat" href="/annuaire.html${q}#${c[0]}"><b>${esc(c[1])}</b><span class="fa">${esc(c[2])}</span><span class="cnt">${pl(n, 'adresse')}</span></a>`).join('')}</div>
  ${paysAutres.length ? `<h3 style="margin-top:28px">Par pays</h3><div class="villes">${paysAutres.map(([v, n]) => `<span class="pill">${esc(v)} <small>${n}</small></span>`).join('')}</div>` : ''}
  ${regs.length ? `<h3 style="margin-top:28px">Par ${esc(p.div.toLowerCase())}</h3><div class="villes">${regs.map(([r, n]) => `<a href="/annuaire.html${q}&amp;region=${encodeURIComponent(r)}">${esc(r)} <small>${n}</small></a>`).join('')}</div>` : ''}
  ${villes.length ? `<h3 style="margin-top:22px">Par ville</h3><div class="villes">${villes.map(([v, n]) => `<a href="/annuaire.html${q}&amp;ville=${encodeURIComponent(v)}">${esc(v)} <small>${n}</small></a>`).join('')}</div>` : ''}
  ${pagesVille.length ? `<h3 style="margin-top:22px">Guides par ville</h3><div class="villes">${pagesVille.map(v => `<a href="/${villeFile(v)}">Adresses iraniennes à ${esc(v.nom)}</a>`).join('')}</div>` : ''}
  <p style="margin-top:22px;display:flex;flex-wrap:wrap;gap:12px"><a class="btn" href="/annuaire.html${q}">Tout l’annuaire ${esc(p.en)}</a><a class="btn ghost" href="/proposer.html${q}#fiche">Inscrire une activité</a></p>`
    : `
  <div class="card vide" style="margin-top:20px"><h3>Espace en construction<span class="fa">در حال ساخت</span></h3>
   <p>Aucune adresse n’est encore référencée ${esc(p.en)}. Cet espace s’enrichira grâce à vos propositions : professionnels, commerces, restaurants, professeurs, artistes ou associations où l’on parle persan. L’inscription est gratuite et chaque fiche est relue avant publication.</p>
   <p style="display:flex;flex-wrap:wrap;gap:12px;margin:6px 0 0"><a class="btn" href="/proposer.html${q}#fiche">Proposer une adresse</a><a class="btn ghost" href="/proposer.html${q}#benevole">Devenir correspondant bénévole</a></p></div>`;

  const assosHtml = assos.length
    ? `<div class="grid" style="margin-top:18px">${assos.map(a => `<div class="card"><h3 style="font-size:20px">${esc(a.nom)}</h3><p class="note" style="margin:0">${esc(a.ville || '')}</p>${a.texte ? `<p style="margin:0">${esc(a.texte)}</p>` : ''}${a.web ? `<a href="${esc(a.web)}" rel="noopener" target="_blank">Site de l’association →</a>` : ''}</div>`).join('')}</div>
  <p style="margin-top:18px"><a href="/associations.html${q}">Toutes les associations professionnelles ${esc(p.en)} →</a></p>`
    : `<p class="note" style="font-size:15px">Aucune association professionnelle n’est encore référencée ${esc(p.en)}. <a href="/proposer.html${q}#association">Référencer une association</a>.</p>`;

  const portail = GUIDES[p.code]
    ? `<a class="card" href="/${guideFile(p)}" style="text-decoration:none;color:inherit"><span class="chip">Vie pratique · <span class="fa">راهنمای زندگی</span></span><h3>Démarches ${esc(p.en)}</h3><p>Séjour, traduction, diplômes, santé, permis, banque et langue : les démarches courantes et les liens officiels.</p><span style="color:var(--tq);font-weight:600">Ouvrir le guide →</span></a>`
    : p.portail
      ? `<a class="card" href="${p.portail[1]}" rel="noopener" target="_blank" style="text-decoration:none;color:inherit"><span class="chip">Vie pratique · <span class="fa">راهنمای زندگی</span></span><h3>Démarches ${esc(p.en)}</h3><p>Le portail officiel ${esc(p.portail[0])} oriente vers les services compétents. Seul le site officiel fait foi.</p><span style="color:var(--tq);font-weight:600">${esc(p.portail[0])} →</span></a>`
      : `<a class="card" href="/pratique.html" style="text-decoration:none;color:inherit"><span class="chip">Vie pratique · <span class="fa">راهنمای زندگی</span></span><h3>Convertisseur de dates</h3><p>Passer du calendrier persan au calendrier grégorien, et les portails officiels des pays francophones.</p><span style="color:var(--tq);font-weight:600">Ouvrir le guide →</span></a>`;

  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titre)}</title>
<meta name="description" content="${esc(desc)}">
${indexable ? '' : '<meta name="robots" content="noindex, follow">\n'}<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Iranien.org">
<meta property="og:title" content="${esc(titre)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/og.png">
<meta property="og:locale" content="${p.locale}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/style.css">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
</head>
<body data-page="pays" data-pays="${p.code}">
<header class="top" id="top"></header>
<style>
.cats{display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(min(100%,230px),1fr))}
.cat{display:flex;flex-direction:column;gap:2px;padding:16px 18px;border-radius:16px;background:var(--bg);border:1px solid var(--line);text-decoration:none;color:var(--ink);min-height:44px}
.cat:hover{border-color:var(--tq);color:var(--tq)}.cat b{font-weight:600}.cat .cnt{font-size:13px;color:var(--tq);margin-top:4px}.cat .fa{font-size:14px;color:var(--mute)}
.villes{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.villes a,.villes .pill{min-height:40px;display:inline-flex;align-items:center;gap:6px;padding:0 14px;border-radius:999px;border:1px solid var(--line);background:var(--bg);text-decoration:none;color:var(--ink)}
.villes a:hover{border-color:var(--tq);color:var(--tq)}.villes small{color:var(--tq);font-weight:600}
.switch{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}.switch a{min-height:40px;display:inline-flex;align-items:center;padding:0 14px;border-radius:999px;border:1px solid var(--line);background:var(--bg);text-decoration:none;color:var(--ink);font-size:14.5px}.switch a:hover{border-color:var(--tq);color:var(--tq)}.switch a.home{border-color:var(--tq);color:var(--tq);font-weight:600}
.stats{display:flex;flex-wrap:wrap;gap:10px 22px;margin-top:14px;font-size:15px;color:var(--mute)}.stats b{color:var(--tq);font-size:20px;font-family:var(--serif)}
.vide{border-style:dashed;background:var(--soft)}
.split{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:18px}
</style>
<section class="band soft">
 <div class="wrap">
  <p class="crumb"><a href="/">Accueil international</a> › ${esc(p.nom)}</p>
  <h1>${esc(h1)} <span class="fa" style="display:block;font-size:.5em;color:var(--tq);margin-top:10px">${h1fa}</span></h1>
  <p class="lead">${intro}</p>
  <p class="stats"${fiches.length || assos.length || evs.length ? '' : ' hidden'}><span><b>${fiches.length}</b> adresse${fiches.length > 1 ? 's' : ''}</span><span><b>${assos.length}</b> association${assos.length > 1 ? 's' : ''} professionnelle${assos.length > 1 ? 's' : ''}</span><span><b id="nbev">${evs.length}</b> événement${evs.length > 1 ? 's' : ''} à venir</span></p>
  <nav class="switch" aria-label="Changer de pays"><a class="home" href="/">← Accueil international</a>${autresPays}</nav>
 </div>
</section>

<section class="band">
 <div class="wrap">
  <h2>L’annuaire ${esc(p.en)}<span class="fa">راهنمای مشاغل و خدمات</span></h2>${annuaire}
 </div>
</section>

<section class="band soft">
 <div class="wrap">
  <h2>Prochains rendez-vous ${esc(p.en)}<span class="fa">رویدادهای پیش رو</span></h2>
  <div class="evs" id="evs" data-pays="${p.code}" style="margin-top:18px">${evs.length ? evs.slice(0, 6).map(D.evCard).join('') : `<p>Aucun événement annoncé ${esc(p.en)} pour l’instant. <a href="/proposer.html${q}#evenement">Annoncer un événement</a>.</p>`}</div>
  <p style="margin-top:18px"><a href="/agenda.html${q}">Agenda ${esc(p.en)} →</a> · <a href="/agenda.html">Agenda international →</a></p>
 </div>
</section>

<section class="band">
 <div class="wrap">
  <h2>Associations professionnelles ${esc(p.en)}<span class="fa">انجمن‌های حرفه‌ای</span></h2>
  ${assosHtml}
 </div>
</section>

<section class="band soft">
 <div class="wrap">
  <h2>Vie pratique et culture<span class="fa">زندگی روزمره و فرهنگ</span></h2>
  <p class="lead">La langue, la littérature, l’histoire et la culture persanes forment un espace commun, accessible depuis tous les pays.</p>
  <div class="split" style="margin-top:18px">
   ${portail}
   <a class="card" href="/culture.html" style="text-decoration:none;color:inherit"><span class="chip tq">Culture · <span class="fa">فرهنگ</span></span><h3>Langue, poètes et fêtes</h3><p>Norouz, Yalda, Ferdowsi, Hafez, Rûmî, l’alphabet persan, les prénoms et leur sens.</p><span style="color:var(--tq);font-weight:600">Découvrir →</span></a>
   <a class="card" href="/cuisine.html" style="text-decoration:none;color:inherit"><span class="chip">Cuisine · <span class="fa">آشپزی</span></span><h3>Recettes pas à pas</h3><p>Les grands classiques de la table persane, avec des ingrédients faciles à trouver.</p><span style="color:var(--tq);font-weight:600">Voir les recettes →</span></a>
   <a class="card" href="/decouvrir-iran.html" style="text-decoration:none;color:inherit"><span class="chip pom">Histoire · <span class="fa">تاریخ</span></span><h3>Découvrir l’Iran</h3><p>Villes, sites et patrimoine : une carte pour voyager à travers l’histoire.</p><span style="color:var(--tq);font-weight:600">Explorer →</span></a>
  </div>
 </div>
</section>
<footer class="tile foot" id="foot"></footer>
<script src="/data.js"></script>
<script src="/main.js"></script>
<script>
{ /* rafraîchit les rendez-vous à l'affichage (les événements passés disparaissent) */
 const box = document.getElementById('evs'), c = box.dataset.pays, p = PAYS.find(x => x.code === c);
 const l = upcoming().filter(e => e.pays && (paysDe(e) || {}).code === c);
 document.getElementById('nbev').textContent = l.length;
 box.innerHTML = l.length ? l.slice(0, 6).map(evCard).join('') : '<p>Aucun événement annoncé ' + esc(p.en) + ' pour l’instant. <a href="/proposer.html?pays=' + p.slug + '#evenement">Annoncer un événement</a>.</p>';
}
</script>
<script data-goatcounter="https://iranien.goatcounter.com/count" async src="https://gc.zgo.at/count.v5.js" crossorigin="anonymous" integrity="sha384-atnOLvQb9t+jTSipvd75X2yginT4PjVbqDdlJAmxMm+wYElFmeR6EmLP5bYeoRVQ"></script>
</body>
</html>
`;
}

function main() {
  let sm = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
  for (const p of D.PAYS) {
    const dir = path.join(ROOT, p.slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), page(p));
    const n = D.FICHES.filter(f => code(f) === p.code).length;
    const loc = `${SITE}/${p.slug}/`, line = `  <url><loc>${loc}</loc><lastmod>${today}</lastmod></url>`;
    const re = new RegExp(`  <url><loc>${loc.replace(/[./]/g, '\\$&')}</loc>.*</url>\\n?`);
    sm = sm.replace(re, '');
    if (n >= SEUIL) sm = sm.replace('</urlset>', line + '\n</urlset>');
    console.log('✓', `${p.slug}/`, n >= SEUIL ? `(indexé, ${n} adresses)` : `(noindex, ${n} adresse${n > 1 ? 's' : ''})`);
  }
  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sm);
}

module.exports = { main };
main();
