# Mise en place du formulaire de contact

## 1. Stocker les messages (Supabase)
1. Crée un projet sur https://supabase.com (gratuit).
2. SQL Editor : colle et exécute `setup.sql`.
3. Project Settings > API : copie **Project URL** et la clé **anon / publishable**.
4. Colle-les dans `js/data/config.js` :
   `const SUPABASE={url:'https://xxxx.supabase.co',anonKey:'ta_cle',table:'messages'};`
5. Tes messages apparaissent dans Table Editor > `messages`.

La clé anon est publique par conception : la sécurité vient de la règle RLS de `setup.sql`
(le site peut écrire, jamais lire).

## 2. (Optionnel) Recevoir un email à chaque message
1. Crée un compte sur https://resend.com et une clé API.
2. Déploie la fonction : `supabase functions deploy notify-email`
3. Secrets : `supabase secrets set RESEND_API_KEY=... NOTIFY_TO=ton@email.fr`
4. Dashboard > Database > Webhooks : crée un webhook sur INSERT de `messages`
   qui appelle la fonction `notify-email`.

Avec l'adresse d'envoi de test `onboarding@resend.dev`, Resend n'envoie qu'à l'email de ton propre compte.

## 3. Protections anti-abus (déjà dans `setup.sql`)
- **Limite de débit côté base** : 3 messages par heure et 8 par jour et par adresse IP, 3 par jour et par email, 100 par heure au total, et refus des messages en double. Un robot qui appelle directement l'API est bloqué lui aussi (contrairement à une protection placée seulement dans la page).
- Dans la page : champ piège invisible, délai minimum avant envoi et pause de 30 s entre deux messages.
- Le public ne peut qu'écrire (`email` et `message`) : il ne peut ni lire, ni modifier, ni supprimer.
- Pour aller plus loin (attaque ciblée) : ajouter un captcha (Cloudflare Turnstile) vérifié par une Edge Function.

## 4. Compteur de visites
- `setup.sql` crée le compteur. Il n'apparaît en haut de la page qu'une fois l'URL et la clé Supabase renseignées dans `js/data/config.js`.
- Il compte **un visiteur par jour** (pas les rechargements). L'adresse IP est transformée en empreinte (hachée) et supprimée après 2 jours : aucun cookie, aucune donnée personnelle conservée en clair. Pense à le mentionner dans une page de mentions légales / confidentialité au moment de la mise en ligne.
- **Important :** relance `setup.sql` en entier si tu l'avais déjà exécuté (il met à jour la table `messages` et ajoute le compteur).

## 5. Durée de conservation (mentions légales)
La page « Mentions légales et confidentialité » annonce que les messages (email, texte, adresse IP) sont conservés **12 mois maximum**. Pour que ce soit vrai sans y penser, active la purge automatique :
1. Supabase > Database > Extensions : active `pg_cron`.
2. SQL Editor : exécute
```sql
select cron.schedule('purge-messages', '0 3 * * *',
  $$ delete from public.messages where created_at < now() - interval '12 months' $$);
```
Si tu préfères une autre durée, change-la ici **et** dans `js/data/legal.js` (`retention`).
