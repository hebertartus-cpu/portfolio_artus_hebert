// Données : compétences
const SKILLS = [
  {
    g: 'Langages',
    l: [
      ['Kotlin', 70],
      ['Python', 75],
      ['JavaScript', 65],
      ['HTML / CSS', 80],
      ['SQL', 60],
    ],
  },
  {
    g: 'Outils et méthodes',
    l: [
      ['Git / GitLab', 75],
      ['Gradle / CI-CD', 50],
      ['Excel', 70],
      ['Notebooks Jupyter', 60],
    ],
  },
  {
    g: 'Bibliothèques data',
    l: [
      ['pandas', 55],
      ['scikit-learn', 50],
    ],
  },
];
const SK2 = [
  {
    g: 'Langages',
    g_en: 'Languages',
    l: [
      { n: 'Kotlin', v: 85, i: 'kotlin' },
      { n: 'Python', v: 75, i: 'python' },
      { n: 'Go', v: 55, i: 'go' },
      { n: 'JavaScript', v: 65, i: 'javascript' },
      { n: 'HTML / CSS', v: 80, i: 'html5' },
      { n: 'PHP', v: 60, i: 'php' },
      { n: 'Bash', v: 65, i: 'gnubash' },
    ],
  },
  {
    g: 'Mobile et back end',
    g_en: 'Mobile & back end',
    l: [
      { n: 'Android Studio', v: 65, i: 'androidstudio' },
      { n: 'Jetpack Compose', v: 55, i: 'jetpackcompose' },
      { n: 'Kotlin Multiplatform', v: 45, m: 'KMP' },
      { n: 'Ktor', v: 65, i: 'ktor' },
      { n: 'Node.js', v: 55, i: 'nodedotjs' },
    ],
  },
  {
    g: 'Web',
    l: [
      { n: 'Next.js', v: 55, i: 'nextdotjs' },
      { n: 'React', v: 55, i: 'react' },
      { n: 'CodeIgniter 4', v: 45, i: 'codeigniter' },
      { n: 'Supabase', v: 50, i: 'supabase' },
      { n: 'API REST', n_en: 'REST APIs', v: 60, m: 'API' },
    ],
  },
  {
    g: 'Bases de données',
    g_en: 'Databases',
    l: [
      { n: 'SQL', v: 70, m: 'SQL' },
      { n: 'MySQL', v: 65, i: 'mysql' },
      { n: 'SQLite', v: 65, i: 'sqlite' },
      { n: 'MongoDB', v: 55, i: 'mongodb' },
    ],
  },
  {
    g: 'Data',
    l: [
      { n: 'pandas', v: 60, i: 'pandas' },
      { n: 'scikit-learn', v: 60, i: 'scikitlearn' },
      { n: 'Jupyter', v: 60, i: 'jupyter' },
      { n: 'Excel', v: 70, m: 'X', c: '#21a366' },
    ],
  },
  {
    g: 'Réseau et systèmes',
    g_en: 'Networking & systems',
    l: [
      { n: 'Linux', v: 55, i: 'linux' },
      {
        n: 'Réseau (DNS, DHCP, VLAN, NAT)',
        n_en: 'Networking (DNS, DHCP, VLAN, NAT)',
        v: 65,
        m: 'NET',
      },
      { n: 'Wireshark', v: 45, i: 'wireshark' },
    ],
  },
  {
    g: 'Outils',
    g_en: 'Tools',
    l: [
      { n: 'VS Code', v: 80, m: 'VS', c: '#2f9bff' },
      { n: 'JetBrains', v: 75, i: 'jetbrains' },
      { n: 'Git', v: 80, i: 'git' },
      { n: 'GitLab', v: 80, i: 'gitlab' },
      { n: 'GitHub', v: 70, i: 'github' },
      { n: 'Docker', v: 55, i: 'docker' },
      { n: 'Gradle', v: 65, i: 'gradle' },
      { n: 'Mocodo', v: 60, m: 'MCD' },
    ],
  },
  {
    g: 'Méthodes et pratiques',
    g_en: 'Methods & practices',
    l: [
      { n: 'Méthodes agiles', n_en: 'Agile methods', v: 70, m: '↻' },
      { n: 'Prompt engineering', v: 75, m: 'IA' },
      { n: 'UML', v: 95, m: 'UML' },
      { n: 'Design patterns', v: 60, m: 'DP' },
      { n: 'MVC / MVVM', v: 65, m: 'MVC' },
    ],
  },
];
