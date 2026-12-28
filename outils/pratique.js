/*
 * Guides « Vie pratique » par pays : /<slug>/vie-pratique.html
 * Même modèle pour chaque pays (huit fiches : séjour, traduction, diplômes,
 * professions de santé, permis, assurance maladie, banque, langue), avec à
 * chaque fois le lien vers le site officiel, seul à faire foi.
 * Ajouter un pays = ajouter une entrée dans GUIDES (code ISO de PAYS dans data.js).
 * Lancé par outils/prerender.js ; peut aussi se lancer seul : node outils/pratique.js
 */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..');
const SITE = 'https://iranien.org';
const sandbox = {}; sandbox.window = sandbox;
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'data.js'), 'utf8'), sandbox);
const D = sandbox, esc = D.esc;
const today = new Date().toISOString().slice(0, 10);

/* [rubrique, titre, texte, libellé du lien, adresse] */
const GUIDES = {
  FR: { intro: 'Les démarches qui reviennent le plus souvent quand on s’installe en France.', cartes: [
    ['Séjour', 'Titre de séjour', 'Les demandes et renouvellements se font en ligne sur le site de l’Administration numérique pour les étrangers en France (ANEF). Un conseil : anticipez, les délais peuvent être longs.', 'Site de l’ANEF', 'https://administration-etrangers-en-france.interieur.gouv.fr/'],
    ['Documents', 'Traduction officielle', 'Actes de naissance, de mariage ou diplômes doivent souvent être traduits par un traducteur expert agréé près une cour d’appel. Vérifiez auprès de l’administration ce qu’elle exige.', 'Traducteurs dans l’annuaire', '/annuaire.html?pays=france#traducteurs'],
    ['Études et travail', 'Reconnaissance des diplômes', 'Le centre ENIC-NARIC France, géré par France Éducation international, délivre des attestations de comparabilité pour les diplômes obtenus à l’étranger.', 'France Éducation international', 'https://www.france-education-international.fr/'],
    ['Santé', 'Médecins, pharmaciens, dentistes diplômés hors UE', 'L’autorisation d’exercer passe par les épreuves de vérification des connaissances organisées par le Centre national de gestion (CNG), puis un parcours de consolidation des compétences.', 'Site du CNG', 'https://www.cng.sante.fr/'],
    ['Mobilité', 'Permis de conduire', 'Un permis obtenu hors de l’Union européenne n’est valable en France que pour une durée limitée après l’installation. Son échange dépend des accords entre pays : vérifiez sur le site de l’ANTS.', 'Site de l’ANTS', 'https://ants.gouv.fr/'],
    ['Santé', 'Assurance maladie', 'L’inscription à la Sécurité sociale, la carte Vitale et le choix d’un médecin traitant se font auprès de l’Assurance maladie. Des médecins qui parlent persan figurent dans l’annuaire.', 'Site ameli.fr', 'https://www.ameli.fr/'],
    ['Argent', 'Ouvrir un compte bancaire', 'Toute personne résidant en France a droit à un compte bancaire. En cas de refus, la Banque de France peut désigner une banque qui sera obligée de l’ouvrir : c’est le « droit au compte ».', 'Banque de France', 'https://www.banque-france.fr/'],
    ['Langue', 'Apprendre le français', 'Cours municipaux, associations, universités, formations financées… Le portail officiel de l’administration recense les possibilités. Des cours sont aussi référencés dans l’annuaire.', 'Service-public.fr', 'https://www.service-public.fr/'],
  ]},
  BE: { intro: 'Les démarches qui reviennent le plus souvent quand on s’installe en Belgique. Selon la région (Bruxelles, Wallonie, Flandre), certains services diffèrent.', cartes: [
    ['Séjour', 'Titre de séjour', 'Les visas et autorisations de séjour relèvent de l’Office des étrangers (SPF Intérieur). À l’arrivée, il faut se présenter rapidement à l’administration communale du lieu de résidence pour être inscrit et recevoir son titre de séjour.', 'Office des étrangers', 'https://dofi.ibz.be/fr'],
    ['Documents', 'Traduction officielle', 'Les actes et diplômes rédigés en persan doivent en général être traduits par un traducteur juré, et parfois légalisés. Vérifiez auprès de l’administration ce qu’elle exige.', 'Traducteurs dans l’annuaire', '/annuaire.html?pays=belgique#traducteurs'],
    ['Études et travail', 'Équivalence des diplômes', 'Dans la partie francophone du pays, les équivalences sont délivrées par les services de la Fédération Wallonie-Bruxelles, qui distinguent l’enseignement secondaire et l’enseignement supérieur. En Flandre, l’organisme compétent est flamand.', 'Équivalences (Fédération Wallonie-Bruxelles)', 'https://equivalences.cfwb.be/'],
    ['Santé', 'Professions de santé diplômées hors UE', 'Pour exercer, il faut d’abord obtenir l’équivalence du diplôme, puis le visa et l’agrément délivrés par les autorités de santé. Le portail fédéral oriente vers le service compétent.', 'Belgium.be', 'https://www.belgium.be/fr'],
    ['Mobilité', 'Permis de conduire', 'Un permis étranger n’est reconnu que pour une durée limitée après l’inscription en Belgique. Son échange se fait à la commune et dépend des accords avec le pays qui l’a délivré.', 'Belgium.be', 'https://www.belgium.be/fr'],
    ['Santé', 'Assurance maladie', 'En Belgique, l’assurance maladie est obligatoire : il faut s’affilier à une mutualité de son choix (ou à la CAAMI, caisse publique). C’est la condition pour être remboursé de ses soins.', 'S’affilier à une mutualité', 'https://www.socialsecurity.be/citizen/fr/sante/s-affilier-a-une-mutualite'],
    ['Argent', 'Ouvrir un compte bancaire', 'Toute personne résidant légalement dans l’Union européenne a droit à un compte bancaire de base. Une pièce d’identité et un justificatif d’adresse sont généralement demandés.', 'Belgium.be', 'https://www.belgium.be/fr'],
    ['Langue', 'Apprendre le français ou le néerlandais', 'Selon la région, les parcours d’intégration proposent des cours de langue et d’orientation citoyenne. Communes, associations et universités organisent aussi des cours.', 'Belgium.be', 'https://www.belgium.be/fr'],
  ]},
  CH: { intro: 'Les démarches qui reviennent le plus souvent quand on s’installe en Suisse. Beaucoup relèvent du canton : renseignez-vous aussi auprès de votre commune.', cartes: [
    ['Séjour', 'Autorisation de séjour', 'Le Secrétariat d’État aux migrations (SEM) fixe les règles d’entrée, de séjour et de travail. Les demandes et prolongations d’autorisations (L, B, C) sont traitées par l’office cantonal des migrations.', 'Secrétariat d’État aux migrations', 'https://www.sem.admin.ch/fr'],
    ['Documents', 'Traduction officielle', 'Les actes et diplômes en persan doivent en général être traduits par un traducteur reconnu, parfois avec légalisation. Les exigences varient selon le canton et l’administration concernée.', 'Traducteurs dans l’annuaire', '/annuaire.html?pays=suisse#traducteurs'],
    ['Études et travail', 'Reconnaissance des diplômes', 'Il n’y a pas d’autorité unique : selon la profession, c’est le SEFRI, Swiss ENIC ou un autre organisme. Le portail reconnaissance.swiss du SEFRI indique si une reconnaissance est nécessaire et à qui s’adresser.', 'SEFRI – reconnaissance', 'https://www.sbfi.admin.ch/fr/qualifications-professionnelles-etrangeres-en-suisse'],
    ['Santé', 'Professions de santé diplômées hors UE', 'Les professions médicales sont réglementées : la reconnaissance du diplôme passe par l’organisme fédéral compétent, puis l’autorisation de pratiquer est délivrée par le canton.', 'SEFRI – reconnaissance', 'https://www.sbfi.admin.ch/fr/qualifications-professionnelles-etrangeres-en-suisse'],
    ['Mobilité', 'Permis de conduire', 'Un permis étranger n’est valable que pour une durée limitée après l’arrivée en Suisse. Son échange se fait auprès de l’office cantonal de la circulation.', 'ch.ch', 'https://www.ch.ch/fr/'],
    ['Santé', 'Assurance maladie', 'L’assurance de base est obligatoire : vous avez trois mois après votre arrivée pour vous affilier à une caisse-maladie de votre choix, et vous êtes couvert rétroactivement pendant ce délai.', 'ch.ch – assurance maladie', 'https://www.ch.ch/fr/assurance-maladie'],
    ['Argent', 'Ouvrir un compte bancaire', 'Un titre de séjour et une adresse en Suisse sont en général demandés. Comparez les frais : ils varient beaucoup d’une banque à l’autre.', 'ch.ch', 'https://www.ch.ch/fr/'],
    ['Langue', 'Apprendre la langue de son canton', 'Français, allemand, italien ou romanche selon le canton : les cantons et les communes soutiennent des cours d’intégration. Des cours sont aussi référencés dans l’annuaire.', 'ch.ch', 'https://www.ch.ch/fr/'],
  ]},
  CA: { intro: 'Les démarches qui reviennent le plus souvent quand on s’installe au Canada. Beaucoup relèvent de la province ou du territoire (au Québec, par exemple) : renseignez-vous aussi auprès d’eux.', cartes: [
    ['Séjour', 'Immigration et résidence', 'Visas, permis d’études et de travail, résidence permanente et citoyenneté relèvent d’Immigration, Réfugiés et Citoyenneté Canada (IRCC). Le Québec a en plus ses propres programmes de sélection.', 'Immigration et citoyenneté (Canada.ca)', 'https://www.canada.ca/fr/services/immigration-citoyennete.html'],
    ['Documents', 'Traduction officielle', 'Pour IRCC, un document en persan doit être accompagné d’une traduction française ou anglaise ; si le traducteur n’est pas agréé, il faut aussi un affidavit. Vérifiez les exigences de chaque organisme.', 'Traducteurs dans l’annuaire', '/annuaire.html?pays=canada#traducteurs'],
    ['Études et travail', 'Évaluation des diplômes', 'Le Centre d’information canadien sur les diplômes internationaux (CICDI) oriente vers l’organisme compétent pour faire évaluer ses diplômes, selon la province et la profession.', 'CICDI', 'https://www.cicdi.ca'],
    ['Santé', 'Professions de santé diplômées à l’étranger', 'Les professions de santé sont réglementées par province : l’autorisation d’exercer relève de l’ordre ou du collège professionnel de la province où l’on souhaite travailler.', 'CICDI', 'https://www.cicdi.ca'],
    ['Mobilité', 'Permis de conduire', 'Le permis relève de chaque province ou territoire : un permis étranger n’est valable que pour une période limitée, et son échange dépend des ententes avec le pays qui l’a délivré.', 'Canada.ca', 'https://www.canada.ca/fr.html'],
    ['Santé', 'Assurance maladie', 'Chaque province gère son régime d’assurance maladie public ; un délai d’attente peut s’appliquer après l’arrivée. Il est prudent de prévoir une assurance privée pendant cette période.', 'Canada.ca', 'https://www.canada.ca/fr.html'],
    ['Argent', 'Banque et numéro d’assurance sociale', 'Pour travailler ou recevoir des prestations, il faut un numéro d’assurance sociale (NAS), délivré par Service Canada. Les banques ouvrent un compte sur présentation d’une pièce d’identité.', 'Canada.ca', 'https://www.canada.ca/fr.html'],
    ['Langue', 'Apprendre le français ou l’anglais', 'Des cours de langue gratuits sont financés pour les nouveaux arrivants admissibles ; au Québec, la francisation est organisée par la province.', 'Immigration et citoyenneté (Canada.ca)', 'https://www.canada.ca/fr/services/immigration-citoyennete.html'],
  ]},
  LU: { intro: 'Les démarches qui reviennent le plus souvent quand on s’installe au Luxembourg. Le guichet unique de l’État explique chaque démarche en détail.', cartes: [
    ['Séjour', 'Titre de séjour', 'Pour un séjour de plus de trois mois, les ressortissants de pays tiers obtiennent leur autorisation, puis leur titre de séjour, auprès de la Direction générale de l’immigration. Une déclaration d’arrivée se fait aussi à la commune.', 'Guichet.lu – immigration', 'https://guichet.public.lu/fr/citoyens/immigration/plus-3-mois/ressortissant-tiers/demarches-communes.html'],
    ['Documents', 'Traduction officielle', 'Les actes et diplômes en persan doivent en général être traduits par un traducteur assermenté. Vérifiez auprès de l’administration ce qu’elle exige.', 'Traducteurs dans l’annuaire', '/annuaire.html?pays=luxembourg#traducteurs'],
    ['Études et travail', 'Reconnaissance des diplômes', 'La reconnaissance d’un diplôme étranger se demande auprès du ministère compétent, selon le niveau du diplôme et la profession visée. Guichet.lu détaille chaque procédure.', 'Guichet.lu', 'https://guichet.public.lu/fr.html'],
    ['Santé', 'Professions de santé diplômées hors UE', 'Pour exercer, il faut faire reconnaître son diplôme puis obtenir l’autorisation d’exercer délivrée par le ministère de la Santé.', 'Guichet.lu', 'https://guichet.public.lu/fr.html'],
    ['Mobilité', 'Permis de conduire', 'Un permis délivré hors de l’Union européenne n’est valable que pour une durée limitée après l’installation ; son échange dépend du pays qui l’a délivré.', 'Guichet.lu', 'https://guichet.public.lu/fr.html'],
    ['Santé', 'Assurance maladie', 'Toute personne qui travaille au Luxembourg est affiliée à la sécurité sociale ; pour le secteur privé, la caisse de maladie est la Caisse nationale de santé (CNS).', 'Guichet.lu – affiliation', 'https://guichet.public.lu/fr/citoyens/sante/affiliation-securite-sociale/salarie-independant-famille/affiliation-resident.html'],
    ['Argent', 'Ouvrir un compte bancaire', 'Toute personne résidant légalement dans l’Union européenne a droit à un compte bancaire de base. Une pièce d’identité et un justificatif d’adresse sont généralement demandés.', 'Guichet.lu', 'https://guichet.public.lu/fr.html'],
    ['Langue', 'Apprendre les langues du pays', 'Le Luxembourg a trois langues administratives : le luxembourgeois, le français et l’allemand. Des cours sont proposés par l’État, les communes et les associations.', 'Guichet.lu', 'https://guichet.public.lu/fr.html'],
  ]},
};

const lien = u => /^https?:/.test(u) ? `href="${esc(u)}" rel="noopener" target="_blank"` : `href="${esc(u)}"`;
const fichier = p => `${p.slug}/vie-pratique.html`;

function page(p, g) {
  const url = `${SITE}/${fichier(p)}`;
  const titre = `Vie pratique ${p.en} : démarches et liens officiels – Iranien.org`;
  const desc = `S’installer ${p.en} : séjour, traduction, diplômes, santé, permis de conduire, banque et langue. Les démarches courantes et les liens officiels, sur Iranien.org.`;
  const autres = D.PAYS.filter(x => x !== p && GUIDES[x.code]).map(x => `<a href="/${fichier(x)}">${esc(x.nom)}</a>`).join('');
  const ld = { '@context': 'https://schema.org', '@type': 'WebPage', name: `Vie pratique ${p.en}`, url, inLanguage: 'fr', description: desc,
    about: { '@type': 'Country', name: p.nom },
    breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil international', item: SITE + '/' },
      { '@type': 'ListItem', position: 2, name: p.nom, item: `${SITE}/${p.slug}/` },
      { '@type': 'ListItem', position: 3, name: 'Vie pratique', item: url }] } };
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
<meta property="og:locale" content="${p.locale}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/style.css">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
</head>
<body data-page="pratique" data-pays="${p.code}">
<header class="top" id="top"></header>
<style>
.guide{display:grid;gap:16px;grid-template-columns:repeat(auto-fill,minmax(min(100%,320px),1fr))}
.guide .card p{margin:0}.guide .card a.out{font-weight:600;margin-top:auto}
.switch{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}.switch a{min-height:40px;display:inline-flex;align-items:center;padding:0 14px;border-radius:999px;border:1px solid var(--line);background:var(--bg);text-decoration:none;color:var(--ink);font-size:14.5px}.switch a:hover{border-color:var(--tq);color:var(--tq)}
</style>
<section class="band soft">
 <div class="wrap">
  <p class="crumb"><a href="/">Accueil international</a> › <a href="/${p.slug}/">${esc(p.nom)}</a> › Vie pratique</p>
  <h1>Vie pratique ${esc(p.en)} <span class="fa" style="display:block;font-size:.5em;color:var(--tq);margin-top:10px">راهنمای زندگی در ${p.fa}</span></h1>
  <p class="lead">${esc(g.intro)} À chaque fois, le lien vers le site officiel, seul à faire foi.</p>
  <p style="display:flex;flex-wrap:wrap;gap:12px;margin-top:18px"><a class="btn" href="/pratique.html#convertisseur">Convertisseur de dates persanes</a><a class="btn ghost" href="/${p.slug}/">Espace ${esc(p.nom)}</a></p>
 </div>
</section>
<section class="band">
 <div class="wrap">
  <h2>Démarches courantes ${esc(p.en)}<span class="fa">کارهای اداری رایج در ${p.fa}</span></h2>
  <div class="guide">
${g.cartes.map(([chip, h, t, l, u]) => `   <div class="card"><span class="chip tq">${esc(chip)}</span><h3>${esc(h)}</h3><p>${esc(t)}</p><a class="out" ${lien(u)}>${esc(l)} →</a></div>`).join('\n')}
  </div>
  <p class="note" style="margin-top:20px">Ces informations sont générales et peuvent évoluer : seuls les sites officiels font foi. Iranien.org ne donne pas de conseil juridique personnalisé. Une information à corriger ? Écrivez à <a href="mailto:contact@iranien.org">contact@iranien.org</a>.</p>
  <h3 style="margin-top:30px">Vie pratique dans les autres pays</h3>
  <nav class="switch" aria-label="Autres pays">${autres}<a href="/pratique.html">Tous les pays</a></nav>
 </div>
</section>
<footer class="tile foot" id="foot"></footer>
<script src="/data.js"></script>
<script src="/main.js"></script>
<script data-goatcounter="https://iranien.goatcounter.com/count" async src="https://gc.zgo.at/count.v5.js" crossorigin="anonymous" integrity="sha384-atnOLvQb9t+jTSipvd75X2yginT4PjVbqDdlJAmxMm+wYElFmeR6EmLP5bYeoRVQ"></script>
</body>
</html>
`;
}

function main() {
  let sm = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
  const cartesHub = [];
  for (const p of D.PAYS) {
    const g = GUIDES[p.code]; if (!g) continue;
    fs.mkdirSync(path.join(ROOT, p.slug), { recursive: true });
    fs.writeFileSync(path.join(ROOT, fichier(p)), page(p, g));
    const loc = `${SITE}/${fichier(p)}`, line = `  <url><loc>${loc}</loc><lastmod>${today}</lastmod></url>`;
    sm = sm.includes(`<loc>${loc}</loc>`) ? sm.replace(new RegExp(`  <url><loc>${loc.replace(/[./]/g, '\\$&')}</loc>.*</url>`), line) : sm.replace('</urlset>', line + '\n</urlset>');
    cartesHub.push(`<a class="pays-card" href="/${fichier(p)}"><b>${esc(p.nom)}</b><span class="fa">${esc(p.fa)}</span><span class="cnt">Séjour, diplômes, santé, permis, banque, langue →</span></a>`);
    console.log('✓', fichier(p));
  }
  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sm);
  /* page commune /pratique.html : liste des guides par pays (bloc entre marqueurs) */
  const f = path.join(ROOT, 'pratique.html');
  let s = fs.readFileSync(f, 'utf8');
  s = s.replace(/<!--guides-->[\s\S]*?<!--\/guides-->/, `<!--guides--><div class="pays-grid" style="margin-top:18px">${cartesHub.join('')}</div><!--/guides-->`);
  fs.writeFileSync(f, s);
}

module.exports = { GUIDES, fichier };
main();
