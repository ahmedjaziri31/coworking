# Space 3 Coworking — Site vitrine + réservation (démo)

Site vitrine bilingue **FR / AR** (RTL complet) pour le coworking space **Space 3** à Djerba,
avec module de réservation envoyant la demande sur **WhatsApp** ou par **e-mail**.
Construit avec **Next.js 15 (App Router) + TypeScript + Tailwind CSS**.

## Démarrage

```bash
npm install
npm run dev      # http://localhost:3000  (redirige vers /fr)
npm run build    # build de production
```

## Architecture

```
src/
├── app/[locale]/            # Routes localisées (fr | ar)
│   ├── page.tsx             # One-page : hero, à propos, espaces, galerie, tarifs, contact
│   └── reservation/         # Formulaire de réservation → WhatsApp / e-mail
├── components/              # Header, Footer, Logo, BookingForm
├── config/site.ts           # ⚠️ Coordonnées client (téléphone, WhatsApp, e-mail, réseaux)
├── lib/i18n.ts              # Locales, direction RTL
├── messages/                # Dictionnaires fr.ts / ar.ts (textes, espaces, tarifs)
└── middleware.ts            # Redirection / → /fr
```

## Identité visuelle

Palette reprise du logo Space 3 : bleu roi `#2B3990` (`brand`), noir `#161616` (`carbon`),
accent vert `#3E9B4F` (`leaf`) inspiré du patio. À ajuster dans `tailwind.config.ts`.

## Personnalisation rapide

1. **Coordonnées & WhatsApp** : `src/config/site.ts` — le numéro WhatsApp reçoit les réservations.
2. **Photos** : remplacer les SVG de `public/gallery/` par les vraies photos du client
   (mêmes noms de fichiers : `open-space`, `meeting-room`, `patio`, `terrace`, `desks`, `lounge`).
3. **Logo** : déposer le vrai logo dans `public/` et l'utiliser dans `src/components/Logo.tsx`.
4. **Tarifs & textes** : `src/messages/fr.ts` et `ar.ts`.

## Évolutions prévues

- Réservation avec calendrier de disponibilités (API route + base de données)
- Paiement en ligne (Konnect / Flouci) pour les pass
- Espace membre et gestion des abonnements
