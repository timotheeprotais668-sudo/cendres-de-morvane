# Activer les paiements réels (Stripe)

Le jeu ne crédite jamais un achat tout seul : Stripe prévient Supabase (webhook signé), Supabase enregistre l'achat, puis le jeu le récupère une seule fois.

1. Compte Stripe : https://dashboard.stripe.com/register (pays Suisse, IBAN, pièce d'identité). Activer TWINT dans Paramètres > Moyens de paiement.
2. Base : coller `supabase/paiements.sql` dans Supabase > SQL Editor, puis Run.
3. Fonctions (depuis le dossier du repo, avec la CLI Supabase) :
   ```
   supabase login
   supabase link --project-ref fhntvgyavcegatblmddi
   supabase functions deploy checkout
   supabase functions deploy stripe-webhook --no-verify-jwt
   ```
4. Webhook : Stripe > Développeurs > Webhooks > Ajouter un endpoint
   URL `https://fhntvgyavcegatblmddi.supabase.co/functions/v1/stripe-webhook`
   Événements `checkout.session.completed` et `checkout.session.async_payment_succeeded`.
5. Secrets (clé secrète `sk_live_...` et secret du webhook `whsec_...`, à ne jamais mettre dans le code) :
   ```
   supabase secrets set STRIPE_SECRET_KEY=sk_live_... STRIPE_WEBHOOK_SECRET=whsec_... SITE_URL=https://ton-domaine
   ```

Tant que l'étape 5 n'est pas faite, le bouton « Payer » affiche « Le paiement en ligne arrive très bientôt » et rien n'est débité.
Les prix sont définis deux fois : `SHOP` dans index.html (affichage) et `supabase/functions/_shared/catalog.ts` (prix réellement facturé). Modifier les deux ensemble.
