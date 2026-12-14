// Données : filtres des projets (chaque projet liste dans son champ f les filtres qui le concernent)
const FILTERS = [
  {
    g: 'Langages',
    g_en: 'Languages',
    l: [
      { id: 'kotlin', n: 'Kotlin' },
      { id: 'go', n: 'Go' },
      { id: 'python', n: 'Python' },
      { id: 'php', n: 'PHP' },
      { id: 'node', n: 'Node.js' },
    ],
  },
  {
    g: 'Domaines',
    g_en: 'Fields',
    l: [
      { id: 'reseau', n: 'Réseau', n_en: 'Networking' },
      { id: 'web', n: 'Web' },
      { id: 'mobile', n: 'Mobile' },
      { id: 'api', n: 'API' },
      { id: 'jeu', n: 'Jeux', n_en: 'Games' },
      { id: 'data', n: 'Data & automatisation', n_en: 'Data & automation' },
      { id: 'bdd', n: 'Bases de données', n_en: 'Databases' },
    ],
  },
  {
    g: 'Outils',
    g_en: 'Tools',
    l: [
      { id: 'docker', n: 'Docker' },
      { id: 'linux', n: 'Linux' },
      { id: 'wireshark', n: 'Wireshark' },
    ],
  },
  {
    g: 'Méthodes',
    g_en: 'Methods',
    l: [
      { id: 'patterns', n: 'Design patterns' },
      { id: 'mvc', n: 'MVC / MVVM' },
    ],
  },
];
