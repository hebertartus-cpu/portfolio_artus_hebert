// Langue du site : français (par défaut) ou anglais, avec un bouton FR / EN dans la barre de navigation
let LANG = 'fr';
try {
  const s = localStorage.getItem('lang');
  if (s === 'en' || s === 'fr') LANG = s;
} catch (e) {}
// Traductions des textes affichés par le code (clé = texte français)
const EN = {
  Notions: 'Beginner',
  Intermédiaire: 'Intermediate',
  Solide: 'Solid',
  Avancé: 'Advanced',
  'Bof.': 'Meh.',
  Correct: 'Decent',
  Propre: 'Clean',
  Tranchant: 'Sharp',
  'Sacré coup': 'Nice cut',
  'Sans pitié': 'No mercy',
  'Dieu du découpage !!': 'God of slicing!!',
  ' coupes': ' cuts',
  ' coupe': ' cut',
  'Bienvenue, voyageur.': 'Welcome, traveler.',
  'Mon CV arrive bientôt.': 'My CV is coming soon.',
  'Ce lien arrive bientôt.': 'This link is coming soon.',
  Accueil: 'Home',
  Projets: 'Projects',
  Compétences: 'Skills',
  Passions: 'Passions',
  Contact: 'Contact',
  'Mode tranche': 'Slice mode',
  'Mode simple': 'Simple mode',
  'Glisse ou utilise les flèches pour naviguer, clique sur le projet pour son détail.':
    'Drag or use the arrow keys to browse, click a project for its details.',
  'Glisse le doigt à travers le projet pour le trancher, touche-le pour voir son détail.':
    'Swipe across the project to slice it, tap it to see its details.',
  'Maintiens le clic et traverse le projet d’un trait pour le trancher. Au clavier : Entrée. Un simple clic ouvre son détail.':
    'Hold the click and cut across the project in one stroke to slice it. With the keyboard: Enter. A simple click opens its details.',
  'Voir le détail': 'View details',
  'Voir en détail': 'View details',
  'Mes <em>passions.</em>': 'My <em>passions.</em>',
  'Retour aux projets': 'Back to projects',
  Projet: 'Project',
  'Ce que fait le projet': 'What the project does',
  'Le lancer': 'How to run it',
  'La fiche détaillée de ce projet arrive bientôt.':
    'The detailed page for this project is coming soon.',
  'Équipe :': 'Team:',
  'Lien vers le projet': 'Link to the project',
  'Bientôt disponible': 'Coming soon',
  'Aperçu du projet': 'Preview of the project',
  'Photo de': 'Photo of',
  'Cet email a l’air incorrect.': 'This email looks incorrect.',
  'Ton message est un peu court.': 'Your message is a bit short.',
  'Le formulaire n’est pas encore activé, réessaie bientôt.':
    'The form is not active yet, please try again soon.',
  'Patiente quelques secondes avant un nouvel envoi.':
    'Please wait a few seconds before sending again.',
  'L’envoi a échoué. Réessaie dans un instant.': 'Sending failed. Please try again in a moment.',
  'Trop de messages envoyés pour le moment. Réessaie un peu plus tard.':
    'Too many messages sent for now. Please try again a little later.',
  'Ce message a déjà été envoyé.': 'This message has already been sent.',
  'Un instant… réessaie dans quelques secondes.': 'One moment… try again in a few seconds.',
  'Envoi en cours…': 'Sending…',
  Filtres: 'Filters',
  'Filtrer les projets': 'Filter projects',
  'Tout effacer': 'Clear all',
  'Les filtres se combinent (ex. Go + Réseau).': 'Filters combine (e.g. Go + Networking).',
  Retour: 'Back',
  visites: 'visits',
  visite: 'visit',
};
const tr = (fr, en) =>
  LANG === 'en' ? (en !== undefined ? en : EN[fr] !== undefined ? EN[fr] : fr) : fr; // texte du code
const tf = (o, k) => (LANG === 'en' && o[k + '_en'] !== undefined ? o[k + '_en'] : o[k]); // champ d'une donnée (champ_en)
const DESC_FR =
  'Portfolio d’Artus Hébert, étudiant en BUT Informatique à l’IUT de Nantes : projets (Kotlin, Go, Python, PHP, réseau), compétences et contact. À la recherche d’un stage à Nantes dès le 30 mars.';
const DESC_EN =
  'Portfolio of Artus Hébert, BUT Computer Science student at the IUT de Nantes: projects (Kotlin, Go, Python, PHP, networking), skills and contact. Looking for an internship in Nantes from March 30.';
const COARSE = matchMedia('(pointer:coarse)').matches;
function hintText() {
  return simple
    ? tr('Glisse ou utilise les flèches pour naviguer, clique sur le projet pour son détail.')
    : COARSE
      ? tr('Glisse le doigt à travers le projet pour le trancher, touche-le pour voir son détail.')
      : tr(
          'Maintiens le clic et traverse le projet d’un trait pour le trancher. Au clavier : Entrée. Un simple clic ouvre son détail.'
        );
}
function syncMode() {
  $('mode').textContent = simple ? tr('Mode tranche') : tr('Mode simple');
  $('hint').textContent = hintText();
  if (window.fixToolsOffset) fixToolsOffset();
}
function setMeText() {
  ME.roles = ME_TXT[LANG].roles;
  ME.sit = ME_TXT[LANG].sit;
}
function setMarq() {
  $('mq').textContent = (
    LANG === 'en'
      ? 'WEB DEVELOPMENT  •  CYBERSECURITY  •  VIDEO GAMES  •  SPORT  •  '
      : 'DÉVELOPPEMENT WEB  •  CYBERSÉCURITÉ  •  JEUX VIDÉO  •  SPORT  •  '
  ).repeat(4);
}
function buildThemeMenu() {
  $('thmp').innerHTML = Object.entries(THEMES)
    .map(
      ([k, t]) =>
        `<button class='topt${k === theme ? ' on' : ''}' role='menuitem' data-t='${k}'><i style='background:linear-gradient(90deg,${t.sw[0]} 40%,${t.sw[1]} 40% 70%,${t.sw[2]} 70%)'></i><span>${tf(t, 'n')}<small>${tf(t, 'd')}</small></span></button>`
    )
    .join('');
}
function applyLang() {
  const en = LANG === 'en';
  root.lang = en ? 'en' : 'fr';
  document.querySelectorAll('[data-en]').forEach(el => {
    if (el.dataset.fr === undefined) el.dataset.fr = el.innerHTML;
    el.innerHTML = en ? el.dataset.en : el.dataset.fr;
  });
  ['placeholder', 'aria-label', 'title'].forEach(a =>
    document.querySelectorAll('[data-en-' + a + ']').forEach(el => {
      if (el.getAttribute('data-fr-' + a) === null)
        el.setAttribute('data-fr-' + a, el.getAttribute(a) || '');
      el.setAttribute(a, en ? el.getAttribute('data-en-' + a) : el.getAttribute('data-fr-' + a));
    })
  );
  const b = $('lang');
  if (b) {
    b.textContent = en ? 'FR' : 'EN';
    b.setAttribute('aria-label', en ? 'Passer le site en français' : 'Switch the site to English');
    b.title = b.getAttribute('aria-label');
  }
  setMeText();
  setMarq();
  syncMode();
  buildThemeMenu();
  const now = (el, s) => {
    el._k = (el._k || 0) + 1;
    el.textContent = s;
  }; // arrête une frappe en cours puis remplace le texte
  if ($('kick').textContent) now($('kick'), tr('Bienvenue, voyageur.'));
  if ($('sit').textContent) now($('sit'), ME.sit);
  if ($('role').textContent) setRole();
  refreshCards();
  renderPassions();
  renderSkills();
  refreshProject();
  if (window.buildFilters) buildFilters();
  if (window.refreshLegal) refreshLegal();
  document.title = en
    ? 'Artus Hébert – Web & software developer | Portfolio'
    : 'Artus Hébert – Développeur web & logiciel | Portfolio';
  const md = document.querySelector('meta[name=description]');
  if (md) md.content = en ? DESC_EN : DESC_FR;
  if (curPassion && $('pd').classList.contains('on')) {
    const k = $('pd').scrollTop;
    openPassion(curPassion);
    $('pd').scrollTop = k;
  }
  if (!$('pop').hidden) renderQuote(quoteMode);
  document.querySelectorAll('.pol img').forEach(i => (i.alt = tr('Photo de') + ' ' + ME.prenom));
  if (window.paintVisits) paintVisits();
}
