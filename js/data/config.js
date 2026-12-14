// Données : identité, contact, vues, accents
const ME = {
  prenom: 'Artus',
  nom: 'Hebert',
  roles: ['développeur web et logiciel', 'curieux de cybersécurité', 'gamer et sportif'],
  sit: 'Étudiant en BUT Informatique, en stage chez Crédit Agricole Technologies & Services (CATS) à Nantes, au sein de la direction Risques et Cybersécurité. Je cherche un stage à partir du 30 mars.',
};
const CONTACT = {
    email: 'hebertartus@gmail.com',
    linkedin: 'https://www.linkedin.com/in/artushebert',
    github: 'https://github.com/hebertartus-cpu',
  },
  VIEWS = ['accueil', 'projets', 'competences', 'passions', 'contact'],
  ACC = { competences: '#ff5d8f', passions: '#a08bff', contact: '#7df9c8' },
  LABEL = { accueil: 'Accueil', projets: 'Projets', passions: 'Passions', contact: 'Contact' },
  LEET = { 3: 'E', 4: 'A' };
// Formulaire de contact : renseigne l'URL du projet et la clé "anon" / publishable de Supabase (voir supabase/README.md)
const SUPABASE = { url: 'https://cbcoamfuemwashmuisak.supabase.co', anonKey: 'sb_publishable__aSbQENCOLOEQS2nlFk3-w_wfvu7mnJ', table: 'messages' };
// CV téléchargeable depuis l'accueil : dépose ton PDF dans assets/ sous ce nom
const CV = { file: 'assets/CV_Artus_Hebert.pdf', name: 'CV_Artus_Hebert.pdf' };

// Textes d'accueil par langue (le français est la langue par défaut)
const ME_TXT = {
  fr: {
    roles: ['développeur web et logiciel', 'passionné de cybersécurité', 'gamer et sportif'],
    sit: 'Je développe des applications web et logiciels. En 3ᵉ année de BUT Informatique, je cherche un stage à partir du 30 mars, à Nantes, dans tous les domaines de l’informatique, avec un petit faible pour la cybersécurité et le réseau.',
  },
  en: {
    roles: ['web and software developer', 'cybersecurity enthusiast', 'gamer and athlete'],
    sit: 'I build web and software applications. In my 3rd year of the BUT Computer Science degree, I am looking for an internship starting March 30th in Nantes, in any area of computing, with a soft spot for cybersecurity and networking.',
  },
};
// Photos de l'accueil (dans l'ordre d'affichage) : retire une ligne pour masquer une photo
const PHOTOS = [
  'assets/img/me/photo-1.webp',
  'assets/img/me/photo-2.webp',
  'assets/img/me/photo-3.webp',
  'assets/img/me/photo-4.webp',
];
