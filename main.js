{
const LOGO = `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M6 60V32C6 19 15 12 22 4c7 8 16 15 16 28v28z" fill="#0d6c73"/><path d="M26 60V32c0-13 9-20 16-28 7 8 16 15 16 28v28z" fill="#d99a1e" opacity=".9"/><path d="M26 60V32c0-8 3.5-13.5 7-18 2.9 4.5 5 10 5 18v28z" fill="#0a4f55"/><circle cx="22" cy="40" r="3" fill="#fff" opacity=".85"/><circle cx="42" cy="40" r="3" fill="#fff" opacity=".85"/></svg>`;
const page = document.body.dataset.page || '';
const NAV = [
 ['/','Accueil','خانه','accueil'],
 ['/annuaire.html','Annuaire','راهنمای مشاغل','annuaire'],
 ['/associations.html','Réseaux pro','انجمن‌های حرفه‌ای','assos'],
 ['/agenda.html','Agenda','رویدادها','agenda'],
 ['/a-la-une/','À la une','برگزیده','une'],
 ['/culture.html','Culture','فرهنگ','culture'],
 ['/cuisine.html','Cuisine','آشپزی','cuisine'],
 ['/pratique.html','Vie pratique','راهنمای زندگی','pratique'],
 ['/a-propos.html','À propos','درباره ما','apropos']
];
const FB_URL = 'https://www.facebook.com/iranien.org';
const FB_ICON = `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor"><path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z"/></svg>`;
const SLOGAN_FA = 'خانهٔ مشترک فارسی‌زبانان جهان فرانسوی‌زبان';
/* Espace national courant (pages /france/, /belgique/…) : <body data-pays="FR"> */
const PAYS_L = window.PAYS || [];
const curPays = PAYS_L.find(p => p.code === (document.body.dataset.pays || ''));
const GLOBE = `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c2.8 3 4 6.2 4 9.5s-1.2 6.5-4 9.5c-2.8-3-4-6.2-4-9.5s1.2-6.5 4-9.5z"/></svg>`;
const SELECTEUR = `<details class="pays-sel" id="pays-sel"><summary>${GLOBE}<span>Choisir votre pays</span>${curPays ? `<b>· ${curPays.nom}</b>` : '<b>· International</b>'}</summary>
 <div class="pays-pop" role="list"><a role="listitem" href="/"${!curPays && page==='accueil' ? ' aria-current="page"' : ''}><span>Accueil international</span><span class="fa">همهٔ کشورها</span></a>${PAYS_L.map(p => `<a role="listitem" href="/${p.slug}/"${curPays===p ? ' aria-current="page"' : ''}><span>${p.nom}</span><span class="fa">${p.fa}</span></a>`).join('')}</div></details>`;
/* « Vie pratique » mène au guide du pays courant quand il en a un */
const GUIDE_PAYS = ['FR','BE','CH','CA','LU'];
if (curPays && GUIDE_PAYS.includes(curPays.code)) NAV.find(n => n[3] === 'pratique')[0] = `/${curPays.slug}/vie-pratique.html`;
const head = document.getElementById('top');
if (head) head.innerHTML = `<div class="wrap">
 <a class="brand" href="/">${LOGO}<span><b>Iranien.org</b><small>${SLOGAN_FA}</small></span></a>
 <a class="fb-link" href="${FB_URL}" target="_blank" rel="noopener" aria-label="Iranien.org sur Facebook (nouvel onglet)" title="Suivez-nous sur Facebook">${FB_ICON}</a>
 <button class="navbtn" id="navbtn" aria-expanded="false" aria-controls="menu">Menu</button>
 <nav class="menu" id="menu" aria-label="Menu principal">${NAV.map(n=>`<a href="${n[0]}"${n[3]===page?' aria-current="page"':''}>${n[1]}<span>${n[2]}</span></a>`).join('')}<a class="menu-cta" href="/proposer.html"${page==='proposer'?' aria-current="page"':''}>Proposer<span>ثبت اطلاعات</span></a></nav>
 <div class="date">${SELECTEUR}<span class="dates"><span id="dfr"></span><span class="fa" id="dfa"></span></span></div></div>`;
const foot = document.getElementById('foot');
if (foot) foot.innerHTML = `<div class="wrap">
 <div><a class="brand" href="/" style="color:#fff">${LOGO}<span><b>Iranien.org</b><small style="color:#cfe5e2">${SLOGAN_FA}</small></span></a>
 <p style="margin-top:14px">La maison commune des persanophones de l’espace francophone, ouverte à toutes celles et ceux qui aiment la langue et la culture persanes, quelles que soient leur nationalité, leur origine, leurs convictions ou leur langue maternelle. Indépendant, apolitique et non confessionnel.</p>
 <p class="fa">خانهٔ مشترک فارسی‌زبانان در جهان فرانسوی‌زبان و همهٔ دوستداران زبان و فرهنگ فارسی. مستقل، غیرسیاسی و غیرمذهبی.</p></div>
 <div><h4>Explorer</h4><ul>${NAV.map(n=>`<li><a href="${n[0]}">${n[1]}</a></li>`).join('')}<li><a href="/decouvrir-iran.html">Découvrir l'Iran</a></li><li><a href="/proposer.html">Proposer une fiche ou un événement</a></li></ul></div>
 <div><h4>Par pays</h4><ul><li><a href="/">Accueil international</a></li>${PAYS_L.map(p=>`<li><a href="/${p.slug}/">${p.nom}</a></li>`).join('')}</ul></div>
 <div><h4>Contact</h4><p><a href="mailto:contact@iranien.org">contact@iranien.org</a></p><p><a class="fb-foot" href="${FB_URL}" target="_blank" rel="noopener" aria-label="Suivez-nous sur Facebook (nouvel onglet)">${FB_ICON}<span>Suivez-nous sur Facebook</span></a></p><p>Une question, une correction, une idée ? Écrivez-nous.</p></div>
 <div class="legal"><span>© ${new Date().getFullYear()} Iranien.org</span><span><a href="/a-propos.html#charte">Charte de neutralité</a> · <a href="/a-propos.html#mentions">Mentions légales</a> · <a href="/a-propos.html#confidentialite">Confidentialité</a></span></div></div>`;
const d = new Date();
const set = (id, txt) => { const e = document.getElementById(id); if (e) e.textContent = txt; };
try { set('dfr', d.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'})); } catch(e){}
try { set('dfa', 'امروز: ' + new Intl.DateTimeFormat('fa-IR-u-ca-persian',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(d)); } catch(e){}
const btn = document.getElementById('navbtn'), menu = document.getElementById('menu');
if (btn) btn.addEventListener('click', () => { const o = menu.classList.toggle('open'); btn.setAttribute('aria-expanded', o); });
/* Sélecteur de pays : fermeture au clic extérieur et avec Échap (aucune redirection automatique) */
const sel = document.getElementById('pays-sel');
if (sel) {
 document.addEventListener('click', ev => { if (sel.open && !sel.contains(ev.target)) sel.open = false; });
 document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && sel.open) { sel.open = false; sel.querySelector('summary').focus(); } });
}

/* Formulaires : préparent un e-mail à contact@iranien.org (site statique, pas de serveur) */
const MAIL = 'contact@iranien.org';
/* Listes « Pays » des formulaires (pré-remplies avec ?pays=BE ou l'espace national courant) */
const pre = (window.paysParSlug && paysParSlug(new URLSearchParams(location.search).get('pays'))) || curPays;
for (const s of document.querySelectorAll('select[data-pays]')) {
 s.innerHTML = '<option value="">Choisir…</option>' + PAYS_L.filter(p => !p.autres).map(p => `<option value="${p.nom}">${p.nom}</option>`).join('') + '<option value="Autre pays">Autre pays (à préciser)</option>';
 if (pre) s.value = pre.autres ? 'Autre pays' : pre.nom;
 const f = s.closest('form'), reg = f && f.querySelector('[data-region]');
 const upd = () => { const p = PAYS_L.find(x => x.nom === s.value); if (reg) reg.textContent = p ? p.div : 'Région, province ou canton'; const o = f && f.querySelector('[data-autre]'); if (o) { o.hidden = s.value !== 'Autre pays'; o.querySelector('input').required = s.value === 'Autre pays'; } };
 s.addEventListener('change', upd); upd();
}
for (const f of document.querySelectorAll('form[data-mail]')) {
 f.addEventListener('submit', ev => {
  ev.preventDefault();
  const data = new FormData(f);
  const lines = [];
  for (const [k, v] of data.entries()) if (String(v).trim()) lines.push(k + ' : ' + v);
  const subj = f.dataset.mail + (data.get('Pays') ? ' – ' + (data.get('Pays') === 'Autre pays' && data.get('Autre pays') ? data.get('Autre pays') : data.get('Pays')) : '') + (data.get('Nom') ? ' – ' + data.get('Nom') : '');
  const href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(lines.join('\n'));
  const out = f.querySelector('.ok');
  if (out) { out.hidden = false; out.innerHTML = 'Votre messagerie va s’ouvrir avec le message prêt à envoyer. Si rien ne s’ouvre, écrivez-nous à <b>' + MAIL + '</b>.'; }
  location.href = href;
 });
}
}
