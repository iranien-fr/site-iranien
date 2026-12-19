/*
 * Pré-rendu SEO d'Iranien.org
 * ---------------------------------------------------------------
 * Les listes (annuaire, associations, agenda, accueil) sont construites
 * en JavaScript à partir de data.js. Ce script ouvre chaque page dans un
 * navigateur, récupère le HTML produit et l'écrit en dur dans la page,
 * pour que Google et les aperçus de partage le lisent sans exécuter de JS.
 * Il ajoute aussi les données structurées (JSON-LD) et met à jour le sitemap.
 * Il génère d'abord les pages par ville (villes.js) et les espaces nationaux (pays.js).
 *
 * À relancer après chaque modification de data.js :
 *    node outils/prerender.js
 * (nécessite Node et Playwright avec Chromium)
 */
const fs = require('fs'), path = require('path'), http = require('http'), vm = require('vm');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const SITE = 'https://iranien.org';
const TODAY = new Date().toISOString().slice(0, 10);

/* Conteneurs remplis par le JS de chaque page */
const TARGETS = {
  'index.html': ['next', 'paysgrid', 'cats'],
  'annuaire.html': ['dir'],
  'associations.html': ['dir'],
  'agenda.html': ['filters', 'list'],
};

const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const write = (f, s) => fs.writeFileSync(path.join(ROOT, f), s);

/* Remplace le contenu d'un <div id="x" ...>…</div> (avec marqueurs pour les passages suivants) */
function fill(html, id, inner) {
  const open = new RegExp(`(<div[^>]*\\bid="${id}"[^>]*>)`);
  const marked = new RegExp(`(<div[^>]*\\bid="${id}"[^>]*>)<!--pre-->[\\s\\S]*?<!--/pre--></div>`);
  const block = `$1<!--pre-->${inner.replace(/\$/g, '$$$$')}<!--/pre--></div>`;
  if (marked.test(html)) return html.replace(marked, block);
  const empty = new RegExp(`(<div[^>]*\\bid="${id}"[^>]*>)</div>`);
  if (!empty.test(html)) throw new Error(`Conteneur #${id} introuvable ou non vide`);
  return html.replace(empty, block);
}

function setJsonLd(html, obj) {
  const tag = `<!--seo:jsonld--><script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script><!--/seo:jsonld-->`;
  if (/<!--seo:jsonld-->[\s\S]*?<!--\/seo:jsonld-->/.test(html)) return html.replace(/<!--seo:jsonld-->[\s\S]*?<!--\/seo:jsonld-->/, tag);
  return html.replace('</head>', tag + '\n</head>');
}

/* Données de data.js, lues hors navigateur pour le JSON-LD */
const sandbox = {}; sandbox.window = sandbox;
vm.runInNewContext(read('data.js'), sandbox);
const D = sandbox;
const iso = x => { const p = D.paysDe(x); return p && !p.autres ? p.code : undefined; };

const splitVille = v => { const m = String(v || '').match(/^(\d{5})\s+(.+)$/); return m ? { postalCode: m[1], addressLocality: m[2] } : { addressLocality: v || undefined }; };

function jsonLdFor(file) {
  const page = `${SITE}/${file === 'index.html' ? '' : file}`;
  if (file === 'index.html') return {
    '@context': 'https://schema.org', '@type': 'WebSite', name: 'Iranien.org', alternateName: 'La maison commune des persanophones de l’espace francophone', url: SITE + '/',
    description: 'Annuaire, associations, agenda culturel et vie pratique des persanophones de l’espace francophone : France, Belgique, Suisse, Canada, Luxembourg et autres pays.',
    inLanguage: ['fr', 'fa'], email: 'contact@iranien.org', sameAs: ['https://www.facebook.com/iranien.org'],
    hasPart: D.PAYS.map(p => ({ '@type': 'WebPage', name: p.nom, url: `${SITE}/${p.slug}/` })),
  };
  if (file === 'associations.html') return {
    '@context': 'https://schema.org', '@type': 'ItemList', name: 'Associations professionnelles persanophones dans l’espace francophone', url: page,
    itemListElement: D.ASSOS.map((a, i) => {
      const m = String(a.ville || '').match(/^(.*?),\s*(\d{5})\s+(.+)$/);
      return { '@type': 'ListItem', position: i + 1, item: {
        '@type': 'Organization', name: a.nom, url: a.web || undefined, description: a.texte || undefined,
        address: m ? { '@type': 'PostalAddress', streetAddress: m[1], postalCode: m[2], addressLocality: m[3], addressRegion: a.region || undefined, addressCountry: iso(a) }
                   : { '@type': 'PostalAddress', addressLocality: a.ville, addressRegion: a.region || undefined, addressCountry: iso(a) },
      } };
    }),
  };
  if (file === 'agenda.html') {
    const t = TODAY;
    /* Seuls les événements avec un vrai lieu (pas les fêtes « en famille » ni les sorties nationales) */
    const evs = D.EVENTS.filter(e => (e.fin || e.d) >= t && e.pays && !['Fête', 'Cinéma'].includes(e.type));
    return {
      '@context': 'https://schema.org', '@type': 'ItemList', name: 'Agenda culturel persan dans l’espace francophone', url: page,
      itemListElement: evs.map((e, i) => {
        const [lieu, ...reste] = e.lieu.split(',');
        return { '@type': 'ListItem', position: i + 1, item: {
          '@type': e.type === 'Exposition' ? 'ExhibitionEvent' : e.type === 'Théâtre' ? 'TheaterEvent' : e.type === 'Concert' ? 'MusicEvent' : 'Event',
          name: e.titre.replace(/\s+/g, ' ').trim(), startDate: e.d, endDate: e.fin || undefined,
          description: e.texte, url: /^https?:/.test(e.lien || '') ? e.lien : page,
          eventStatus: 'https://schema.org/EventScheduled', eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
          location: { '@type': 'Place', name: lieu.trim(), address: { '@type': 'PostalAddress', streetAddress: reste.join(',').trim() || undefined, addressLocality: (e.lieu.match(/Paris|Foix/) || [lieu.trim()])[0], addressCountry: iso(e) } },
        } };
      }),
    };
  }
  if (file === 'annuaire.html') return {
    '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Annuaire international des professionnels persanophones', url: page, inLanguage: 'fr',
    spatialCoverage: D.PAYS.filter(p => !p.autres).map(p => ({ '@type': 'Country', name: p.nom })),
  };
}

require('./villes.js'); /* pages par ville, avant le pré-rendu */
require('./pratique.js'); /* guides « Vie pratique » par pays */
require('./pays.js');   /* espaces nationaux /france/, /belgique/… */
(async () => {
  /* Petit serveur local pour charger les pages telles quelles */
  const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2' };
  const srv = http.createServer((q, r) => {
    const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]).replace(/^\/$/, '/index.html'));
    if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
  }).listen(0);
  const port = srv.address().port;
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.route(u => !u.href.startsWith(`http://127.0.0.1:${port}`), r => r.abort()); /* pas de mesure d'audience ni de polices externes */

  for (const [file, ids] of Object.entries(TARGETS)) {
    /* On recharge d'abord la version sans pré-rendu, pour que le JS parte d'une page vierge */
    let html = read(file);
    for (const id of ids) html = html.replace(new RegExp(`(<div[^>]*\\bid="${id}"[^>]*>)<!--pre-->[\\s\\S]*?<!--/pre--></div>`), '$1</div>');
    write(file, html);
    await page.goto(`http://127.0.0.1:${port}/${file}`, { waitUntil: 'load' });
    for (const id of ids) html = fill(html, id, (await page.$eval('#' + id, e => e.innerHTML)).trim());
    const ld = jsonLdFor(file); if (ld) html = setJsonLd(html, ld);
    write(file, html);
    console.log('✓', file);
  }
  await browser.close(); srv.close();

  /* Sitemap : date du jour pour les pages pré-rendues */
  let sm = read('sitemap.xml');
  for (const file of Object.keys(TARGETS)) {
    const loc = `${SITE}/${file === 'index.html' ? '' : file}`;
    sm = sm.replace(new RegExp(`(<loc>${loc.replace(/\./g, '\\.')}</loc><lastmod>)[^<]*`), `$1${TODAY}`);
  }
  write('sitemap.xml', sm);
  console.log('✓ sitemap.xml');

  /* Version des fichiers communs (?v=…) : évite qu'un navigateur garde une ancienne copie de data.js après une mise à jour */
  const crypto = require('crypto');
  const ver = f => crypto.createHash('md5').update(read(f)).digest('hex').slice(0, 8);
  const V = { 'data.js': ver('data.js'), 'main.js': ver('main.js'), 'style.css': ver('style.css') };
  const pages = [];
  (function walk(d) { for (const e of fs.readdirSync(path.join(ROOT, d), { withFileTypes: true })) {
    if (e.name.startsWith('.') || ['node_modules', 'outils', 'fonts'].includes(e.name)) continue;
    const r = path.join(d, e.name); if (e.isDirectory()) walk(r); else if (r.endsWith('.html')) pages.push(r); } })('');
  for (const f of pages) {
    let h = read(f);
    for (const [n, v] of Object.entries(V)) h = h.replace(new RegExp(`((?:src|href)="/?${n.replace('.', '\\.')})(?:\\?v=[0-9a-f]+)?"`, 'g'), `$1?v=${v}"`);
    write(f, h);
  }
  console.log('✓ versions', V);
})();
