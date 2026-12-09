{
const LOGO = `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M6 60V32C6 19 15 12 22 4c7 8 16 15 16 28v28z" fill="#0d6c73"/><path d="M26 60V32c0-13 9-20 16-28 7 8 16 15 16 28v28z" fill="#d99a1e" opacity=".9"/><path d="M26 60V32c0-8 3.5-13.5 7-18 2.9 4.5 5 10 5 18v28z" fill="#0a4f55"/><circle cx="22" cy="40" r="3" fill="#fff" opacity=".85"/><circle cx="42" cy="40" r="3" fill="#fff" opacity=".85"/></svg>`;
const page = document.body.dataset.page || '';
const NAV = [
 ['index.html','Accueil','خانه','accueil'],
 ['annuaire.html','Annuaire','راهنمای مشاغل','annuaire'],
 ['associations.html','Réseaux pro','انجمن‌های حرفه‌ای','assos'],
 ['agenda.html','Agenda','رویدادها','agenda'],
 ['culture.html','Culture','فرهنگ','culture'],
 ['cuisine.html','Cuisine','آشپزی','cuisine'],
 ['pratique.html','Vie pratique','راهنمای زندگی','pratique'],
 ['a-propos.html','À propos','درباره ما','apropos']
];
const head = document.getElementById('top');
if (head) head.innerHTML = `<div class="wrap">
 <a class="brand" href="index.html">${LOGO}<span><b>iranien.fr</b><small>خانهٔ فارسی‌زبانان فرانسه</small></span></a>
 <button class="navbtn" id="navbtn" aria-expanded="false" aria-controls="menu">Menu</button>
 <nav class="menu" id="menu" aria-label="Menu principal">${NAV.map(n=>`<a href="${n[0]}"${n[3]===page?' aria-current="page"':''}>${n[1]}<span>${n[2]}</span></a>`).join('')}<a class="menu-cta" href="proposer.html"${page==='proposer'?' aria-current="page"':''}>Proposer<span>ثبت اطلاعات</span></a></nav>
 <div class="date"><span id="dfr"></span><span class="fa" id="dfa"></span></div></div>`;
const foot = document.getElementById('foot');
if (foot) foot.innerHTML = `<div class="wrap">
 <div><a class="brand" href="index.html" style="color:#fff">${LOGO}<span><b>iranien.fr</b><small style="color:#cfe5e2">خانهٔ فارسی‌زبانان فرانسه</small></span></a>
 <p style="margin-top:14px">Le site des persanophones de France et de toutes celles et ceux qui aiment la culture persane. Indépendant, apolitique et non confessionnel.</p>
 <p class="fa">سایت فارسی‌زبانان فرانسه و همهٔ دوستداران فرهنگ ایرانی. مستقل، غیرسیاسی و غیرمذهبی.</p></div>
 <div><h4>Explorer</h4><ul>${NAV.map(n=>`<li><a href="${n[0]}">${n[1]}</a></li>`).join('')}<li><a href="decouvrir-iran.html">Découvrir l'Iran</a></li><li><a href="proposer.html">Proposer une fiche ou un événement</a></li></ul></div>
 <div><h4>Par ville</h4><ul>${[['paris','Paris'],['lyon','Lyon'],['strasbourg','Strasbourg'],['nantes','Nantes'],['marseille','Marseille'],['nice','Nice']].map(v=>`<li><a href="adresses-iraniennes-${v[0]}.html">${v[1]}</a></li>`).join('')}</ul></div>
 <div><h4>Contact</h4><p><a href="mailto:contact@iranien.fr">contact@iranien.fr</a></p><p>Une question, une correction, une idée ? Écrivez-nous.</p></div>
 <div class="legal"><span>© ${new Date().getFullYear()} iranien.fr</span><span><a href="a-propos.html#charte">Charte de neutralité</a> · <a href="a-propos.html#mentions">Mentions légales</a></span></div></div>`;
const d = new Date();
const set = (id, txt) => { const e = document.getElementById(id); if (e) e.textContent = txt; };
try { set('dfr', d.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'})); } catch(e){}
try { set('dfa', 'امروز: ' + new Intl.DateTimeFormat('fa-IR-u-ca-persian',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(d)); } catch(e){}
const btn = document.getElementById('navbtn'), menu = document.getElementById('menu');
if (btn) btn.addEventListener('click', () => { const o = menu.classList.toggle('open'); btn.setAttribute('aria-expanded', o); });

/* Formulaires : préparent un e-mail à contact@iranien.fr (site statique, pas de serveur) */
for (const f of document.querySelectorAll('form[data-mail]')) {
 f.addEventListener('submit', ev => {
  ev.preventDefault();
  const data = new FormData(f);
  const lines = [];
  for (const [k, v] of data.entries()) if (String(v).trim()) lines.push(k + ' : ' + v);
  const subj = f.dataset.mail + (data.get('Nom') ? ' – ' + data.get('Nom') : '');
  const href = 'mailto:contact@iranien.fr?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(lines.join('\n'));
  const out = f.querySelector('.ok');
  if (out) { out.hidden = false; out.innerHTML = 'Votre messagerie va s’ouvrir avec le message prêt à envoyer. Si rien ne s’ouvre, écrivez-nous à <b>contact@iranien.fr</b>.'; }
  location.href = href;
 });
}
}
