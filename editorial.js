/* Pages de contenu autonomes. Les liens #/... sont pris en charge par le routeur de l'application. */
const external = ' target="_blank" rel="noopener noreferrer"';

const intro = (eyebrow, title, lead) => `<header class="ed-hero"><div class="ed-hero-inner"><p class="ed-eyebrow">✦ &nbsp; ${eyebrow}</p><h1>${title}</h1><p class="ed-lead">${lead}</p></div><div class="ed-orbit" aria-hidden="true"><span>✦</span></div></header>`;

const pages = {
  histoire: () => `<div class="ed-page">
    ${intro('NOTRE HISTOIRE', 'Un lieu pour<br><em>éveiller la curiosité.</em>', 'Au cœur de Bordeaux, Pégase est une librairie indépendante où les livres ouvrent de nouveaux chemins.')}
    <section class="ed-wrap ed-story"><div class="ed-photo"><img src="assets/univers-pegase.png" alt="Illustration de librairie imaginaire" loading="lazy"></div><div class="ed-copy"><p class="ed-kicker">BIENVENUE CHEZ PÉGASE</p><h2>Bien plus qu’une librairie,<br>un lieu de rencontre.</h2><p>Spiritualité, développement personnel, bien-être, ésotérisme : nos rayons invitent chacun à découvrir, à questionner et à cheminer à son rythme.</p><p>Alexia, Pascale et Françoise vous accueillent et vous accompagnent dans vos recherches, avec le goût des échanges et des découvertes partagées.</p><a class="ed-link" href="#/contact">Venir nous rencontrer <span aria-hidden="true">↗</span></a></div></section>
    <section class="ed-values"><div class="ed-wrap"><p class="ed-kicker">CE QUI NOUS ANIME</p><h2>Des livres, des liens, des découvertes.</h2><div class="ed-columns"><article><span>✧</span><h3>La curiosité</h3><p>Explorer les savoirs et accueillir une diversité de regards sur le monde.</p></article><article><span>☾</span><h3>L’écoute</h3><p>Prendre le temps de vous conseiller et de trouver le livre qui résonne avec vous.</p></article><article><span>✳</span><h3>Le partage</h3><p>Faire vivre la librairie à travers les rencontres, ateliers et échanges.</p></article></div></div></section>
    <section class="ed-invite"><p class="ed-kicker">LA LIBRAIRIE À BORDEAUX</p><h2>Une porte ouverte sur d’autres horizons.</h2><a class="ed-button" href="#/contact">Préparer ma visite <span aria-hidden="true">↗</span></a></section>
  </div>`,
  evenements: () => `<div class="ed-page">
    ${intro('LA VIE DE LA LIBRAIRIE', 'Des moments<br><em>à partager.</em>', 'Rencontres, ateliers et expériences : prolongeons ensemble les découvertes au-delà des livres.')}
    <section class="ed-wrap ed-events"><div class="ed-section-heading"><div><p class="ed-kicker">L’AGENDA PÉGASE</p><h2>Rencontres &amp; expériences</h2></div><p>Le programme évolue au fil des saisons. Retrouvez les prochaines dates et les modalités directement auprès de la librairie.</p></div><div class="ed-event-grid">
      <article class="ed-event"><div class="ed-event-art art-one" aria-hidden="true">✧</div><div><p class="ed-kicker">RENCONTRES</p><h3>Des voix à découvrir</h3><p>Conférences, rencontres d’auteurs et moments de partage autour des livres et de la connaissance de soi.</p><a class="ed-link" href="https://www.librairie-pegase.fr/news/list"${external}>Consulter les actualités ↗</a></div></article>
      <article class="ed-event"><div class="ed-event-art art-two" aria-hidden="true">☾</div><div><p class="ed-kicker">CINÉCONSCIENCE</p><h3>Un regard, une conversation</h3><p>Des projections pour découvrir, échanger et ouvrir de nouvelles perspectives ensemble.</p><a class="ed-link" href="https://www.librairie-pegase.fr/news/list"${external}>Voir le programme ↗</a></div></article>
      <article class="ed-event"><div class="ed-event-art art-three" aria-hidden="true">✳</div><div><p class="ed-kicker">ATELIERS</p><h3>Explorer autrement</h3><p>Des espaces de pratique et de rencontre pour approfondir ce qui vous anime.</p><a class="ed-link" href="https://www.librairie-pegase.fr/news/list"${external}>Découvrir les rendez-vous ↗</a></div></article>
    </div><p class="ed-note">Pour les horaires, tarifs et inscriptions, consultez le programme de la librairie ou contactez son équipe.</p></section>
    <section class="ed-invite"><p class="ed-kicker">PARTAGEONS NOS UNIVERS</p><h2>Vous souhaitez proposer un atelier ?</h2><p>La librairie accueille aussi des intervenants et leurs projets.</p><a class="ed-button" href="https://www.librairie-pegase.fr/customPage/show/9"${external}>En savoir plus ↗</a></section>
  </div>`,
  contact: () => `<div class="ed-page">
    ${intro('NOUS RENCONTRER', 'La porte est<br><em>grande ouverte.</em>', 'Une question, une recherche ou simplement envie de découvrir la librairie ? Nous serons ravies de vous accueillir.')}
    <section class="ed-wrap ed-contact"><div><p class="ed-kicker">VENIR À LA LIBRAIRIE</p><h2>Retrouvons-nous à Bordeaux.</h2><p>La librairie Pégase vous accueille au cœur de Bordeaux pour vous conseiller et partager ses découvertes.</p><div class="ed-contact-grid"><div><h3>Adresse</h3><p>13 rue de Toulouse Lautrec<br>33000 Bordeaux</p><a class="ed-link" href="https://www.google.com/maps/search/?api=1&amp;query=13+rue+de+Toulouse+Lautrec+33000+Bordeaux"${external}>Itinéraire ↗</a></div><div><h3>Horaires</h3><p>Lundi : 14 h – 19 h<br>Mardi au samedi : 10 h 30 – 19 h<br>Dimanche : fermé</p></div><div><h3>Nous joindre</h3><p><a href="tel:+33556513812">05 56 51 38 12</a><br><a href="mailto:contact@librairie-pegase.fr">contact@librairie-pegase.fr</a></p></div></div><a class="ed-button" href="mailto:contact@librairie-pegase.fr">Nous écrire <span aria-hidden="true">↗</span></a></div><div class="ed-photo ed-contact-photo"><img src="assets/univers-pegase.png" alt="Livres dans l’univers Pégase" loading="lazy"></div></section>
    <section class="ed-invite"><p class="ed-kicker">À VOTRE ÉCOUTE</p><h2>Un conseil, une envie de lecture ?</h2><p>Notre équipe est là pour vous accompagner dans vos découvertes.</p><a class="ed-button ed-button-light" href="tel:+33556513812">Appeler la librairie ↗</a></section>
  </div>`,
  compte: () => `<div class="ed-page">
    ${intro('VOTRE ESPACE', 'Votre compte<br><em>Pégase.</em>', 'Retrouvez votre espace personnel et poursuivez vos découvertes auprès de la librairie.')}
    <section class="ed-account"><div class="ed-account-symbol" aria-hidden="true">✧</div><p class="ed-kicker">HEUREUX DE VOUS RETROUVER</p><h2>Accéder à mon compte</h2><p>Pour vous connecter ou créer votre compte, rendez-vous sur le site de la librairie. Les comptes et commandes ne sont pas synchronisés avec cette interface.</p><a class="ed-button" href="https://www.librairie-pegase.fr/"${external}>Accéder au site de Pégase ↗</a><p class="ed-note">Besoin d’aide ? <a href="mailto:contact@librairie-pegase.fr">Contactez la librairie</a>.</p></section>
  </div>`
};

window.renderEditorialPage = function(page) {
  return pages[page]?.() || '';
};


