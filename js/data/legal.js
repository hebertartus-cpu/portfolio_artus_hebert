// Données : mentions légales et politique de confidentialité
// À RELIRE et compléter avant la mise en ligne. Ce texte est un modèle de bonne foi, pas un avis juridique.
const LEGAL_INFO = {
  host: { name: 'GitHub, Inc.', address: '88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA', url: 'https://pages.github.com' }, // ← OBLIGATOIRE : nom, adresse et site de ton hébergeur (ex. celui de GitHub Pages, Netlify, OVH…)
  dbRegion: 'eu-central-1', // ex. « Union européenne (Francfort) » : région choisie dans ton projet Supabase
  retention: '12 mois',
  retention_en: '12 months',
  updated: '13 décembre 2026',
  updated_en: 'December 13, 2026',
};
const LEGAL_TXT = {
  fr: {
    kick: 'Informations légales',
    title: 'Mentions légales et confidentialité',
    lead: 'Ce site est un portfolio personnel, sans but commercial. Voici qui l’édite, où il est hébergé, et ce qu’il fait (ou ne fait pas) de tes données.',
    part1: 'Mentions légales',
    part2: 'Politique de confidentialité',
    editor: [
      'Éditeur du site',
      'Artus Hébert, étudiant en BUT Informatique à l’IUT de Nantes (Nantes Université). Directeur de la publication : Artus Hébert. Contact : via le formulaire de la page Contact.',
    ],
    hostH: 'Hébergement',
    hostMissing:
      'À compléter avant la mise en ligne : nom, adresse et site de l’hébergeur (fichier js/data/legal.js).',
    ip: [
      'Propriété intellectuelle',
      'Les textes, le code, la conception et les photographies de ce site sont la propriété d’Artus Hébert, sauf mention contraire. Les projets réalisés en équipe restent la propriété de leurs auteurs. Les noms, logos et marques cités (technologies, entreprises, établissements) appartiennent à leurs propriétaires respectifs. Certaines illustrations sont des captures d’écran ou des schémas issus de documents tiers : ils restent la propriété de leurs auteurs.',
    ],
    resp: [
      'Responsabilité et liens',
      'Les informations de ce site sont données à titre indicatif et peuvent évoluer. Les liens vers des sites externes (GitHub, LinkedIn…) ne sont pas sous le contrôle de l’éditeur, qui n’est pas responsable de leur contenu.',
    ],
    ctrl: [
      'Responsable du traitement',
      'Artus Hébert (voir « Éditeur du site »). Pour toute question sur tes données : formulaire de la page Contact.',
    ],
    dataH: 'Quelles données, pourquoi, combien de temps',
    head: ['Traitement', 'Données', 'Pourquoi', 'Durée'],
    rows: r => [
      [
        'Formulaire de contact',
        'Ton email, ton message et ton adresse IP',
        'Te répondre ; limiter le spam et les abus (nombre d’envois par adresse)',
        'Jusqu’à ' + r + ' après ton message',
      ],
      [
        'Compteur de visites',
        'Empreinte irréversible (hachage) de ton adresse IP combinée à la date. L’adresse IP elle-même n’est pas conservée',
        'Compter les visiteurs par jour',
        'Empreintes supprimées au bout de 2 jours ; seul le total est conservé',
      ],
      [
        'Préférences du site',
        'Langue, décor choisi, dates de dernière visite et de dernier envoi',
        'Confort d’utilisation ; éviter les envois en double',
        'Sur ton appareil uniquement, jusqu’à ce que tu les effaces',
      ],
    ],
    base: [
      'Base légale',
      'Formulaire : ton consentement (tu envoies le message volontairement) et l’intérêt légitime de protéger le site contre les abus. Compteur : intérêt légitime (connaître la fréquentation sans identifier les visiteurs).',
    ],
    cookies: [
      'Cookies et traceurs',
      'Ce site n’utilise ni cookie, ni outil de mesure d’audience, ni publicité, ni réseau social intégré. Il enregistre seulement quelques préférences dans le stockage local de ton navigateur (dernière ligne du tableau) : elles ne quittent pas ton appareil et servent uniquement au fonctionnement et au confort du site. Tu peux les effacer à tout moment en vidant les données du site dans ton navigateur.',
    ],
    whoH: 'Qui reçoit tes données',
    who: db => [
      'Supabase : base de données du formulaire et du compteur' +
        (db ? ' (serveurs : ' + db + ')' : ''),
      'L’hébergeur du site (voir ci-dessus), qui voit les adresses IP de connexion comme tout hébergeur',
      'Google Fonts : les polices d’écriture sont chargées depuis les serveurs de Google, qui reçoit ton adresse IP au chargement de la page',
    ],
    whoNote: 'Tes données ne sont ni vendues, ni cédées, ni utilisées pour du démarchage.',
    rights: [
      'Tes droits',
      'Tu peux demander l’accès, la rectification ou la suppression de tes données, t’opposer à leur traitement, demander leur limitation ou leur portabilité, et retirer ton consentement. Écris-moi via le formulaire de contact en indiquant l’email utilisé : je te réponds sous un mois. Si tu estimes que tes droits ne sont pas respectés, tu peux saisir la CNIL (<a href="https://www.cnil.fr" target="_blank" rel="noopener">cnil.fr</a>).',
    ],
    sec: [
      'Sécurité',
      'Connexion chiffrée (HTTPS), formulaire en écriture seule (personne ne peut lire les messages depuis le site), limites du nombre d’envois et collecte réduite au strict nécessaire.',
    ],
    upd: 'Dernière mise à jour :',
  },
  en: {
    kick: 'Legal information',
    title: 'Legal notice & privacy',
    lead: 'This website is a personal portfolio with no commercial purpose. Here is who publishes it, where it is hosted, and what it does (or does not do) with your data.',
    part1: 'Legal notice',
    part2: 'Privacy policy',
    editor: [
      'Publisher',
      'Artus Hébert, BUT Computer Science student at the IUT de Nantes (Nantes Université). Publication director: Artus Hébert. Contact: through the form on the Contact page.',
    ],
    hostH: 'Hosting',
    hostMissing:
      'To be completed before going live: name, address and website of the host (file js/data/legal.js).',
    ip: [
      'Intellectual property',
      'The texts, code, design and photographs of this website belong to Artus Hébert, unless stated otherwise. Projects made as a team remain the property of their authors. The names, logos and trademarks mentioned (technologies, companies, institutions) belong to their respective owners. Some illustrations are screenshots or diagrams taken from third-party documents: they remain the property of their authors.',
    ],
    resp: [
      'Liability and links',
      'The information on this website is given for information only and may change. Links to external sites (GitHub, LinkedIn…) are not under the publisher’s control, who is not responsible for their content.',
    ],
    ctrl: [
      'Data controller',
      'Artus Hébert (see “Publisher”). For any question about your data: form on the Contact page.',
    ],
    dataH: 'Which data, why, for how long',
    head: ['Processing', 'Data', 'Why', 'Duration'],
    rows: r => [
      [
        'Contact form',
        'Your email, your message and your IP address',
        'To reply to you; to limit spam and abuse (number of submissions per address)',
        'Up to ' + r + ' after your message',
      ],
      [
        'Visit counter',
        'An irreversible fingerprint (hash) of your IP address combined with the date. The IP address itself is not kept',
        'To count visitors per day',
        'Fingerprints are deleted after 2 days; only the total is kept',
      ],
      [
        'Site preferences',
        'Language, chosen background, dates of last visit and last submission',
        'Comfort of use; avoiding duplicate submissions',
        'On your device only, until you clear them',
      ],
    ],
    base: [
      'Legal basis',
      'Form: your consent (you send the message voluntarily) and the legitimate interest of protecting the site against abuse. Counter: legitimate interest (knowing the traffic without identifying visitors).',
    ],
    cookies: [
      'Cookies and trackers',
      'This website uses no cookies, no audience measurement tool, no advertising and no embedded social network. It only stores a few preferences in your browser’s local storage (last row of the table): they never leave your device and are used only for the operation and comfort of the site. You can erase them at any time by clearing the site’s data in your browser.',
    ],
    whoH: 'Who receives your data',
    who: db => [
      'Supabase: database of the form and the counter' + (db ? ' (servers: ' + db + ')' : ''),
      'The website host (see above), which sees connection IP addresses like any host',
      'Google Fonts: the fonts are loaded from Google’s servers, which receive your IP address when the page loads',
    ],
    whoNote: 'Your data is never sold, passed on or used for marketing.',
    rights: [
      'Your rights',
      'You can ask for access to, correction or deletion of your data, object to its processing, ask for its restriction or portability, and withdraw your consent. Write to me through the contact form stating the email used: I will reply within one month. If you believe your rights are not respected, you can lodge a complaint with the CNIL (<a href="https://www.cnil.fr" target="_blank" rel="noopener">cnil.fr</a>), the French data protection authority.',
    ],
    sec: [
      'Security',
      'Encrypted connection (HTTPS), write-only form (nobody can read the messages from the site), limits on the number of submissions and data collection reduced to the strict minimum.',
    ],
    upd: 'Last updated:',
  },
};
