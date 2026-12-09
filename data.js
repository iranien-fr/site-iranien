/* =====================================================================
   PAYS : espaces nationaux d'Iranien.org
   Ajouter un pays = ajouter une ligne ici, puis relancer « node outils/prerender.js ».
   La page /<slug>/ est alors créée automatiquement, et le pays apparaît dans
   le sélecteur « Choisir votre pays », les filtres et les formulaires.
   - code : code ISO à deux lettres, repris dans le champ « pays » des fiches
   - div  : nom de la subdivision utilisée pour le champ « region » (région, province, canton…)
   - portail : site officiel des démarches administratives du pays
   ===================================================================== */
window.PAYS = [
 {code:'FR', slug:'france', nom:'France', fa:'فرانسه', en:'en France', div:'Région', divs:'Régions', locale:'fr_FR', portail:['Service-Public.fr','https://www.service-public.fr/']},
 {code:'BE', slug:'belgique', nom:'Belgique', fa:'بلژیک', en:'en Belgique', div:'Province ou région', divs:'Provinces et régions', locale:'fr_BE', portail:['Belgium.be','https://www.belgium.be/fr']},
 {code:'CH', slug:'suisse', nom:'Suisse', fa:'سوئیس', en:'en Suisse', div:'Canton', divs:'Cantons', locale:'fr_CH', portail:['ch.ch','https://www.ch.ch/fr/']},
 {code:'CA', slug:'canada', nom:'Canada', fa:'کانادا', en:'au Canada', div:'Province ou territoire', divs:'Provinces et territoires', locale:'fr_CA', portail:['Canada.ca','https://www.canada.ca/fr.html']},
 {code:'LU', slug:'luxembourg', nom:'Luxembourg', fa:'لوکزامبورگ', en:'au Luxembourg', div:'Canton', divs:'Cantons', locale:'fr_LU', portail:['Guichet.lu','https://guichet.public.lu/fr.html']},
 /* Toujours en dernier : regroupe les fiches dont le pays n'a pas encore d'espace propre */
 {code:'ZZ', slug:'autres-pays', nom:'Autres pays', fa:'کشورهای دیگر', en:'dans les autres pays', div:'Région ou province', divs:'Régions et provinces', locale:'fr_FR', autres:true}
];
/* Pays d'une fiche, d'une association ou d'un événement (un code absent de PAYS → « Autres pays ») */
window.paysDe = x => { const c = String((x && x.pays) || '').toUpperCase(); return c ? (PAYS.find(p => p.code === c && !p.autres) || PAYS.find(p => p.autres)) : null; };
window.paysParSlug = s => PAYS.find(p => p.slug === String(s || '').toLowerCase() || p.code === String(s || '').toUpperCase());
/* Nom de la ville sans le code postal (« 75015 Paris » → « Paris ») */
window.villeNom = v => String(v || '').split(',').pop().trim().replace(/^[A-Z]{0,2}-?\d{4,5}\s+/, '');
/* Nom du pays affiché pour une fiche (paysNom pour les pays sans espace propre) */
window.paysNom = x => { const p = paysDe(x); return p ? (p.autres ? (x.paysNom || p.nom) : p.nom) : ''; };

/* Agenda : ajouter un événement = ajouter une ligne. Dates au format AAAA-MM-JJ.
   pays : code ISO du pays où il a lieu (FR, BE, CH…) ; laisser vide pour une fête célébrée partout. */
window.EVENTS = [
 {"d": "2026-10-16", "fin": "2027-02-07", "type": "Exposition", "fa": "نمایشگاه", "titre": "« From Rasht », Darius Dolatyari-Dolatdoust", "lieu": "Institut des cultures d’islam, Paris 18e", "pays": "FR", "texte": "Première exposition personnelle à Paris de cet artiste qui fait de l’Iran de son père, né à Rasht, la matière d’une œuvre sensible et colorée. Entrée libre.", "lien": "https://www.paris.fr/evenements/from-rasht-darius-dolatyari-dolatdoust-125276"},
 {"d": "2026-11-05", "fin": "2027-01-09", "type": "Exposition", "fa": "نمایشگاه", "titre": "Payram, « Que vos pas soient légers car vous marchez sur mes rêves »", "lieu": "Galerie Maubert, Paris", "pays": "FR", "texte": "Troisième exposition personnelle du photographe iranien Payram à la galerie.", "lien": "https://www.paris.fr/evenements/payram-que-vos-pas-soient-legers-car-vous-marchez-sur-mes-reves-126884"},
 {"d": "2026-12-18", "fin": "", "type": "Concert", "fa": "کنسرت", "titre": "« Yalda est sombre », musiques d’Afghanistan", "lieu": "Centre Mandapa, 6 rue Wurtz, Paris 13e", "pays": "FR", "texte": "Arash Barez et Najib Rahmani explorent l’héritage musical afghan et ses liens avec l’Occident. Dès 10 €.", "lien": "https://75.agendaculturel.fr/concert/yalda-est-sombre-musique-d-afghanistan.html"},
 {"d": "2026-12-20", "fin": "", "type": "Concert", "fa": "کنسرت", "titre": "« Shabé Tchéléh, Shab Tchéréh », Khatoon Panahi et AhooNoor", "lieu": "Centre Mandapa, 6 rue Wurtz, Paris 13e", "pays": "FR", "texte": "Chants traditionnels du Kurdistan, d’Azerbaïdjan, du Khorasan, du Mazandaran et du Guilan, pour la nuit de Yalda. Dès 10 €.", "lien": "https://75.agendaculturel.fr/concert/shabe-tcheleh-shab-tchereh-musique-persane.html"},
 {"d": "2027-01-08", "fin": "", "type": "Concert", "fa": "کنسرت", "titre": "« L’Orient-Express », de Ravel à la musique persane", "lieu": "Médiathèque Marguerite Yourcenar, Paris 15e", "pays": "FR", "texte": "Un voyage musical de la Seine au Bosphore, qui se termine sur des pièces persanes contemporaines. Gratuit.", "lien": "https://parissi.app/fr/que-faire-a-paris/en-janvier"},
 {"d": "2027-02-07", "fin": "", "type": "Concert", "fa": "کنسرت", "titre": "Calames, musiques arabo-persanes", "lieu": "Centre Mandapa, 6 rue Wurtz, Paris 13e", "pays": "FR", "texte": "Le quartet de Mehdi Terry et Sarvenaz Khodayari croise traditions persanes, arabes et occidentales. Dès 10 €.", "lien": "https://75.agendaculturel.fr/concert/calames-musiques-arabo-persanes.html"},
 {"d": "2027-02-23", "fin": "", "type": "Concert", "fa": "کنسرت", "titre": "Bruno Philippe, Thomas Dunford et Keyvan Chemirani", "lieu": "Salle Cortot, Paris 17e", "pays": "FR", "texte": "Violoncelle, luth et percussions persanes réunis pour « Cordes frottées, cordes pincées ». 20 h 30, dès 29,50 €.", "lien": "https://www.billetreduc.com/spectacle-keyvan-chemirani.htm"},
 {"d": "2027-02-27", "fin": "", "type": "Concert", "fa": "کنسرت", "titre": "Keyvan et Bijan Chemirani, avec Aïda Nosrat", "lieu": "Foix (Ariège)", "pays": "FR", "texte": "Les deux frères, héritiers de la musique classique persane, invitent la chanteuse Aïda Nosrat. Dîner franco-persan sur réservation. De 7 à 21 €.", "lien": "https://www.ariegepyrenees.com/it/ordine-del-giorno/keyvan-bijan-chemirani-ospite-aida-nosrat-%C2%B7-racconti-di-nar/"},
 {"d": "2027-03-28", "fin": "", "type": "Fête", "fa": "جشن", "titre": "Norouz, fête du Nouvel An persan", "lieu": "Paris", "pays": "FR", "texte": "Concerts acoustiques de musiques d’Iran et d’Asie centrale, et lectures de poésie pour célébrer le printemps.", "lien": "https://75.agendaculturel.fr/concert/norouz-et-fete-du-nouvel-an-persan.html"},
 {d:'2026-12-09', fin:'', type:'Cinéma', fa:'سینما', titre:'« Viendra la révolution », de Pegah Ahangarani', lieu:'Sortie nationale en salles', pays:'FR', texte:'Documentaire en persan sous-titré (1 h 35), Œil d’or au Festival de Cannes 2026. La réalisatrice retrace quarante ans d’histoire à travers cinq portraits de proches.', lien:'https://www.offi.fr/cinema/evenement/viendra-la-revolution-108735.html'},
 {d:'2026-12-21', fin:'', type:'Fête', fa:'جشن', titre:'Shab-e Yalda, la nuit la plus longue', lieu:'Partout, en famille', pays:'', texte:'On veille jusqu’au matin autour de grenades, de pastèque et de fruits secs, et l’on ouvre le Divan de Hafez au hasard.', lien:'culture.html#fetes'},
 {d:'2027-01-08', fin:'2027-01-19', type:'Théâtre', fa:'تئاتر', titre:'Cabaret Téhéran, de et avec Gurshad Shaheman', lieu:'Théâtre de la Bastille, 76 rue de la Roquette, Paris 11e', pays:'FR', texte:'Seul en scène, l’artiste fait revivre les grandes voix de la pop iranienne, des années 1950 à aujourd’hui, dans la tradition du cabaret.', lien:'https://www.theatre-bastille.com/saison-26-27/cabaret-teheran'},
 {d:'2027-03-16', fin:'', type:'Fête', fa:'جشن', titre:'Tchahârchanbé Souri', lieu:'Le mardi soir avant Norouz', pays:'', texte:'La fête du feu : on saute au-dessus de petits feux pour laisser derrière soi les soucis de l’année.', lien:'culture.html#fetes'},
 {d:'2027-03-20', fin:'2027-03-21', type:'Fête', fa:'جشن', titre:'Norouz 1406, le Nouvel An persan', lieu:'À l’équinoxe de printemps', pays:'', texte:'Dressez votre haft-sin et envoyez-nous les célébrations organisées dans votre ville.', lien:'culture.html#fetes'},
 {d:'2027-04-02', fin:'', type:'Fête', fa:'جشن', titre:'Sizdah bedar', lieu:'En plein air', pays:'', texte:'Le 13e jour de l’an, on pique-nique dehors et l’on jette à l’eau les herbes du haft-sin.', lien:'culture.html#fetes'},
 {d:'2026-12-18', fin:'', type:'Concert', fa:'کنسرت', titre:'Siavash Shams en concert', lieu:'Symposia Theatre, Montréal', pays:'CA', texte:'Le chanteur de pop persane Siavash Shams en concert au centre-ville de Montréal, à 20 h.', lien:'https://onja.ca/events-fr.html'},
 {d:'2027-02-05', fin:'', type:'Concert', fa:'کنسرت', titre:'Sogand en concert', lieu:'Théâtre Rialto, 5723 avenue du Parc, Montréal', pays:'CA', texte:'La chanteuse Sogand ouvre à Montréal sa tournée canadienne 2027. 20 h.', lien:'https://onja.ca/events-montreal-en.html'},
 {d:'2027-03-13', fin:'', type:'Concert', fa:'کنسرت', titre:'« Les chemins du maqâm », avec Yasamin Shahhosseini', lieu:'Festival Musique et Mystique, Genève', pays:'CH', texte:'L’oudiste iranienne Yasamin Shahhosseini aux côtés du chanteur tanzanien Yahya Hussein Abdallah et de Jasser Haj Youssef.', lien:'https://lesgenevois.com/calendrier/concerts'},
 {d:'2027-04-03', fin:'', type:'Fête', fa:'جشن', titre:'Norouz en musique : Jawid Sharif et Shoaib Nabizada', lieu:'Théâtre Rialto, Montréal', pays:'CA', texte:'Concert de Norouz et fête du Mele Samanak. Portes à 15 h 30, spectacle à 17 h.', lien:'https://onja.ca/events-fr.html'},
 {d:'2027-04-11', fin:'', type:'Concert', fa:'کنسرت', titre:'« La voix de l’aube », Kiya Tabassian et Maliheh Moradi', lieu:'Grand Théâtre de Québec, 269 boulevard René-Lévesque Est, Québec', pays:'CA', texte:'Le joueur de setar Kiya Tabassian (ensemble Constantinople) et la chanteuse Maliheh Moradi, entre musique classique persane et créations. 20 h.', lien:'https://constantinople.ca/?p=19973'}
];

/* Annuaire : catégories. Les fiches validées s'ajoutent dans FICHES.
   Champs géographiques de chaque fiche : "ville" (code postal + ville), "region" (région, province ou canton),
   "pays" (code ISO : FR, BE, CH, CA, LU… ; pour un pays sans espace propre, ajouter "paysNom": "Maroc" par ex.) */
window.CATS = [
 ['sante','Médecins et santé','پزشکان و درمان'],['avocats','Avocats et juristes','وکلا و حقوق‌دانان'],
 ['traducteurs','Traducteurs assermentés','مترجمان رسمی'],['restaurants','Restaurants et traiteurs','رستوران و کیترینگ'],
 ['epiceries','Épiceries et commerces','فروشگاه و خواربارفروشی'],['beaute','Coiffure et beauté','آرایشگاه و زیبایی'],
 ['ecoles','Écoles et cours de persan','آموزشگاه و کلاس فارسی'],['musique','Musique, chant et danse','موسیقی، آواز و رقص'],
 ['livres','Librairies et éditeurs','کتاب‌فروشی و نشر'],['associations','Associations','انجمن‌ها'],
 ['batiment','Bâtiment et immobilier','ساختمان و مسکن'],['auto','Garages et dépannage','تعمیرگاه و تعمیرکار'],
 ['voyage','Agences de voyage','آژانس مسافرتی'],['assurance','Assurance et banque','بیمه و بانک'],
 ['demenagement','Déménagement','اسباب‌کشی'],['artistes','Artistes et créateurs','هنرمندان'],
 ['francais','Cours de français','کلاس زبان فرانسه'],['demarches','Démarches et accompagnement','امور اداری و دانشگاهی'],
 ['photo','Photo et vidéo d’événements','عکاسی و فیلمبرداری'],['divers','Divers','گوناگون']
];
window.FICHES = [
 /* Épiceries, écoles, musique, librairie, associations : référencés par l’équipe à partir de sources publiques (déc. 2026), non encore confirmés */
 {"cat": "epiceries", "nom": "Eskan", "cuisine": "Épicerie fine iranienne : safran, pistaches, épicerie sucrée et salée, livres, coffrets ; vente en ligne", "adresse": "62 bis rue des Entrepreneurs", "ville": "75015 Paris", "region": "Île-de-France", "pays": "FR", "web": "https://www.maisoneskan.fr/", "verif": false, "tel": "01 45 77 06 16"},
 {"cat": "epiceries", "nom": "Sepide", "cuisine": "Épicerie iranienne : fruits secs, herbes, épices, safran", "adresse": "62 ter rue des Entrepreneurs", "ville": "75015 Paris", "region": "Île-de-France", "pays": "FR", "web": "", "verif": false},
 {"cat": "epiceries", "nom": "Bazartche", "cuisine": "Épicerie iranienne", "adresse": "72 rue des Entrepreneurs", "ville": "75015 Paris", "region": "Île-de-France", "pays": "FR", "web": "", "verif": false},
 {"cat": "epiceries", "nom": "Tajrish", "cuisine": "Épicerie iranienne", "adresse": "9 rue de l’Abbé Groult", "ville": "75015 Paris", "region": "Île-de-France", "pays": "FR", "web": "", "verif": false},
 {"cat": "epiceries", "nom": "Super Shemroon", "cuisine": "Épicerie iranienne", "adresse": "84 avenue Émile Zola", "ville": "75015 Paris", "region": "Île-de-France", "pays": "FR", "web": "", "verif": false},
 {"cat": "epiceries", "nom": "Persepolis", "cuisine": "Épicerie iranienne : produits persans, fruits secs, épices, safran", "adresse": "50 avenue de Versailles", "ville": "75016 Paris", "region": "Île-de-France", "pays": "FR", "web": "", "verif": false, "tel": "01 71 19 55 99"},
 {"cat": "epiceries", "nom": "Super Iran", "cuisine": "Épicerie iranienne", "adresse": "31 bis avenue de la République", "ville": "75011 Paris", "region": "Île-de-France", "pays": "FR", "web": "", "verif": false, "tel": "09 67 11 40 50"},
 {"cat": "epiceries", "nom": "Sabah", "cuisine": "Épicerie persane", "adresse": "140 rue du Faubourg Saint-Antoine", "ville": "75012 Paris", "region": "Île-de-France", "pays": "FR", "web": "", "verif": false},
 {"cat": "epiceries", "nom": "Un Bon Moment", "cuisine": "Supermarché iranien : épicerie sèche, fruits et légumes", "adresse": "4 rue Marc Bloch", "ville": "69007 Lyon", "region": "Auvergne-Rhône-Alpes", "pays": "FR", "web": "", "verif": false},
 {"cat": "epiceries", "nom": "Esplanade Market", "cuisine": "Épicerie iranienne et orientale (produits iraniens et afghans) ; vente en ligne, livraison en France et en Europe", "adresse": "11 rue de Boston", "ville": "67000 Strasbourg", "region": "Grand Est", "pays": "FR", "web": "", "verif": false},
 {"cat": "ecoles", "nom": "Inalco – cours du soir de persan", "cuisine": "Langue persane à l’Institut national des langues et civilisations orientales : licence, master et formule cours du soir (sur place ou à distance)", "adresse": "65 rue des Grands Moulins", "ville": "75013 Paris", "region": "Île-de-France", "pays": "FR", "web": "https://www.inalco.fr/", "verif": false},
 {"cat": "ecoles", "nom": "Association Philotechnique – cours de farsi", "cuisine": "Cours collectifs pour adultes, de l’initiation (A0) au niveau B1, en salle ou en visioconférence ; tarifs associatifs", "adresse": "18 rue des Fossés Saint-Jacques", "ville": "75005 Paris", "region": "Île-de-France", "pays": "FR", "web": "https://www.philotechnique.org/index.asp?soutyp=Farsi", "verif": false},
 {"cat": "ecoles", "nom": "Association Setak – persan pour enfants", "cuisine": "Cours de persan pour les enfants dès 5 ans, le mercredi après-midi", "adresse": "9 rue Sthrau", "ville": "75013 Paris", "region": "Île-de-France", "pays": "FR", "web": "https://www.paris.fr/activites/cours-de-persan-pour-enfants-a-paris-91940", "verif": false, "tel": "06 26 80 71 40"},
 {"cat": "musique", "nom": "Pôle Simon Lefranc – setar et chant persan", "cuisine": "Cours de setar et de chant iranien en centre Paris Anim’, dès 16 ans, trois niveaux, le vendredi", "adresse": "9 rue Simon Lefranc", "ville": "75004 Paris", "region": "Île-de-France", "pays": "FR", "web": "https://www.paris.fr/activites/musique-persane-88871", "verif": false, "tel": "01 44 78 20 75"},
 {"cat": "livres", "nom": "Utopiran Naakojaa – Perse en Poche", "cuisine": "Librairie du monde persan : livres en persan, en dari et en français, musique, artisanat ; commandes, cours et rencontres. Ouverte tous les jours, 11 h–20 h", "adresse": "11 rue Edmond Roger", "ville": "75015 Paris", "region": "Île-de-France", "pays": "FR", "web": "https://www.utopiran.com/", "verif": false, "tel": "01 45 74 99 86"},
 {"cat": "associations", "nom": "Strass’Iran", "cuisine": "Association culturelle franco-iranienne (depuis 2009) : festival annuel à Strasbourg, poésie, arts, littérature, cinéma", "adresse": "7 rue du Héron", "ville": "67300 Schiltigheim", "region": "Grand Est", "pays": "FR", "web": "https://www.strassiran.org/", "verif": false},
 {"cat": "associations", "nom": "CUERIA – Centre universitaire d’études et de recherches iraniennes d’Alsace", "cuisine": "Enseignements, conférences, colloques et expositions sur l’Iran et sa culture", "adresse": "67 boulevard d’Anvers", "ville": "67000 Strasbourg", "region": "Grand Est", "pays": "FR", "web": "https://cueria.fr/", "verif": false, "tel": "09 86 56 46 53"},
 {"cat": "associations", "nom": "Centre culturel Pouya", "cuisine": "Centre culturel franco-iranien et salon de thé (concerts, poésie)", "adresse": "48 bis quai de Jemmapes", "ville": "75010 Paris", "region": "Île-de-France", "pays": "FR", "web": "", "verif": false, "tel": "01 42 08 38 47"},
 {"cat": "associations", "nom": "Café Khayyam", "cuisine": "Association culturelle franco-iranienne (concerts, poésie, expositions)", "adresse": "", "ville": "Paris", "region": "Île-de-France", "pays": "FR", "web": "https://cafekhayyam.com/", "verif": false},
/* Restaurants référencés par l'équipe à partir de sources publiques (déc. 2026), non encore confirmés par les établissements */
 {"cat": "restaurants", "nom": "Colbeh", "cuisine": "Cuisine iranienne et arménienne", "adresse": "22 rue Mouffetard", "ville": "75005 Paris", "region": "Île-de-France", "pays": "FR", "web": "https://restaurantcolbeh.com/", "verif": false, "tel": "01 43 37 96 32"},
 {"cat": "restaurants", "nom": "Shabestan Champs-Élysées", "cuisine": "Cuisine iranienne", "adresse": "5 rue du Commandant-Rivière", "ville": "75008 Paris", "region": "Île-de-France", "pays": "FR", "web": "https://www.shabestan.paris", "verif": false, "tel": "01 45 63 95 68"},
 {"cat": "restaurants", "nom": "Shabestan Lafayette", "cuisine": "Cuisine iranienne", "adresse": "66 rue de Provence", "ville": "75009 Paris", "region": "Île-de-France", "pays": "FR", "web": "https://www.shabestan.paris", "verif": false, "tel": "01 48 74 16 64"},
 {"cat": "restaurants", "nom": "Shabestan Grenelle", "cuisine": "Cuisine iranienne", "adresse": "98 boulevard de Grenelle", "ville": "75015 Paris", "region": "Île-de-France", "pays": "FR", "web": "https://www.shabestan.paris", "verif": false, "tel": "01 44 90 08 27"},
 {"cat": "restaurants", "nom": "Tiam Chez Darus", "cuisine": "Cuisine iranienne", "adresse": "81 rue du Théâtre", "ville": "75015 Paris", "region": "Île-de-France", "pays": "FR", "web": "", "verif": false, "tel": "01 45 79 41 22"},
 {"cat": "restaurants", "nom": "Mazeh", "cuisine": "Cuisine iranienne", "adresse": "65 rue des Entrepreneurs", "ville": "75015 Paris", "region": "Île-de-France", "pays": "FR", "web": "https://www.mazeh.com/", "verif": false, "tel": "01 45 75 33 89"},
 {"cat": "restaurants", "nom": "Cheminée", "cuisine": "Cuisine iranienne", "adresse": "60 bis rue des Entrepreneurs", "ville": "75015 Paris", "region": "Île-de-France", "pays": "FR", "web": "https://restaurant-cheminee.fr/", "verif": false, "tel": "09 53 67 94 73"},
 {"cat": "restaurants", "nom": "Guylas", "cuisine": "Cuisine iranienne", "adresse": "68 rue des Entrepreneurs", "ville": "75015 Paris", "region": "Île-de-France", "pays": "FR", "web": "https://guylasparis.fr/", "verif": false, "tel": "01 45 77 57 64"},
 {"cat": "restaurants", "nom": "Koukou", "cuisine": "Cuisine iranienne", "adresse": "59 rue des Entrepreneurs", "ville": "75015 Paris", "region": "Île-de-France", "pays": "FR", "web": "", "verif": false},
 {"cat": "restaurants", "nom": "Chapeau", "cuisine": "Cuisine iranienne", "adresse": "36 rue Gutenberg", "ville": "75015 Paris", "region": "Île-de-France", "pays": "FR", "web": "https://www.chapeau-restaurant-paris.fr/", "verif": false, "tel": "01 40 59 46 81"},
 {"cat": "restaurants", "nom": "Perchiana", "cuisine": "Cuisine iranienne", "adresse": "7 rue Mademoiselle", "ville": "75015 Paris", "region": "Île-de-France", "pays": "FR", "web": "http://www.perchianarestaurant.com/", "verif": false, "tel": "06 64 09 69 42"},
 {"cat": "restaurants", "nom": "Restaurant Téhéran", "cuisine": "Cuisine iranienne", "adresse": "8 rue Beaugrenelle", "ville": "75015 Paris", "region": "Île-de-France", "pays": "FR", "web": "", "verif": false},
 {"cat": "restaurants", "nom": "Iran Safran", "cuisine": "Cuisine iranienne", "adresse": "104 rue Saint-Maur", "ville": "75011 Paris", "region": "Île-de-France", "pays": "FR", "web": "", "verif": false},
 {"cat": "restaurants", "nom": "Namak", "cuisine": "Cuisine iranienne", "adresse": "rue Saint-Lazare", "ville": "75009 Paris", "region": "Île-de-France", "pays": "FR", "web": "", "verif": false},
 {"cat": "restaurants", "nom": "Norouz", "cuisine": "Cuisine iranienne", "adresse": "48 rue du Dessous-des-Berges", "ville": "75013 Paris", "region": "Île-de-France", "pays": "FR", "web": "", "verif": false, "tel": "01 45 84 29 48"},
 {"cat": "restaurants", "nom": "Sohan Café", "cuisine": "Cuisine iranienne", "adresse": "30 boulevard de la Chapelle", "ville": "75018 Paris", "region": "Île-de-France", "pays": "FR", "web": "https://www.sohancafe.com/", "verif": false},
 {"cat": "restaurants", "nom": "À Table", "cuisine": "Cuisine iranienne", "adresse": "92 rue de la Réunion", "ville": "75020 Paris", "region": "Île-de-France", "pays": "FR", "web": "", "verif": false},
 {"cat": "restaurants", "nom": "Afghanistan", "cuisine": "Cuisine afghane", "adresse": "48 rue Saint-Maur", "ville": "75011 Paris", "region": "Île-de-France", "pays": "FR", "web": "", "verif": false, "tel": "01 49 23 02 91"},
 {"cat": "restaurants", "nom": "Khâna", "cuisine": "Cuisine afghane", "adresse": "69 rue Saint-Louis-en-l'Île", "ville": "75004 Paris", "region": "Île-de-France", "pays": "FR", "web": "https://khana-restaurant-paris.fr/fr", "verif": false, "tel": "09 51 13 07 02"},
 {"cat": "restaurants", "nom": "Kootchi", "cuisine": "Cuisine afghane", "adresse": "40 rue du Cardinal-Lemoine", "ville": "75005 Paris", "region": "Île-de-France", "pays": "FR", "web": "", "verif": false, "tel": "01 44 07 20 56"},
 {"cat": "restaurants", "nom": "La Table Afghane", "cuisine": "Cuisine afghane", "adresse": "107 rue Didot", "ville": "75014 Paris", "region": "Île-de-France", "pays": "FR", "web": "", "verif": false, "tel": "09 82 40 48 40"},
 {"cat": "restaurants", "nom": "Buzkashi", "cuisine": "Cuisine afghane", "adresse": "7 rue des Dames", "ville": "75017 Paris", "region": "Île-de-France", "pays": "FR", "web": "", "verif": false, "tel": "09 53 41 92 30"},
 {"cat": "restaurants", "nom": "L'Afghani", "cuisine": "Cuisine afghane", "adresse": "16 rue Paul-Albert", "ville": "75018 Paris", "region": "Île-de-France", "pays": "FR", "web": "", "verif": false, "tel": "01 42 51 08 72"},
 {"cat": "restaurants", "nom": "Afghan DarBar", "cuisine": "Cuisine afghane", "adresse": "38 rue Marx-Dormoy", "ville": "75018 Paris", "region": "Île-de-France", "pays": "FR", "web": "https://darbar.fr/", "verif": false, "tel": "07 74 94 63 84"},
 {"cat": "restaurants", "nom": "Baba Khan", "cuisine": "Cuisine afghane", "adresse": "82 rue de la Chapelle", "ville": "75018 Paris", "region": "Île-de-France", "pays": "FR", "web": "https://babakhan-paris.com/", "verif": false, "tel": "07 58 04 32 91"},
 {"cat": "restaurants", "nom": "Afghan Best Food", "cuisine": "Cuisine afghane", "adresse": "46 rue de la Chapelle", "ville": "75018 Paris", "region": "Île-de-France", "pays": "FR", "web": "", "verif": false},
 {"cat": "restaurants", "nom": "Mojgan", "cuisine": "Cuisine iranienne", "adresse": "20 rue Royale", "ville": "69001 Lyon", "region": "Auvergne-Rhône-Alpes", "pays": "FR", "web": "https://www.mojgan.fr", "verif": false, "tel": "09 83 72 66 67"},
 {"cat": "restaurants", "nom": "Le Petit Persan", "cuisine": "Cuisine iranienne", "adresse": "8 rue Longue", "ville": "69001 Lyon", "region": "Auvergne-Rhône-Alpes", "pays": "FR", "web": "", "verif": false, "tel": "04 78 28 26 50"},
 {"cat": "restaurants", "nom": "Perse & Pective", "cuisine": "Cuisine iranienne", "adresse": "boulevard des Brotteaux", "ville": "69006 Lyon", "region": "Auvergne-Rhône-Alpes", "pays": "FR", "web": "", "verif": false},
 {"cat": "restaurants", "nom": "Behesht", "cuisine": "Cuisine afghane et iranienne", "adresse": "80 rue Paul-Bert", "ville": "69003 Lyon", "region": "Auvergne-Rhône-Alpes", "pays": "FR", "web": "", "verif": false, "tel": "04 87 37 45 04"},
 {"cat": "restaurants", "nom": "Afghan Kitchen", "cuisine": "Cuisine afghane", "adresse": "19 avenue Jean-Jaurès", "ville": "69007 Lyon", "region": "Auvergne-Rhône-Alpes", "pays": "FR", "web": "", "verif": false},
 {"cat": "restaurants", "nom": "Afghan Palace", "cuisine": "Cuisine afghane", "adresse": "13 rue Basse-Combalot", "ville": "69007 Lyon", "region": "Auvergne-Rhône-Alpes", "pays": "FR", "web": "", "verif": false},
 {"cat": "restaurants", "nom": "Azur Afghan", "cuisine": "Cuisine afghane", "adresse": "6 rue Villeneuve", "ville": "69004 Lyon", "region": "Auvergne-Rhône-Alpes", "pays": "FR", "web": "", "verif": false},
 {"cat": "restaurants", "nom": "Kishmish Zardak", "cuisine": "Cuisine afghane", "adresse": "53 cours Charlemagne", "ville": "69002 Lyon", "region": "Auvergne-Rhône-Alpes", "pays": "FR", "web": "", "verif": false},
 {"cat": "restaurants", "nom": "Chez Romain et Marion", "cuisine": "Cuisine afghane", "adresse": "58 boulevard de la Libération", "ville": "13001 Marseille", "region": "Provence-Alpes-Côte d’Azur", "pays": "FR", "web": "", "verif": false},
 {"cat": "restaurants", "nom": "Afghan Restaurant", "cuisine": "Cuisine afghane", "adresse": "", "ville": "13001 Marseille", "region": "Provence-Alpes-Côte d’Azur", "pays": "FR", "web": "", "verif": false, "tel": "06 58 25 41 04"},
 {"cat": "restaurants", "nom": "Kabul King", "cuisine": "Cuisine afghane et indienne", "adresse": "22 rue de la République", "ville": "13001 Marseille", "region": "Provence-Alpes-Côte d’Azur", "pays": "FR", "web": "", "verif": false},
 {"cat": "restaurants", "nom": "Shalizar", "cuisine": "Cuisine iranienne", "adresse": "100 rue Achille-Viadieu", "ville": "31400 Toulouse", "region": "Occitanie", "pays": "FR", "web": "", "verif": false, "tel": "05 61 32 69 55"},
 {"cat": "restaurants", "nom": "Grand-Père", "cuisine": "Cuisine afghane", "adresse": "19 place Arnaud-Bernard", "ville": "31000 Toulouse", "region": "Occitanie", "pays": "FR", "web": "", "verif": false},
 {"cat": "restaurants", "nom": "Anisa", "cuisine": "Cuisine afghane", "adresse": "19 avenue de l'Yser", "ville": "32000 Auch", "region": "Occitanie", "pays": "FR", "web": "", "verif": false},
 {"cat": "restaurants", "nom": "Pamir", "cuisine": "Cuisine afghane", "adresse": "3 rue Sainte-Claire", "ville": "06300 Nice", "region": "Provence-Alpes-Côte d’Azur", "pays": "FR", "web": "", "verif": false, "tel": "04 93 80 83 49"},
 {"cat": "restaurants", "nom": "Safran", "cuisine": "Cuisine iranienne et méditerranéenne", "adresse": "28 quai Lunel", "ville": "06300 Nice", "region": "Provence-Alpes-Côte d’Azur", "pays": "FR", "web": "", "verif": false, "tel": "04 93 81 71 53"},
 {"cat": "restaurants", "nom": "Star Grill & Kebab", "cuisine": "Cuisine afghane", "adresse": "", "ville": "Nice", "region": "Provence-Alpes-Côte d’Azur", "pays": "FR", "web": "", "verif": false},
 {"cat": "restaurants", "nom": "2A&2Y", "cuisine": "Cuisine iranienne", "adresse": "", "ville": "Bordeaux", "region": "Nouvelle-Aquitaine", "pays": "FR", "web": "", "verif": false},
 {"cat": "restaurants", "nom": "La Table Afghane", "cuisine": "Cuisine afghane", "adresse": "183 route du Polygone", "ville": "Strasbourg", "region": "Grand Est", "pays": "FR", "web": "", "verif": false},
 {"cat": "restaurants", "nom": "Arya", "cuisine": "Cuisine afghane", "adresse": "3 rue Guido-Guersi", "ville": "Strasbourg", "region": "Grand Est", "pays": "FR", "web": "", "verif": false},
 {"cat": "restaurants", "nom": "La Table de l'Asie", "cuisine": "Cuisine afghane", "adresse": "", "ville": "Strasbourg", "region": "Grand Est", "pays": "FR", "web": "", "verif": false},
 {"cat": "restaurants", "nom": "Mazar", "cuisine": "Cuisine afghane", "adresse": "", "ville": "Schiltigheim", "region": "Grand Est", "pays": "FR", "web": "", "verif": false},
 {"cat": "restaurants", "nom": "Mazar", "cuisine": "Cuisine afghane", "adresse": "", "ville": "Entzheim", "region": "Grand Est", "pays": "FR", "web": "", "verif": false},
 {"cat": "restaurants", "nom": "Kaboul Restaurant", "cuisine": "Cuisine afghane", "adresse": "20 rue Kervégan", "ville": "44000 Nantes", "region": "Pays de la Loire", "pays": "FR", "web": "", "verif": false, "tel": "09 50 94 50 35"},
 {"cat": "restaurants", "nom": "L'Ariana", "cuisine": "Cuisine afghane", "adresse": "28 rue Léon-Jamin", "ville": "44000 Nantes", "region": "Pays de la Loire", "pays": "FR", "web": "", "verif": false, "tel": "02 40 47 12 68"},
 {"cat": "restaurants", "nom": "Les Saveurs Afghanes", "cuisine": "Cuisine afghane", "adresse": "", "ville": "Nantes", "region": "Pays de la Loire", "pays": "FR", "web": "", "verif": false},
 {"cat": "restaurants", "nom": "Afghan Nantes", "cuisine": "Cuisine afghane", "adresse": "9 rue Saint-Pierre", "ville": "44000 Nantes", "region": "Pays de la Loire", "pays": "FR", "web": "", "verif": false},
 {"cat": "restaurants", "nom": "Shab'Shabou", "cuisine": "Cuisine iranienne", "adresse": "", "ville": "Nantes", "region": "Pays de la Loire", "pays": "FR", "web": "", "verif": false},
 {"cat": "restaurants", "nom": "Nokta", "cuisine": "Cuisine kurde et iranienne", "adresse": "", "ville": "Montpellier", "region": "Occitanie", "pays": "FR", "web": "", "verif": false},
 {"cat": "restaurants", "nom": "La Fabrique", "cuisine": "Cuisine iranienne et kurde", "adresse": "11 rue du Pont-des-Morts", "ville": "57000 Metz", "region": "Grand Est", "pays": "FR", "web": "", "verif": false, "tel": "09 52 70 45 20"},
 {"cat": "restaurants", "nom": "Au Graoully Persan", "cuisine": "Cuisine iranienne", "adresse": "", "ville": "Metz", "region": "Grand Est", "pays": "FR", "web": "", "verif": false},
 /* Belgique, Suisse, Canada, Luxembourg : référencés par l’équipe à partir de sources publiques (déc. 2026), non encore confirmés */
 {"cat": "restaurants", "nom": "Ispahan – Auderghem", "cuisine": "Cuisine iranienne", "adresse": "1434 chaussée de Wavre", "ville": "1160 Auderghem", "region": "Région de Bruxelles-Capitale", "pays": "BE", "web": "", "verif": false},
 {"cat": "restaurants", "nom": "Ispahan – Uccle", "cuisine": "Cuisine persane", "adresse": "190 avenue De Fré", "ville": "1180 Uccle", "region": "Région de Bruxelles-Capitale", "pays": "BE", "web": "", "verif": false, "tel": "02 374 20 46"},
 {"cat": "restaurants", "nom": "Restaurant Tehran", "cuisine": "Cuisine iranienne", "adresse": "56 rue de Monthoux", "ville": "1201 Genève", "region": "Genève", "pays": "CH", "web": "", "verif": false},
 {"cat": "restaurants", "nom": "Tehran Lake", "cuisine": "Cuisine iranienne", "adresse": "18 rue des Pâquis", "ville": "1201 Genève", "region": "Genève", "pays": "CH", "web": "", "verif": false},
 {"cat": "restaurants", "nom": "Pasargades", "cuisine": "Cuisine persane", "adresse": "14 rue du Roveray", "ville": "1207 Genève", "region": "Genève", "pays": "CH", "web": "", "verif": false},
 {"cat": "restaurants", "nom": "Byblos Le Petit Café", "cuisine": "Cuisine iranienne, ouvert depuis 1989", "adresse": "1499 avenue Laurier Est (H2J 1H8)", "ville": "Montréal", "region": "Québec", "pays": "CA", "web": "", "verif": false},
 {"cat": "restaurants", "nom": "Khorasan Kabab", "cuisine": "Cuisine iranienne, grillades au charbon", "adresse": "5625 rue Sherbrooke Ouest (H4A 1W8)", "ville": "Montréal", "region": "Québec", "pays": "CA", "web": "", "verif": false, "tel": "514 488-9191"},
 {"cat": "restaurants", "nom": "BOUS Persian Cuisine", "cuisine": "Cuisine persane", "adresse": "1310 rue Sherbrooke Ouest (H3G 1H9)", "ville": "Montréal", "region": "Québec", "pays": "CA", "web": "", "verif": false},
 {"cat": "restaurants", "nom": "Khyber Pass", "cuisine": "Cuisine afghane", "adresse": "506 avenue Duluth Est (H2L 1A7)", "ville": "Montréal", "region": "Québec", "pays": "CA", "web": "", "verif": false, "tel": "514 849-1775"},
 {"cat": "restaurants", "nom": "Restaurant Persépolis", "cuisine": "Cuisine iranienne, grillades au charbon", "adresse": "305 rue King Ouest (J1H 1R2)", "ville": "Sherbrooke", "region": "Québec", "pays": "CA", "web": "", "verif": false},
 {"cat": "restaurants", "nom": "Persian Foodbox Hamilius", "cuisine": "Cuisine iranienne (ragoûts, riz au safran)", "adresse": "21 rue Aldringen", "ville": "L-1118 Luxembourg", "region": "Canton de Luxembourg", "pays": "LU", "web": "", "verif": false},
 {"cat": "restaurants", "nom": "Restaurant Tehran", "cuisine": "Cuisine iranienne", "adresse": "24 avenue Monterey", "ville": "L-2163 Luxembourg", "region": "Canton de Luxembourg", "pays": "LU", "web": "", "verif": false},
 {"cat": "restaurants", "nom": "Rice House", "cuisine": "Cuisine persane (riz et ragoûts)", "adresse": "10 rue du Fort Bourbon", "ville": "L-1249 Luxembourg", "region": "Canton de Luxembourg", "pays": "LU", "web": "", "verif": false},
 {"cat": "restaurants", "nom": "Toranj", "cuisine": "Cuisine iranienne, grillades au charbon", "adresse": "321 route d’Arlon", "ville": "L-8011 Strassen", "region": "Canton de Luxembourg", "pays": "LU", "web": "", "verif": false, "tel": "+352 621 156 338"},
 {"cat": "restaurants", "nom": "Shiraz Food", "cuisine": "Cuisine persane", "adresse": "1A rue Saint-Nicolas", "ville": "L-4636 Differdange", "region": "Canton d’Esch-sur-Alzette", "pays": "LU", "web": "", "verif": false},
];

window.esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
window.parseD = s => { const [y,m,d] = s.split('-').map(Number); return new Date(y, m-1, d); };
window.today0 = () => { const t = new Date(); t.setHours(0,0,0,0); return t; };
window.evKey = e => Math.max(parseD(e.d), today0());
window.upcoming = () => { const t = today0(); return EVENTS.filter(e => parseD(e.fin || e.d) >= t).sort((a,b) => evKey(a) - evKey(b) || parseD(a.fin||a.d) - parseD(b.fin||b.d)); };
window.evCard = e => {
 const s = parseD(e.d), f = e.fin ? parseD(e.fin) : null, on = f && s < today0();
 const b = on ? f : s;
 const day = b.toLocaleDateString('fr-FR',{day:'numeric'}), mon = b.toLocaleDateString('fr-FR',{month:'short'});
 const when = on ? 'En cours, jusqu\u2019au ' + f.toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'}) : f ? 'Du ' + s.toLocaleDateString('fr-FR',{day:'numeric',month:'long'}) + ' au ' + f.toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'}) : s.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
 const ext = /^https?:/.test(e.lien);
 return `<article class="ev"><div class="evd">${on ? '<span>jusqu\u2019au</span>' : ''}<b>${esc(day)}</b><span>${esc(mon)}</span></div><div>
  <span class="chip ${e.type==='Fête'?'':'pom'}">${esc(e.type)} · <span class="fa">${esc(e.fa)}</span></span>
  <h3>${esc(e.titre)}</h3><p class="when">${esc(when)} — ${esc(e.lieu)}</p><p>${esc(e.texte)}</p>
  ${e.lien ? `<a href="${esc(ext ? e.lien : '/' + e.lien.replace(/^\//, ''))}"${ext?' rel="noopener" target="_blank"':''}>${ext?'Infos et billetterie':'En savoir plus'} →</a>` : ''}</div></article>`;
};

/* Associations professionnelles : catégories et fiches validées */
window.PROCATS = [
 ['pro-sante','Santé','پزشکی و درمان','Médecins, chirurgiens-dentistes, pharmaciens, infirmiers, psychologues, kinésithérapeutes'],
 ['pro-droit','Droit','حقوق','Avocats, juristes, notaires, traducteurs juridiques'],
 ['pro-ingenierie','Ingénierie et numérique','مهندسی و فناوری','Ingénieurs, informaticiens, data, télécoms'],
 ['pro-recherche','Enseignement et recherche','آموزش و پژوهش','Enseignants-chercheurs, doctorants, chercheurs'],
 ['pro-entreprise','Entrepreneurs et commerce','کارآفرینی و تجارت','Chefs d’entreprise, commerçants, artisans'],
 ['pro-finance','Finance, conseil et gestion','مالی و مشاوره','Experts-comptables, banquiers, consultants'],
 ['pro-architecture','Architecture et bâtiment','معماری و ساختمان','Architectes, urbanistes, métiers du bâtiment'],
 ['pro-arts','Arts, culture et médias','هنر، فرهنگ و رسانه','Artistes, musiciens, journalistes, traducteurs littéraires'],
 ['pro-etudiants','Étudiants et jeunes diplômés','دانشجویان و فارغ‌التحصیلان','Associations étudiantes, réseaux d’anciens']
];
window.ASSOS = [
 {cat:'pro-sante', nom:'AMDPI – Association des médecins, dentistes et pharmaciens iraniens en France', ville:'Paris', region:'Île-de-France', pays:'FR', web:'http://amdpifrance.com/', texte:'Formation continue, recherche médicale et échanges confraternels entre médecins, dentistes et pharmaciens d’origine iranienne. Association sans orientation politique ni religieuse.'},
 {cat:'pro-droit', nom:'SAFIR – Société des avocats et juristes franco-iraniens', ville:'Paris', region:'Île-de-France', pays:'FR', web:'https://safir-france.org/', texte:'Fondée en 2000 à Paris, elle réunit avocats, universitaires et juristes franco-iraniens partageant une double culture juridique et linguistique, en dehors de toute appartenance politique ou confessionnelle. Contact : safir.avocats@gmail.com'},
 {cat:'pro-recherche', nom:'CUERIA – Centre universitaire d’études et de recherches iraniennes d’Alsace', ville:'67 boulevard d’Anvers, 67000 Strasbourg', region:'Grand Est', pays:'FR', web:'https://cueria.fr/', texte:'Enseignements, conférences, colloques et expositions sur l’Iran et sa culture. Contact : hb@cueria.fr · 09 86 56 46 53'}
]; /* ex. {cat:'pro-sante', nom:'…', ville:'…', region:'…', pays:'BE', web:'https://…', texte:'…'} */
