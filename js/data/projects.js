// Données : projets (une carte + une fiche de détail par projet)
// Champs : t titre · g tags · d résumé de la carte · k/s statut · kick sous-titre · ctx présentation · team équipe
//          feats fonctionnalités · secs sections libres {h, p, list, table, note} · tech technologies · run étapes de lancement
//          champs *_en = version anglaise du champ (ex. d_en) · f filtres (voir filters.js) · img image de la carte et de la fiche (assets/img/projects/) · url lien du dépôt GitHub (affiché en grand en haut de la fiche ; laisser '' si pas de lien ; urlNote = message affiché à la place)
const P = [
  {
    t: 'Qui est-ce ?',
    g: ['Kotlin', 'Back end', 'Front end'],
    d: 'Notre version du jeu de devinettes, codée en groupe, avec un serveur et une interface.',
    k: 'done',
    s: 'Projet fini',
    kick: 'S2.01 · Développement orienté objets',
    ctx: 'Un « Qui-est-ce ? » en Kotlin réalisé avec les étudiants de première année de l’IUT, jouable à deux grâce à un serveur.',
    feats: [
      'Jeu à deux joueurs, relié par un serveur',
      'Application en Kotlin avec une interface',
      'Serveur configurable : l’IP et le port se changent dans un fichier de configuration',
    ],
    tech: ['Kotlin', 'Client / serveur'],
    run: ['Exécuter Main.kt', 'Pour changer l’IP et le port du serveur, modifier Configuration.kt'],
    url: 'https://github.com/hebertartus-cpu/Qui-est-ce_Promo_IUT',
    img: 'assets/img/projects/qui-est-ce.webp',
    t_en: 'Guess Who?',
    d_en: 'Our version of the guessing game, built as a team, with a server and an interface.',
    kick_en: 'S2.01 · Object-oriented development',
    ctx_en:
      'A “Guess Who?” game in Kotlin, made with the first-year students of the IUT and playable by two players through a server.',
    feats_en: [
      'Two-player game connected through a server',
      'Kotlin application with a user interface',
      'Configurable server: the IP and port are changed in a configuration file',
    ],
    tech_en: ['Kotlin', 'Client / server'],
    run_en: ['Run Main.kt', 'To change the server IP and port, edit Configuration.kt'],
    s_en: 'Finished project',
    f: ['kotlin', 'jeu'],
  },
  {
    t: 'Quadtree',
    g: ['Go', 'Quadtree', 'Jeu 2D'],
    d: 'Un jeu 2D en Go dont le terrain est géré par des quadtrees, avec 10 extensions.',
    k: 'done',
    s: 'Projet fini',
    kick: 'SAÉ S1.02 « Implémentation des besoins client » · 2024-2025',
    ctx: 'Un jeu 2D développé en Go, dont le terrain est géré par des quadtrees. Un personnage s’y déplace ; l’énoncé fournissait seulement ses déplacements simples dans une zone de 10 × 10 cases.',
    team: ['Damien Monnin', 'Artus Hébert'],
    teamNote: 'Groupe 2',
    feats: [
      'Mission : donner vie au jeu en ajoutant de nouvelles fonctionnalités, tout en respectant le principe des quadtrees',
      '10 extensions activables depuis un fichier de configuration (cmd.json)',
      'Les fonctions readFloorFromFile, updateFromFileFloor, MakeFromArray et GetContent ont été complétées à deux',
    ],
    secs: [
      {
        h: 'Les extensions',
        p: 'Chacune se pilote depuis <code>cmd.json</code>. Pour qu’elles fonctionnent, il faut utiliser les quadtrees (<code>FloorKind = 2</code>) et une caméra mouvante (<code>CameraMode = 1</code>).',
        table: {
          head: ['N°', 'Extension', 'Champ JSON'],
          rows: [
            ['0', 'Coordonnées initiales', '<code>CoInit</code>'],
            ['1', 'Génération aléatoire de terrain', '<code>RandomFixe</code>'],
            ['2', 'Enregistrement d’un terrain', '<code>SaveName</code>'],
            ['3', 'Animation des décors', '<code>Animation</code>'],
            ['4', 'Téléporteurs', '<code>TPactive</code>'],
            ['5', 'Interdiction de marcher sur l’eau', '<code>ForbiddenFloor</code>'],
            ['6', 'Caméra bloquée aux bords du terrain', '<code>CamBloque</code>'],
            ['11', 'La terre est ronde', '<code>RoundEarth</code>'],
            ['12', 'Zoom', '<code>Zomm</code>'],
            ['13', 'Génération de terrain à la volée', '<code>InfinitRandom</code>'],
          ],
        },
      },
      {
        h: 'Quelques extensions en détail',
        list: [
          'Téléporteurs : la touche T pose un portail sous le joueur, R les supprime. Il en faut 2 (et pas plus) pour se téléporter de l’un à l’autre',
          'La terre est ronde : en avançant vers le vide au bord du terrain, le joueur réapparaît sur le bord opposé',
          'Zoom : E zoome et F dézoome d’une case, le terrain affiché ne descend pas sous 3 × 3',
          'Génération à la volée : un nouveau terrain est généré dans la direction du déplacement, à l’infini et dans les 4 directions',
          'Caméra bloquée aux bords : elle s’arrête avant de laisser apparaître du vide, et le joueur ne peut pas sortir du terrain',
        ],
      },
    ],
    tech: ['Go', 'Quadtree', 'Configuration JSON'],
    run: [
      'Cloner le dépôt',
      'Ouvrir le dossier cmd',
      'Exécuter cmd.exe',
      'Régler les extensions dans cmd.json',
    ],
    url: 'https://github.com/hebertartus-cpu/Quadtree_project',
    img: 'assets/img/projects/quadtree.webp',
    d_en: 'A 2D game in Go whose terrain is managed by quadtrees, with 10 extensions.',
    g_en: ['Go', 'Quadtree', '2D game'],
    kick_en: 'SAÉ S1.02 “Implementing client requirements” · 2024-2025',
    ctx_en:
      'A 2D game developed in Go, whose terrain is managed by quadtrees. A character moves around it; the assignment only provided basic movement in a 10 × 10 tile area.',
    teamNote_en: 'Group 2',
    feats_en: [
      'Mission: bring the game to life by adding new features while respecting the quadtree principle',
      '10 extensions that can be switched on from a configuration file (cmd.json)',
      'The functions readFloorFromFile, updateFromFileFloor, MakeFromArray and GetContent were completed together',
    ],
    secs_en: [
      {
        h: 'The extensions',
        p: 'Each one is controlled from <code>cmd.json</code>. For them to work, quadtrees (<code>FloorKind = 2</code>) and a moving camera (<code>CameraMode = 1</code>) must be used.',
        table: {
          head: ['No.', 'Extension', 'JSON field'],
          rows: [
            ['0', 'Starting coordinates', '<code>CoInit</code>'],
            ['1', 'Random terrain generation', '<code>RandomFixe</code>'],
            ['2', 'Saving a terrain', '<code>SaveName</code>'],
            ['3', 'Animated scenery', '<code>Animation</code>'],
            ['4', 'Teleporters', '<code>TPactive</code>'],
            ['5', 'No walking on water', '<code>ForbiddenFloor</code>'],
            ['6', 'Camera locked at the terrain edges', '<code>CamBloque</code>'],
            ['11', 'The Earth is round', '<code>RoundEarth</code>'],
            ['12', 'Zoom', '<code>Zomm</code>'],
            ['13', 'On-the-fly terrain generation', '<code>InfinitRandom</code>'],
          ],
        },
      },
      {
        h: 'A few extensions in detail',
        list: [
          'Teleporters: the T key places a portal under the player, R removes them. Two portals (no more) are needed to teleport from one to the other',
          'The Earth is round: walking towards the void at the edge of the terrain makes the player reappear on the opposite edge',
          'Zoom: E zooms in and F zooms out by one tile; the displayed terrain cannot go below 3 × 3',
          'On-the-fly generation: a new terrain is generated in the direction of movement, endlessly and in all 4 directions',
          'Camera locked at the edges: it stops before showing void, and the player cannot leave the terrain',
        ],
      },
    ],
    tech_en: ['Go', 'Quadtree', 'JSON configuration'],
    run_en: [
      'Clone the repository',
      'Open the cmd folder',
      'Run cmd.exe',
      'Set the extensions in cmd.json',
    ],
    s_en: 'Finished project',
    f: ['go', 'jeu'],
  },
  {
    t: 'Échange de fichiers TCP',
    g: ['Go', 'TCP', 'Client / serveur'],
    d: 'Un client et un serveur en Go pour échanger des fichiers via TCP, avec un protocole texte simple.',
    k: 'done',
    s: 'Projet fini',
    kick: 'IUT de Nantes · Module R3.05',
    ctx: 'Un serveur et un client écrits en Go qui échangent des fichiers à travers une connexion TCP, selon un protocole texte simple. Le serveur met à disposition les fichiers d’un dossier ; les clients peuvent les lister et les télécharger.',
    team: ['Artus Hébert', 'Alex Blanchet', 'Paul Gloannec'],
    feats: [
      'Plusieurs clients servis en même temps, sans race condition',
      'Journal de chaque connexion : date et adresse du client, fichiers téléchargés, date de déconnexion',
      'Nombre de clients connectés affiché en temps réel',
      'Mode debug pour suivre l’exécution côté client et côté serveur',
      'Un second port, réservé à un client de contrôle, pour administrer le serveur',
      'Toutes les erreurs sont traitées et le code est documenté',
    ],
    secs: [
      {
        h: 'Le protocole',
        p: 'Deux types de messages circulent : les éléments de protocole (commandes et réponses, toujours terminés par un retour à la ligne) et les données (le contenu des fichiers, en flux binaire).',
        table: {
          head: ['Commande', 'Réponse du serveur', 'Description'],
          rows: [
            [
              '<code>List</code>',
              'FileCnt n, puis une ligne « nom taille » par fichier',
              'Liste les fichiers disponibles',
            ],
            [
              '<code>Get nom</code>',
              'FileUnknown, ou Start suivi du flux binaire',
              'Télécharge un fichier',
            ],
            ['<code>End</code>', '—', 'Déconnecte le client'],
          ],
        },
      },
      {
        h: 'La connexion de contrôle',
        p: 'Le serveur n’accepte qu’une seule connexion à la fois sur ce second port. Elle répond à List (mais pas à Get) et aux commandes suivantes :',
        table: {
          head: ['Commande', 'Réponse', 'Description'],
          rows: [
            [
              '<code>Hide nom</code>',
              'OK ou FileUnknown',
              'Retire un fichier de la liste sans le supprimer du disque',
            ],
            [
              '<code>Reveal nom</code>',
              'OK ou FileUnknown',
              'Remet dans la liste un fichier caché',
            ],
            [
              '<code>Terminate</code>',
              'OK',
              'Termine les réponses en cours, déconnecte tous les clients, puis arrête le serveur',
            ],
          ],
        },
      },
      {
        h: 'Organisation du code',
        p: 'Le projet suit le standard project-layout de Go : cmd/ pour les points d’entrée du client et du serveur, internal/app pour le code des deux applications et internal/pkg/proto pour le protocole commun.',
      },
    ],
    tech: ['Go', 'TCP', 'Client / serveur', 'Concurrence'],
    run: [
      'go build -C cmd/server et go build -C cmd/client',
      './cmd/server/server &lt;dossier à partager&gt;',
      './cmd/client/client (le serveur écoute par défaut sur le port 3333)',
    ],
    url: 'https://github.com/hebertartus-cpu/Projet_Client_Server',
    img: 'assets/img/projects/tcp.webp',
    t_en: 'TCP file transfer',
    d_en: 'A Go client and server that exchange files over TCP, with a simple text protocol.',
    g_en: ['Go', 'TCP', 'Client / server'],
    kick_en: 'IUT de Nantes · Module R3.05',
    ctx_en:
      'A server and a client written in Go that exchange files over a TCP connection, following a simple text protocol. The server makes the files of a folder available; clients can list and download them.',
    feats_en: [
      'Several clients served at the same time, without race conditions',
      'A log of every connection: date and address of the client, downloaded files, disconnection date',
      'Number of connected clients displayed in real time',
      'Debug mode to follow execution on both the client and the server',
      'A second port, reserved for a control client, to administer the server',
      'All errors are handled and the code is documented',
    ],
    secs_en: [
      {
        h: 'The protocol',
        p: 'Two kinds of messages travel between them: protocol elements (commands and replies, always ending with a line break) and data (the content of the files, as a binary stream).',
        table: {
          head: ['Command', 'Server reply', 'Description'],
          rows: [
            [
              '<code>List</code>',
              'FileCnt n, then one “name size” line per file',
              'Lists the available files',
            ],
            [
              '<code>Get name</code>',
              'FileUnknown, or Start followed by the binary stream',
              'Downloads a file',
            ],
            ['<code>End</code>', '—', 'Disconnects the client'],
          ],
        },
      },
      {
        h: 'The control connection',
        p: 'The server accepts only one connection at a time on this second port. It answers List (but not Get) and the following commands:',
        table: {
          head: ['Command', 'Reply', 'Description'],
          rows: [
            [
              '<code>Hide name</code>',
              'OK or FileUnknown',
              'Removes a file from the list without deleting it from the disk',
            ],
            [
              '<code>Reveal name</code>',
              'OK or FileUnknown',
              'Puts a hidden file back in the list',
            ],
            [
              '<code>Terminate</code>',
              'OK',
              'Finishes ongoing replies, disconnects every client, then stops the server',
            ],
          ],
        },
      },
      {
        h: 'Code organisation',
        p: 'The project follows Go’s standard project-layout: cmd/ for the client and server entry points, internal/app for the code of both applications and internal/pkg/proto for the shared protocol.',
      },
    ],
    tech_en: ['Go', 'TCP', 'Client / server', 'Concurrency'],
    run_en: [
      'go build -C cmd/server and go build -C cmd/client',
      './cmd/server/server &lt;folder to share&gt;',
      './cmd/client/client (the server listens on port 3333 by default)',
    ],
    s_en: 'Finished project',
    f: ['go', 'reseau'],
  },
  {
    t: 'Véloscope',
    g: ['PHP', 'Docker', 'Site web'],
    d: 'Le Marché Complet du Vélo : une boutique en ligne de vélos en CodeIgniter 4, avec Docker.',
    k: 'done',
    s: 'Projet fini',
    kick: 'SAÉ semestre 3 · BUT · Groupe 4, équipe 5',
    ctx: 'Véloscope, « Le Marché Complet du Vélo », est une boutique en ligne de vélos : VTT, VTC, vélos de ville et vélos cargo. Le site est développé en PHP avec CodeIgniter 4 et déployé avec Docker (PHP, MySQL, phpMyAdmin). Le dépôt regroupe tous les volets de la SAÉ.',
    team: ['Artus Hébert', 'Paul Gloannec', 'Alex Blanchet', 'Baptiste Fenart'],
    feats: [
      'Les clients choisissent leur vélo et y ajoutent des options (garde-boue, assurance, livraison montée)',
      'Choix du mode de livraison',
      'Trois rôles : client, vendeur et modérateur',
    ],
    secs: [
      {
        h: 'Les volets de la SAÉ',
        table: {
          head: ['Volet', 'Contenu'],
          rows: [
            ['Site web', 'Application CodeIgniter 4 et son environnement Docker'],
            [
              'Design patterns',
              'Rapport et implémentation de trois patterns : Factory, Decorator, Strategy',
            ],
            ['Réseau', 'Partie réseau du projet (voir la carte Véloscope · Réseau)'],
            [
              'Communication',
              'Dossier de communication d’entreprise : identité, stratégie externe, communication interne, RGPD',
            ],
            [
              'Analyse',
              'Recueil des exigences, diagramme de cas d’utilisation, scénarios, diagramme de classes d’analyse, démarche inspirée de l’Unified Process',
            ],
          ],
        },
      },
      {
        h: 'Les design patterns',
        p: 'Le rapport justifie, illustre en UML et implémente trois patterns dans le site.',
        table: {
          head: ['Pattern', 'Rôle dans Véloscope'],
          rows: [
            [
              'Factory',
              '<code>ProductEntity::fabrique()</code> crée la bonne sous-classe de vélo (VTT, VTC, VeloVille, VeloCargo) selon sa catégorie',
            ],
            [
              'Decorator',
              'Les options (garde-boue, assurance, livraison montée) s’ajoutent dynamiquement à un vélo et modifient son prix et sa description',
            ],
            [
              'Strategy',
              '<code>ShippingContext</code> calcule les frais de livraison selon le mode choisi (standard, express, point relais)',
            ],
          ],
        },
      },
    ],
    tech: ['PHP', 'CodeIgniter 4', 'Docker', 'MySQL', 'phpMyAdmin', 'UML', 'Design patterns'],
    run: [
      'Cloner le dépôt et ouvrir le dossier images_php_mysql_phpmyadmin',
      'Lancer ./scripts/create.sh : il lance le conteneur, puis crée et remplit la base de données',
      'Ouvrir http://localhost:8080/',
    ],
    url: 'https://github.com/hebertartus-cpu/SAE_marketplace_velos',
    img: 'assets/img/projects/veloscope.webp',
    d_en: 'Le Marché Complet du Vélo: an online bike shop built with CodeIgniter 4 and Docker.',
    g_en: ['PHP', 'Docker', 'Website'],
    kick_en: 'Semester 3 SAÉ · BUT · Group 4, team 5',
    ctx_en:
      'Véloscope, “Le Marché Complet du Vélo”, is an online bike shop: mountain bikes, trekking bikes, city bikes and cargo bikes. The site is built in PHP with CodeIgniter 4 and deployed with Docker (PHP, MySQL, phpMyAdmin). The repository gathers every part of the SAÉ.',
    feats_en: [
      'Customers choose their bike and add options (mudguards, insurance, delivery to the floor)',
      'Choice of delivery method',
      'Three roles: customer, seller and moderator',
    ],
    secs_en: [
      {
        h: 'The parts of the SAÉ',
        table: {
          head: ['Part', 'Content'],
          rows: [
            ['Website', 'CodeIgniter 4 application and its Docker environment'],
            [
              'Design patterns',
              'Report and implementation of three patterns: Factory, Decorator, Strategy',
            ],
            ['Networking', 'Networking part of the project (see the Véloscope · Networking card)'],
            [
              'Communication',
              'Company communication file: identity, external strategy, internal communication, GDPR',
            ],
            [
              'Analysis',
              'Requirements gathering, use case diagram, scenarios, analysis class diagram, an approach inspired by the Unified Process',
            ],
          ],
        },
      },
      {
        h: 'The design patterns',
        p: 'The report justifies, illustrates in UML and implements three patterns in the site.',
        table: {
          head: ['Pattern', 'Role in Véloscope'],
          rows: [
            [
              'Factory',
              '<code>ProductEntity::fabrique()</code> creates the right bike subclass (VTT, VTC, VeloVille, VeloCargo) depending on its category',
            ],
            [
              'Decorator',
              'Options (mudguards, insurance, delivery to the floor) are added dynamically to a bike and change its price and description',
            ],
            [
              'Strategy',
              '<code>ShippingContext</code> computes shipping costs according to the chosen method (standard, express, relay point)',
            ],
          ],
        },
      },
    ],
    tech_en: ['PHP', 'CodeIgniter 4', 'Docker', 'MySQL', 'phpMyAdmin', 'UML', 'Design patterns'],
    run_en: [
      'Clone the repository and open the images_php_mysql_phpmyadmin folder',
      'Run ./scripts/create.sh: it starts the container, then creates and fills the database',
      'Open http://localhost:8080/',
    ],
    s_en: 'Finished project',
    f: ['php', 'web', 'bdd', 'docker', 'patterns', 'mvc'],
  },
  {
    t: 'Véloscope · Réseau',
    g: ['DNS', 'VLAN', 'DHCP'],
    d: 'La partie réseau de Véloscope : DNS, VLAN, DHCP et HTTP sur un réseau de machines virtuelles.',
    k: 'done',
    s: 'Projet fini',
    kick: 'SAÉ semestre 3 · Partie réseau de Véloscope',
    ctx: 'Mise en place d’un petit réseau virtuel de plusieurs machines virtuelles : un routeur, deux serveurs DNS, un serveur DHCP et une machine qui héberge un site web (Apache, PHP, SQLite). L’objectif : que les machines communiquent dans un VLAN dédié et que le site soit accessible par son nom de domaine.',
    team: ['Alex Blanchet', 'Baptiste Fenart', 'Artus Hébert', 'Paul Gloannec'],
    feats: [
      'VLAN : trafic isolé dans le VLAN 12 (10.0.12.0/24)',
      'DNS avec Bind9 : résolution des noms de la zone pol et délégation d’une sous-zone',
      'DHCP avec isc-dhcp-server : distribution automatique des adresses IP',
      'HTTP avec Apache : application web en architecture MVC (PHP et SQLite), accessible par son nom de domaine',
      'NAT avec iptables : redirection du port 8080 du routeur vers le site',
    ],
    secs: [
      {
        h: 'Architecture du réseau',
        p: 'Toutes les machines sont sur le VLAN 12, par l’interface <code>eth1.12</code>.',
        table: {
          head: ['Machine', 'Adresse IP', 'Rôle'],
          rows: [
            ['<code>routeur</code>', '10.0.12.1/24', 'Routeur, serveur DNS (Bind9), NAT'],
            ['<code>serveur</code>', '10.0.12.2/24', 'Serveur du réseau'],
            ['<code>dns-2</code>', '10.0.12.3/24', 'Serveur DNS de la zone déléguée'],
            ['<code>dhcp</code>', '10.0.12.4/24', 'Serveur DHCP'],
            ['<code>interne</code>', '10.0.12.12/24', 'Serveur web (Apache, PHP, SQLite)'],
          ],
        },
      },
      {
        h: 'L’application web',
        p: 'Hébergée sur la machine interne, en architecture MVC : le modèle accède aux données via SQLite, la vue affiche le HTML, le contrôleur porte la logique et index.php sert de point d’entrée.',
      },
      {
        h: 'Problème connu',
        note: 'Lors des tests depuis une machine externe avec un navigateur, une erreur de proxy apparaît. L’équipe n’a pas réussi à la résoudre.',
      },
    ],
    tech: [
      'DNS (Bind9)',
      'VLAN',
      'DHCP',
      'HTTP (Apache)',
      'NAT (iptables)',
      'PHP',
      'SQLite',
      'Machines virtuelles',
    ],
    run: [
      'Sur un poste Linux (SilverBlue) avec les outils vm-run et sftp',
      'Lancer ./start.sh, puis les machines une à une avec vm-run, en leur envoyant leurs fichiers de configuration par SFTP',
      'Tout arrêter avec ./stop.sh',
    ],
    url: 'https://github.com/hebertartus-cpu/SAE_marketplace_velos',
    img: 'assets/img/projects/veloscope-reseau.webp',
    t_en: 'Véloscope · Networking',
    d_en: 'The networking part of Véloscope: DNS, VLAN, DHCP and HTTP on a network of virtual machines.',
    g_en: ['DNS', 'VLAN', 'DHCP'],
    kick_en: 'Semester 3 SAÉ · Networking part of Véloscope',
    ctx_en:
      'Setting up a small virtual network of several virtual machines: a router, two DNS servers, a DHCP server and a machine hosting a website (Apache, PHP, SQLite). The goal: machines communicate inside a dedicated VLAN and the site is reachable by its domain name.',
    feats_en: [
      'VLAN: traffic isolated in VLAN 12 (10.0.12.0/24)',
      'DNS with Bind9: resolution of the pol zone names and delegation of a sub-zone',
      'DHCP with isc-dhcp-server: automatic distribution of IP addresses',
      'HTTP with Apache: web application in an MVC architecture (PHP and SQLite), reachable by its domain name',
      'NAT with iptables: redirection of the router’s port 8080 to the site',
    ],
    secs_en: [
      {
        h: 'Network architecture',
        p: 'All machines are on VLAN 12, through the <code>eth1.12</code> interface.',
        table: {
          head: ['Machine', 'IP address', 'Role'],
          rows: [
            ['<code>routeur</code>', '10.0.12.1/24', 'Router, DNS server (Bind9), NAT'],
            ['<code>serveur</code>', '10.0.12.2/24', 'Network server'],
            ['<code>dns-2</code>', '10.0.12.3/24', 'DNS server of the delegated zone'],
            ['<code>dhcp</code>', '10.0.12.4/24', 'DHCP server'],
            ['<code>interne</code>', '10.0.12.12/24', 'Web server (Apache, PHP, SQLite)'],
          ],
        },
      },
      {
        h: 'The web application',
        p: 'Hosted on the interne machine, in an MVC architecture: the model accesses data through SQLite, the view displays the HTML, the controller holds the logic and index.php is the entry point.',
      },
      {
        h: 'Known issue',
        note: 'When testing from an external machine with a browser, a proxy error appears. The team did not manage to solve it.',
      },
    ],
    tech_en: [
      'DNS (Bind9)',
      'VLAN',
      'DHCP',
      'HTTP (Apache)',
      'NAT (iptables)',
      'PHP',
      'SQLite',
      'Virtual machines',
    ],
    run_en: [
      'On a Linux workstation (SilverBlue) with the vm-run and sftp tools',
      'Run ./start.sh, then start the machines one by one with vm-run, sending them their configuration files over SFTP',
      'Stop everything with ./stop.sh',
    ],
    s_en: 'Finished project',
    f: ['reseau', 'linux', 'web', 'mvc'],
  },
  {
    t: 'Lab VLAN · DHCP · SMTP',
    g: ['VLAN', 'DHCP', 'SMTP'],
    d: 'Un lab réseau : VLAN 802.1Q, routage, DHCP, DNS et SMTP, prouvé avec des captures Wireshark.',
    k: 'done',
    s: 'Projet fini',
    kick: 'TP de réseaux · BUT Informatique · IUT de Nantes',
    ctx: 'Un lab réseau monté sur des machines virtuelles : un réseau segmenté en deux zones reliées par un routeur, avec VLAN 802.1Q, routage, DHCP, DNS et SMTP (Postfix). Le bon fonctionnement de chaque service est prouvé par l’analyse de captures Wireshark.',
    team: ['Artus Hébert', 'Yanis Coffi'],
    teamNote: 'Livrables 1 et 2 : Artus Hébert · livrable 3 : Yanis Coffi',
    feats: [
      'VLAN 150 (802.1Q) : trames étiquetées visibles dans Wireshark, entre le client, le serveur DHCP et le routeur',
      'Routage : routes statiques et forwarding IPv4 sur le routeur, ping de bout en bout ; le TTL à 63 dans les captures confirme le passage par le routeur',
      'DNS : résolution de smtp150.mail150.com (CNAME puis adresse 192.168.0.50) via le serveur DNS du LAN',
      'DHCP (ISC) : séquence DORA complète, plage dynamique de 172.20.150.10 à 172.20.150.100 et adresse fixe pour le client grâce à son adresse MAC',
      'SMTP (Postfix) : session ouverte à la main avec nc (EHLO, MAIL FROM, RCPT TO, DATA, QUIT) et mail retrouvé dans le Maildir du destinataire',
    ],
    secs: [
      {
        h: 'Objectif',
        p: 'Mettre en place un petit réseau segmenté en deux zones reliées par un routeur, y déployer des services réseau classiques et prouver leur bon fonctionnement par l’analyse de captures de trames. Un mail est envoyé du client (VLAN) vers le serveur SMTP (LAN), à travers le routeur.',
        list: [
          'Un VLAN 150 (802.1Q) avec un client, un serveur DHCP et le routeur',
          'Un LAN 192.168.0.0/24 avec un serveur SMTP, un serveur DNS (lecture seule) et le routeur',
          'Un routeur qui interconnecte les deux réseaux',
        ],
      },
      {
        h: 'Architecture',
        p: 'Le serveur SMTP se nomme <code>smtp150.mail150.com</code>.',
        table: {
          head: ['Machine', 'Interface', 'Adresse IP', 'Réseau'],
          rows: [
            ['<code>Client</code>', '<code>eth2.150</code>', '172.20.150.1/24', 'VLAN 150'],
            ['<code>DHCP</code>', '<code>eth2.150</code>', '172.20.150.2/24', 'VLAN 150'],
            ['<code>Routeur</code>', '<code>eth2.150</code>', '172.20.150.254/24', 'VLAN 150'],
            ['<code>Routeur</code>', '<code>eth3</code>', '192.168.0.150/24', 'LAN'],
            ['<code>SMTP</code>', '<code>eth3</code>', '192.168.0.50/24', 'LAN'],
            ['<code>DNS</code>', '<code>eth3</code>', '192.168.0.254/24', 'LAN'],
          ],
        },
      },
      {
        h: 'Les livrables',
        list: [
          'Rapport de configuration réseau : plan d’adressage, tables de routage, commandes de configuration, analyse des captures VLAN, DNS et routage',
          'Manuel utilisateur DHCP : installation et configuration d’isc-dhcp-server, tests côté client, analyse de la capture DHCP',
          'Analyse de session SMTP : installation et configuration de Postfix, envoi d’un mail avec nc, vérification de la réception, analyse de la capture SMTP',
          'Captures Wireshark (.pcapng) servant de preuves pour chaque analyse',
        ],
      },
    ],
    tech: [
      'Linux (Debian)',
      'iproute2',
      'VLAN 802.1Q',
      'isc-dhcp-server',
      'Postfix',
      'netcat',
      'nslookup',
      'Wireshark',
    ],
    run: [
      'Créer et lancer les VM : client, DHCP, routeur, SMTP et la VM DNS fournie',
      'Configurer les interfaces VLAN et les adresses de chaque machine',
      'Ajouter les routes statiques et vérifier le forwarding sur le routeur',
      'Installer et configurer le DHCP, puis Postfix, et envoyer un mail depuis le client',
    ],
    url: 'https://github.com/hebertartus-cpu/vlan-dhcp-smtp-lab',
    img: 'assets/img/projects/lab-vlan-dhcp-smtp.webp',
    d_en: 'A networking lab: 802.1Q VLAN, routing, DHCP, DNS and SMTP, proven with Wireshark captures.',
    g_en: ['VLAN', 'DHCP', 'SMTP'],
    kick_en: 'Networking lab · BUT Computer Science · IUT de Nantes',
    ctx_en:
      'A networking lab built on virtual machines: a network split into two zones linked by a router, with 802.1Q VLAN, routing, DHCP, DNS and SMTP (Postfix). The proper working of each service is proven by analysing Wireshark captures.',
    teamNote_en: 'Deliverables 1 and 2: Artus Hébert · deliverable 3: Yanis Coffi',
    feats_en: [
      'VLAN 150 (802.1Q): tagged frames visible in Wireshark between the client, the DHCP server and the router',
      'Routing: static routes and IPv4 forwarding on the router, end-to-end ping; the TTL of 63 in the captures confirms the packets go through the router',
      'DNS: resolution of smtp150.mail150.com (CNAME then address 192.168.0.50) through the LAN’s DNS server',
      'DHCP (ISC): complete DORA sequence, dynamic range from 172.20.150.10 to 172.20.150.100 and a fixed address for the client thanks to its MAC address',
      'SMTP (Postfix): session opened by hand with nc (EHLO, MAIL FROM, RCPT TO, DATA, QUIT) and the mail found in the recipient’s Maildir',
    ],
    secs_en: [
      {
        h: 'Goal',
        p: 'Set up a small network split into two zones linked by a router, deploy classic network services on it and prove they work by analysing captured frames. A mail is sent from the client (VLAN) to the SMTP server (LAN) through the router.',
        list: [
          'A VLAN 150 (802.1Q) with a client, a DHCP server and the router',
          'A 192.168.0.0/24 LAN with an SMTP server, a (read-only) DNS server and the router',
          'A router that links the two networks',
        ],
      },
      {
        h: 'Architecture',
        p: 'The SMTP server is named <code>smtp150.mail150.com</code>.',
        table: {
          head: ['Machine', 'Interface', 'IP address', 'Network'],
          rows: [
            ['<code>Client</code>', '<code>eth2.150</code>', '172.20.150.1/24', 'VLAN 150'],
            ['<code>DHCP</code>', '<code>eth2.150</code>', '172.20.150.2/24', 'VLAN 150'],
            ['<code>Router</code>', '<code>eth2.150</code>', '172.20.150.254/24', 'VLAN 150'],
            ['<code>Router</code>', '<code>eth3</code>', '192.168.0.150/24', 'LAN'],
            ['<code>SMTP</code>', '<code>eth3</code>', '192.168.0.50/24', 'LAN'],
            ['<code>DNS</code>', '<code>eth3</code>', '192.168.0.254/24', 'LAN'],
          ],
        },
      },
      {
        h: 'The deliverables',
        list: [
          'Network configuration report: addressing plan, routing tables, configuration commands, analysis of the VLAN, DNS and routing captures',
          'DHCP user manual: installing and configuring isc-dhcp-server, client-side tests, analysis of the DHCP capture',
          'SMTP session analysis: installing and configuring Postfix, sending a mail with nc, checking its delivery, analysis of the SMTP capture',
          'Wireshark captures (.pcapng) used as evidence for each analysis',
        ],
      },
    ],
    tech_en: [
      'Linux (Debian)',
      'iproute2',
      'VLAN 802.1Q',
      'isc-dhcp-server',
      'Postfix',
      'netcat',
      'nslookup',
      'Wireshark',
    ],
    run_en: [
      'Create and start the VMs: client, DHCP, router, SMTP and the provided DNS VM',
      'Configure the VLAN interfaces and the addresses of each machine',
      'Add the static routes and check forwarding on the router',
      'Install and configure DHCP, then Postfix, and send a mail from the client',
    ],
    s_en: 'Finished project',
    f: ['reseau', 'linux', 'wireshark'],
  },
  {
    t: 'Application de films',
    g: ['Android', 'Jetpack Compose', 'TMDB'],
    d: 'Une application Android pour découvrir, rechercher et filtrer des films avec l’API TMDB.',
    k: 'done',
    s: 'Projet fini',
    kick: 'SAÉ · Équipe 4_01_b',
    ctx: 'Une application Android pour découvrir, rechercher et filtrer des films grâce à l’API The Movie Database (TMDB). Elle repose sur une interface entièrement déclarative (Jetpack Compose) et une architecture réactive MVVM.',
    team: ['Alex Blanchet', 'Paul Gloannec', 'Artus Hébert'],
    feats: [
      'Films populaires chargés automatiquement à l’ouverture',
      'Recherche rapide d’un film par son titre',
      'Recherche avancée combinant nom, année de sortie et genre, avec un curseur de note minimale',
      'Genres récupérés en temps réel depuis l’API TMDB',
      'Cartes de films avec affiche, titre, année et note',
      'Pagination Précédent / Suivant, la liste remontant en haut à chaque changement de page',
      'Fiche détaillée d’un film, avec son synopsis complet',
    ],
    secs: [
      {
        h: 'Stack technique',
        table: {
          head: ['Domaine', 'Technologie'],
          rows: [
            ['Langage', 'Kotlin'],
            ['Interface', 'Jetpack Compose'],
            ['Réseau', 'Ktor Client'],
            ['Images', 'Coil (chargement asynchrone et cache)'],
            ['Sérialisation', 'Kotlinx Serialization (JSON)'],
            ['Architecture', 'MVVM avec Repository Pattern'],
            ['Gestion d’état', 'StateFlow et flux de données unidirectionnel (UDF)'],
          ],
        },
      },
    ],
    tech: ['Kotlin', 'Jetpack Compose', 'Ktor', 'Coil', 'Kotlinx Serialization', 'MVVM', 'TMDB'],
    run: [
      'Ouvrir le dépôt dans Android Studio',
      'Obtenir une clé d’API sur TMDB et la renseigner dans Constantes.kt',
      'Lancer l’application sur un émulateur ou un téléphone en mode développeur',
    ],
    url: 'https://github.com/hebertartus-cpu/Application_recherche_de_films',
    img: 'assets/img/projects/app-films.webp',
    t_en: 'Movie search app',
    d_en: 'An Android app to discover, search and filter movies with the TMDB API.',
    g_en: ['Android', 'Jetpack Compose', 'TMDB'],
    kick_en: 'SAÉ · Team 4_01_b',
    ctx_en:
      'An Android app to discover, search and filter movies thanks to The Movie Database (TMDB) API. It relies on a fully declarative interface (Jetpack Compose) and a reactive MVVM architecture.',
    feats_en: [
      'Popular movies loaded automatically when the app opens',
      'Quick search for a movie by its title',
      'Advanced search combining name, release year and genre, with a minimum rating slider',
      'Genres fetched in real time from the TMDB API',
      'Movie cards with poster, title, year and rating',
      'Previous / Next pagination, the list scrolling back to the top at every page change',
      'Detailed movie page, with its full synopsis',
    ],
    secs_en: [
      {
        h: 'Technical stack',
        table: {
          head: ['Area', 'Technology'],
          rows: [
            ['Language', 'Kotlin'],
            ['Interface', 'Jetpack Compose'],
            ['Network', 'Ktor Client'],
            ['Images', 'Coil (asynchronous loading and cache)'],
            ['Serialization', 'Kotlinx Serialization (JSON)'],
            ['Architecture', 'MVVM with Repository Pattern'],
            ['State management', 'StateFlow and unidirectional data flow (UDF)'],
          ],
        },
      },
    ],
    run_en: [
      'Open the repository in Android Studio',
      'Get an API key from TMDB and put it in Constantes.kt',
      'Run the app on an emulator or a phone in developer mode',
    ],
    s_en: 'Finished project',
    f: ['kotlin', 'mobile', 'api', 'mvc'],
  },
  {
    t: 'API Interpol',
    g: ['API REST', 'Microservices', 'Node.js'],
    d: 'Une API REST en microservices qui s’appuie sur les notices rouges et jaunes d’Interpol.',
    k: 'done',
    s: 'Projet fini',
    kick: 'Projet en équipe · API REST',
    ctx: 'Une API REST en microservices qui s’appuie sur les données d’Interpol (notices rouges : personnes recherchées, notices jaunes : personnes disparues) et y ajoute de nouvelles routes : recherches croisées, signalements de personnes disparues et gestion de clefs d’accès.',
    team: ['Artus Hébert', 'Martin Cozic', 'Alexy Joly', 'Alex Blanchet'],
    feats: [
      'Parcourir et comparer les notices (par pays, date, ville, mot-clé, visage…)',
      'Signaler la présence d’une personne disparue, à une date et à un lieu précis, et consulter les signalements',
      'Gérer des clefs d’API pour protéger l’accès aux routes sensibles',
    ],
    secs: [
      {
        h: 'Architecture',
        p: 'Un proxy reçoit toutes les requêtes et les redirige vers le bon microservice.',
        table: {
          head: ['Microservice', 'Routes', 'Rôle'],
          rows: [
            ['Proxy', '—', 'Point d’entrée unique de l’API (port 8080 par défaut)'],
            [
              'Recherche affinée',
              '<code>/api/trouve</code>',
              'Parcourir et comparer les notices rouges et jaunes',
            ],
            [
              'Signalements',
              '<code>/api/signalement</code>',
              'Signaler et consulter les apparitions de personnes disparues',
            ],
            [
              'Clefs API',
              '<code>/api/clefs</code>',
              'Créer, lister et supprimer les clefs d’accès (réservé à l’administrateur)',
            ],
          ],
        },
      },
      {
        h: 'Quelques routes de recherche',
        list: [
          '<code>/rouge/insulte/{id}</code> : le prénom et le nom du criminel, suivis d’une insulte',
          '<code>/rouge/naissanceprochegeo/{ville}</code> : les criminels nés le plus près d’une ville, avec la distance',
          '<code>/rouge/visage/paysnaissance/{pays}</code> : les visages des criminels nés dans un pays',
          '<code>/rouge/mechantpaschezlui</code> : les criminels ayant agi hors de leur pays d’origine',
          '<code>/jaune/peutetrealler/{pays}</code> : les disparus ayant pu passer par un pays',
        ],
      },
      {
        h: 'Sécurité et fiabilité',
        list: [
          'Les routes protégées demandent une clef d’API dans l’en-tête X-API-Key ; la gestion des clefs exige une clef administrateur',
          'L’ajout de signalement est limité à 10 requêtes par heure et par adresse IP (au-delà : code 429)',
          'Des codes de réponse HTTP cohérents (200, 201, 202, 400, 401, 403, 404, 422, 429) avec un message JSON explicite',
        ],
      },
      {
        h: 'API utilisées et tests',
        p: 'L’API publique d’Interpol fournit les notices, et une API de citations aléatoires sert pour les messages d’erreur. Une batterie complète de commandes cURL (une par route, avec les cas d’échec) accompagne la spécification des routes.',
      },
    ],
    tech: ['Node.js', 'npm', 'API REST', 'Microservices', 'cURL'],
    run: [
      'npm i',
      'npm run start-db',
      'Dans des terminaux séparés : npm run start-clefs, start-recherche, start-signalements puis start-proxy',
      'Vérifier avec curl http://localhost:8080/ping',
    ],
    url: 'https://github.com/hebertartus-cpu/Interpol_finder',
    img: 'assets/img/projects/api-interpol.webp',
    d_en: 'A REST API built as microservices on top of Interpol’s red and yellow notices.',
    kick_en: 'Team project · REST API',
    ctx_en:
      'A REST API built as microservices that relies on Interpol data (red notices: wanted people, yellow notices: missing people) and adds new routes: cross searches, sightings of missing people and management of access keys.',
    feats_en: [
      'Browse and compare notices (by country, date, city, keyword, face…)',
      'Report that a missing person was seen, at a given date and place, and consult the sightings',
      'Manage API keys to protect access to sensitive routes',
    ],
    secs_en: [
      {
        h: 'Architecture',
        p: 'A proxy receives every request and redirects it to the right microservice.',
        table: {
          head: ['Microservice', 'Routes', 'Role'],
          rows: [
            ['Proxy', '—', 'Single entry point of the API (port 8080 by default)'],
            [
              'Refined search',
              '<code>/api/trouve</code>',
              'Browse and compare red and yellow notices',
            ],
            [
              'Sightings',
              '<code>/api/signalement</code>',
              'Report and consult sightings of missing people',
            ],
            [
              'API keys',
              '<code>/api/clefs</code>',
              'Create, list and delete access keys (administrator only)',
            ],
          ],
        },
      },
      {
        h: 'A few search routes',
        list: [
          '<code>/rouge/insulte/{id}</code>: the criminal’s first and last name, followed by an insult',
          '<code>/rouge/naissanceprochegeo/{ville}</code>: criminals born closest to a city, with the distance',
          '<code>/rouge/visage/paysnaissance/{pays}</code>: the faces of criminals born in a country',
          '<code>/rouge/mechantpaschezlui</code>: criminals who acted outside their home country',
          '<code>/jaune/peutetrealler/{pays}</code>: missing people who may have gone through a country',
        ],
      },
      {
        h: 'Security and reliability',
        list: [
          'Protected routes require an API key in the X-API-Key header; key management requires an administrator key',
          'Adding a sighting is limited to 10 requests per hour per IP address (beyond that: code 429)',
          'Consistent HTTP response codes (200, 201, 202, 400, 401, 403, 404, 422, 429) with an explicit JSON message',
        ],
      },
      {
        h: 'APIs used and tests',
        p: 'Interpol’s public API provides the notices, and a random quotes API is used for error messages. A complete battery of cURL commands (one per route, including failure cases) goes with the route specification.',
      },
    ],
    run_en: [
      'npm i',
      'npm run start-db',
      'In separate terminals: npm run start-clefs, start-recherche, start-signalements then start-proxy',
      'Check with curl http://localhost:8080/ping',
    ],
    s_en: 'Finished project',
    f: ['node', 'api', 'web', 'bdd'],
  },
  {
    t: 'Dashboard Squad',
    g: ['Python', 'Excel', 'Automatisation'],
    d: 'L’outil que j’ai fait en stage pour générer et mettre à jour des tableaux de bord Excel tout seul.',
    k: 'pub',
    s: 'Projet fini',
    kick: 'Stage de 2ᵉ année de BUT · CATS · 20 avril – 26 juin 2026',
    ctx: 'Une application Python avec interface graphique, développée pendant mon stage chez Crédit Agricole Technologies & Services (CATS), à la Direction Risques et Cybersécurité de Nantes. Elle automatise la création et la mise à jour mensuelle des tableaux de bord Excel de suivi des risques des squads et des tribus.',
    feats: [
      'Mise à jour d’un tableau de bord existant à partir de trois nouveaux fichiers sources, en gardant intacts les formules, les liens entre feuilles et les tableaux croisés dynamiques',
      'Création d’un nouveau tableau de bord pour une tribu, à partir d’un modèle, avec une feuille par squad mise en forme automatiquement',
      'Interface simple, utilisable sans compétences techniques',
      'Gestion des tribus et des squads depuis l’interface, sans toucher au code (fichier tribes.json)',
      'Mise en forme conditionnelle du score de risque, de A (le plus sécurisé) à E',
      'Exécutable Windows autonome, sans installation de Python',
    ],
    secs: [
      {
        h: 'Le problème',
        p: 'Chaque mois, l’équipe du Centre de Compétences Maîtrise des Risques Produits mettait à jour à la main un classeur Excel regroupant les produits et solutions de CATS. Trois feuilles de données (MAPS, TI, RisqueScore) alimentent les feuilles de chaque squad par formules et tableaux croisés dynamiques.',
        list: [
          'Temps : une tâche longue, à refaire chaque mois',
          'Intégrité des données : une erreur de manipulation pouvait casser les liens entre feuilles',
          'Dépendance : une seule personne maîtrisait le fichier',
          'Lisibilité : des milliers de lignes, peu pratiques à analyser',
        ],
      },
      {
        h: 'Architecture',
        p: 'L’interface est strictement séparée de la logique de traitement : elle ne fait qu’orchestrer des scripts lancés comme processus fils, avec les paramètres transmis par argparse.',
        table: {
          head: ['Fichier', 'Rôle'],
          rows: [
            ['<code>app.py</code>', 'Interface graphique (CustomTkinter)'],
            ['<code>test2.py</code>', 'Actualisation d’un tableau de bord existant'],
            ['<code>test.py</code>', 'Création d’un tableau de bord à partir d’un modèle'],
            [
              '<code>tribes.json</code>',
              'Liste des tribus et des squads, modifiable depuis l’interface',
            ],
          ],
        },
      },
      {
        h: 'La mise à jour',
        list: [
          'Import des nouvelles données dans des feuilles temporaires « copy », pour ne jamais écraser les feuilles d’origine ni casser les liens',
          'Collage des valeurs seules dans MAPS, TI et RisqueScore, puis propagation des formules avec AutoFill',
          'Chaque feuille de squad est vidée puis remplie à nouveau à partir de MAPS, plutôt qu’une mise à jour différentielle bien plus complexe',
          'Mise en forme avec openpyxl, puis suppression des feuilles temporaires',
        ],
      },
      {
        h: 'La création en deux étapes',
        p: 'Dans l’environnement de l’entreprise, tout nouveau fichier doit recevoir une étiquette de confidentialité, appliquée à la main avant de pouvoir le modifier. Le script est donc découpé : une première phase crée le classeur et reproduit la mise en forme du modèle, l’utilisateur applique l’étiquette, puis une seconde phase remplit les données.',
      },
      {
        h: 'Données non incluses',
        note: 'Le programme traite des fichiers sensibles propres à l’entreprise : aucun fichier de données n’est fourni et il ne peut pas être exécuté tel quel. Le dépôt sert à présenter le travail réalisé (architecture, choix techniques, code).',
      },
      {
        h: 'Limites et difficultés',
        list: [
          'Import des dates : certaines colonnes s’affichent encore mal dans Excel (confusion entre datetime Python, numéro de série Excel et format d’affichage)',
          'Intégration MicroStrategy prévue en dernière étape, non réalisée dans le temps imparti',
          'Pas de tests unitaires automatisés pour l’instant',
          'Environnement Python sur un poste restreint (proxy interne) et comportements non documentés d’Excel via COM',
        ],
      },
    ],
    tech: [
      'Python',
      'pywin32 (win32com)',
      'openpyxl',
      'pandas',
      'CustomTkinter',
      'argparse',
      'PyInstaller',
      'Excel (COM)',
    ],
    run: [
      'Windows avec Excel installé : le programme pilote Excel par l’API COM',
      'pip install pywin32 openpyxl pandas customtkinter pyinstaller',
      'python app.py (nécessite les fichiers de données de l’entreprise, non fournis)',
    ],
    url: 'https://github.com/hebertartus-cpu/Automatisation_dashboard_squad',
    img: 'assets/img/projects/dashboard-squad.webp',
    d_en: 'The tool I built during my internship to generate and update Excel dashboards automatically.',
    g_en: ['Python', 'Excel', 'Automation'],
    kick_en: '2nd-year BUT internship · CATS · 20 April – 26 June 2026',
    ctx_en:
      'A Python application with a graphical interface, developed during my internship at Crédit Agricole Technologies & Services (CATS), in the Risk and Cybersecurity Department in Nantes. It automates the creation and the monthly update of the Excel dashboards used to follow the risks of squads and tribes.',
    feats_en: [
      'Updating an existing dashboard from three new source files, keeping formulas, links between sheets and pivot tables intact',
      'Creating a new dashboard for a tribe, from a template, with one automatically formatted sheet per squad',
      'A simple interface, usable without technical skills',
      'Management of tribes and squads from the interface, without touching the code (tribes.json file)',
      'Conditional formatting of the risk score, from A (most secure) to E',
      'Standalone Windows executable, no Python installation needed',
    ],
    secs_en: [
      {
        h: 'The problem',
        p: 'Every month, the Product Risk Management Competence Center team updated by hand an Excel workbook gathering CATS products and solutions. Three data sheets (MAPS, TI, RisqueScore) feed each squad’s sheet through formulas and pivot tables.',
        list: [
          'Time: a long task, to redo every month',
          'Data integrity: a handling mistake could break the links between sheets',
          'Dependency: only one person mastered the file',
          'Readability: thousands of rows, hard to analyse',
        ],
      },
      {
        h: 'Architecture',
        p: 'The interface is strictly separated from the processing logic: it only orchestrates scripts launched as child processes, with parameters passed through argparse.',
        table: {
          head: ['File', 'Role'],
          rows: [
            ['<code>app.py</code>', 'Graphical interface (CustomTkinter)'],
            ['<code>test2.py</code>', 'Update of an existing dashboard'],
            ['<code>test.py</code>', 'Creation of a dashboard from a template'],
            ['<code>tribes.json</code>', 'List of tribes and squads, editable from the interface'],
          ],
        },
      },
      {
        h: 'The update',
        list: [
          'New data is imported into temporary “copy” sheets, so the original sheets are never overwritten and links never broken',
          'Values only are pasted into MAPS, TI and RisqueScore, then formulas are propagated with AutoFill',
          'Each squad sheet is emptied then filled again from MAPS, rather than a far more complex differential update',
          'Formatting with openpyxl, then deletion of the temporary sheets',
        ],
      },
      {
        h: 'Creation in two steps',
        p: 'In the company’s environment, every new file must receive a confidentiality label, applied by hand before it can be modified. The script is therefore split: a first phase creates the workbook and reproduces the template’s formatting, the user applies the label, then a second phase fills in the data.',
      },
      {
        h: 'Data not included',
        note: 'The program processes sensitive company files: no data file is provided and it cannot be run as is. The repository is there to present the work done (architecture, technical choices, code).',
      },
      {
        h: 'Limits and difficulties',
        list: [
          'Date import: some columns still display badly in Excel (confusion between Python datetime, Excel serial number and display format)',
          'MicroStrategy integration planned as the last step, not completed in the time available',
          'No automated unit tests for now',
          'Python environment on a restricted workstation (internal proxy) and undocumented Excel behaviour through COM',
        ],
      },
    ],
    tech_en: [
      'Python',
      'pywin32 (win32com)',
      'openpyxl',
      'pandas',
      'CustomTkinter',
      'argparse',
      'PyInstaller',
      'Excel (COM)',
    ],
    run_en: [
      'Windows with Excel installed: the program drives Excel through the COM API',
      'pip install pywin32 openpyxl pandas customtkinter pyinstaller',
      'python app.py (needs the company’s data files, not provided)',
    ],
    s_en: 'Finished project',
    f: ['python', 'data'],
  },
  {
    t: 'App bipolarité',
    g: ['Équipe', 'Git', 'Base sécurisée'],
    d: 'Une application montée à plusieurs sous git, avec une base de données protégée.',
    k: 'wip',
    s: 'En cours de développement',
    url: '',
    urlNote: 'Pas de lien : projet en cours de développement',
    img: 'assets/img/projects/bipolarite.webp',
    t_en: 'Bipolarity app',
    d_en: 'An app built by a team under git, with a protected database.',
    g_en: ['Team', 'Git', 'Secure database'],
    urlNote_en: 'No link: project in development',
    s_en: 'In development',
    f: ['bdd'],
  },
];
[
  '#ffb703',
  '#ff5d8f',
  '#7df9c8',
  '#a08bff',
  '#ff8a3d',
  '#5ec8ff',
  '#9be15d',
  '#ff6b6b',
  '#4dd0e1',
  '#f4a6ff',
  '#ffd166',
].forEach((c, i) => {
  if (P[i]) {
    P[i].a = c;
    P[i].b = c;
  }
});
