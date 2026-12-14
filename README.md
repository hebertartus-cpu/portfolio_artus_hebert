# Portfolio d'Artus Hébert

Site statique (HTML / CSS / JavaScript, sans outil de build). Ouvre `index.html` ou sers le dossier avec n'importe quel hébergeur statique.

## Avant la mise en ligne
1. **Supabase** : suis `supabase/README.md` (formulaire de contact, anti-spam, compteur de visites) puis renseigne `SUPABASE` dans `js/data/config.js`.
2. **Mentions légales** : renseigne l'hébergeur (nom, adresse, site) dans `js/data/legal.js` (`LEGAL_INFO`). Sans ça, la page affiche « à compléter ».
3. **Aperçu de partage** : une fois le domaine choisi, lance `python3 tools/set-site-url.py https://ton-domaine.fr` (remplace `__SITE_URL__` dans `index.html`). Teste ensuite le lien sur LinkedIn / Discord (outils « Post Inspector » ou « Card Validator » pour vider leur cache).
4. **CV** : dépose `CV_Artus_Hebert.pdf` dans `assets/`.
5. **Page 404** : `404.html` est servie automatiquement par GitHub Pages, Netlify et Cloudflare Pages. Elle suppose que le site est à la racine du domaine (liens en `/`).

## Structure
- `css/` : styles (un fichier par thème de contenu ; `devices.css` = adaptations d'écran, `aube.css` = thème clair)
- `js/data/` : toutes les données modifiables (projets, compétences, filtres, passions, textes légaux, configuration)
- `js/` : logique (deck de cartes, filtres, fiches projet, mode anglais, formulaire, compteur de visites…)
- `assets/` : images des projets (`img/projects`), photos (`img/me`), icônes et image de partage
- `supabase/` : base de données (SQL), fonction d'envoi d'email facultative
