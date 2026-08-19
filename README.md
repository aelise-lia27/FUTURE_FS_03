# FUTURE_FS_03

# Prestance X — Site vitrine premium

Site web vitrine pour **Prestance X**, marque de mode masculine spécialisée dans la vente de vêtements classiques de seconde main (friperie premium) à Lomé, Togo.

## Aperçu

Prestance X propose une sélection de vêtements élégants et accessibles : chemises classiques, pantalons, jeans, cardigans, vestes, chaussures et accessoires. Le site présente les collections, facilite la prise de contact via WhatsApp et transforme les visiteurs en clients.

## Technologies

- **React 18** — framework UI
- **TypeScript** — typage statique
- **Vite 5** — bundler et serveur de développement
- **Tailwind CSS 3** — design system utilitaire
- **Lucide React** — icônes
- **Google Fonts** — Cormorant Garamond (titres) + Inter (corps)

## Démarrage rapide

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer le serveur de développement
npm run dev
# → http://localhost:5173

# 3. Construire pour la production
npm run build

# 4. Prévisualiser le build de production
npm run preview

# 5. Vérifier le typage TypeScript
npm run typecheck

# 6. Linter le code
npm run lint
```

## Structure du projet

```
project/
├── index.html                  Page HTML racine (SEO, polices, métadonnées)
├── package.json                Dépendances et scripts npm
├── tailwind.config.js          Design system (couleurs, polices, animations)
├── postcss.config.js           Configuration PostCSS/Tailwind
├── vite.config.ts              Configuration Vite
├── tsconfig.app.json           Configuration TypeScript
├── public/
│   └── favicon.svg             Icône du site
└── src/
    ├── main.tsx                Point d'entrée React
    ├── App.tsx                 Assemblage des composants
    ├── index.css               Styles globaux + classes utilitaires
    ├── data/
    │   └── content.ts          Contenu centralisé (textes, liens, images)
    ├── hooks/
    │   └── useReveal.ts        Hook d'animation au scroll
    └── components/
        ├── Navbar.tsx          Navigation fixe + menu mobile
        ├── Hero.tsx            Section d'accueil plein écran
        ├── Collections.tsx     Grille des 4 catégories produits
        ├── About.tsx           Section "À propos"
        ├── WhyChooseUs.tsx     4 avantages avec icônes
        ├── Gallery.tsx         Galerie d'images en mosaïque
        ├── Testimonials.tsx    Avis clients
        ├── Contact.tsx         Formulaire + WhatsApp CTA
        ├── Footer.tsx           Pied de page
        └── WhatsAppButton.tsx  Bouton flottant WhatsApp
```

## Configuration

### Numéro WhatsApp et réseaux sociaux

Modifiez `src/data/content.ts` :

```ts
export const BRAND = {
  name: 'Prestance X',
  tagline: 'Mode masculine élégante',
  city: 'Lomé, Togo',
  whatsappNumber: '22890000000',  // ← Votre numéro (format international sans +)
  instagram: 'https://instagram.com/votre_compte',
  facebook: 'https://facebook.com/votre_page',
};
```

### Contenu textuel

Tous les textes (catégories, descriptions, témoignages, galerie) sont dans `src/data/content.ts`. Aucun besoin de modifier les composants pour changer un texte.

### Couleurs et design

La palette est définie dans `tailwind.config.js` sous `theme.extend.colors` :

| Token       | Rôle              | Couleur principale |
|-------------|-------------------|--------------------|
| `ink`       | Noir profond      | `#1a1714`          |
| `gold`      | Doré subtil       | `#c08b3a`          |
| `cream`     | Blanc cassé       | `#f8f5ef`          |
| `leather`   | Marron cuir       | `#8a5a3a`          |

### SEO

Les métadonnées (title, description, Open Graph, Twitter Card) se trouvent dans `index.html`.

## Architecture

### Pattern de contenu centralisé

Le projet suit un pattern où **tout le contenu est séparé du code** dans `src/data/content.ts`. Les composants importent les données et ne contiennent aucun texte en dur. Cela permet de modifier le site sans toucher à la logique des composants.

### Animations au scroll

Le hook `useReveal` (`src/hooks/useReveal.ts`) utilise l'API `IntersectionObserver` pour révéler les éléments avec une animation de fondu/traduction lorsqu'ils entrent dans le viewport. Les composants ajoutent la classe `reveal` et reçoivent l'état `is-visible`.

### Bouton WhatsApp flottant

Le composant `WhatsAppButton` apparaît après défilement (400px) et affiche une bulle d'aide après 1,5s. Tous les liens WhatsApp pré-remplissent un message contextuel.

## Déploiement

Le build de production génère un dossier `dist/` statique qui peut être déployé sur :

- **Vercel** — `npm i -g vercel && vercel`
- **Netlify** — glisser-déposer le dossier `dist/`
- **GitHub Pages** — pousser le contenu de `dist/`
- **Tout hébergeur statique** — servir le dossier `dist/`

## Licence

Projet privé — Prestance X © 2024. Tous droits réservés.
