# Documentation technique — Prestance X

Ce document décrit en détail l'architecture, les conventions et les points d'extension du projet Prestance X.

---

## 1. Vue d'ensemble

Prestance X est un site vitrine single-page (SPA) construit en React + TypeScript + Vite, stylé avec Tailwind CSS. Il présente une marque de friperie premium masculine et convertit les visiteurs via WhatsApp.

**Parcours utilisateur :**

```
Visiteur → découvre la collection → voit un produit → contacte WhatsApp → devient client
```

---

## 2. Architecture

### 2.1 Pattern de contenu centralisé

Le principe fondateur : **le contenu est entièrement séparé du code**.

```
src/data/content.ts    ← Données (textes, images, liens, config)
src/components/*.tsx    ← Logique de présentation (aucun texte en dur)
```

Les composants importent les tableaux/objets depuis `content.ts` et les mappent en JSX. Modifier un texte, une image ou un lien ne nécessite jamais de toucher à un composant.

### 2.2 Flux de données

```
content.ts
   ↓ (import)
App.tsx
   ↓ (props ou import direct)
Components (Navbar, Hero, Collections, ...)
   ↓ (rendu)
DOM
```

Aucun état global (Redux, Context) n'est utilisé. L'état local est géré avec `useState` au niveau de chaque composant. Les données sont statiques et importées directement.

### 2.3 Arborescence des composants

```
App
├── Navbar
├── main
│   ├── Hero
│   ├── Collections
│   ├── About
│   ├── WhyChooseUs
│   ├── Gallery
│   ├── Testimonials
│   └── Contact
├── Footer
└── WhatsAppButton
```

---

## 3. Design system

### 3.1 Palette de couleurs

Définie dans `tailwind.config.js` → `theme.extend.colors`. Chaque couleur possède 9-10 nuances (50 → 950).

| Ramp       | Rôle principal                    | Nuance clé |
|------------|-----------------------------------|------------|
| `ink`      | Texte, fonds sombres, bordures    | 900/950    |
| `gold`     | Accents, boutons, liens actifs    | 400/500    |
| `cream`    | Fonds clairs, texte sur fond sombre | 50/100   |
| `leather`  | Accents secondaires (non utilisé actuellement) | 500 |

**Règle de contraste :** texte `cream-50` sur fond `ink-950`, texte `ink-900` sur fond `cream-50/100`.

### 3.2 Typographie

| Police               | Usage         | Poids utilisés | Source         |
|----------------------|---------------|-----------------|----------------|
| Cormorant Garamond   | Titres (`font-display`) | 400, 500, 600, 700 | Google Fonts |
| Inter                | Corps (`font-sans`)    | 300, 400, 500, 600, 700 | Google Fonts |

Chargée via `<link>` dans `index.html` avec `preconnect` pour optimiser le chargement.

### 3.3 Classes utilitaires personnalisées

Définies dans `src/index.css` sous `@layer components` et `@layer utilities` :

| Classe            | Description                                      |
|-------------------|--------------------------------------------------|
| `container-lux`   | Conteneur centré, max-width 7xl, padding responsive |
| `btn-primary`     | Bouton doré plein, hover avec ombre              |
| `btn-ghost`       | Bouton contour, hover doré                       |
| `btn-whatsapp`    | Bouton vert WhatsApp                             |
| `eyebrow`         | Libellé doré au-dessus des titres (uppercase, tracking) |
| `section-title`   | Titre de section (display, 4xl→6xl)              |
| `card-lux`        | Carte avec bordure, hover shadow                 |
| `reveal`          | État initial caché pour animation au scroll      |
| `is-visible`      | État révélé (opacity 1, translateY 0)            |
| `text-gradient-gold` | Dégradé doré sur texte                        |
| `bg-grain`        | Texture de grain subtile                         |
| `shadow-lux`      | Ombre premium                                    |
| `gold-line`       | Ligne dégradé doré horizontal                    |

### 3.4 Animations

Définies dans `tailwind.config.js` → `theme.extend.keyframes` et `animation` :

| Animation     | Durée | Usage                            |
|---------------|-------|----------------------------------|
| `fade-up`     | 0.8s  | Hero (entrée par le bas)         |
| `fade-in`     | 1s    | Hero (fondu simple)              |
| `scale-in`    | 0.7s  | Échelle à l'entrée                |
| `float`       | 6s    | Éléments flottants (loop)         |
| `shimmer`     | 3s    | Effet de brillance (loop)         |

Les animations au scroll utilisent le hook `useReveal` (IntersectionObserver) avec la classe CSS `reveal` / `is-visible`.

### 3.5 Système d'espacement

Basé sur le système 8px de Tailwind (les valeurs `4`, `8`, `12`, `16`, `20`, `24`, `32`, etc. correspondent à des multiples de 4px/8px).

---

## 4. Composants en détail

### 4.1 Navbar (`Navbar.tsx`)

- **Fixe** en haut de page, `z-50`
- Transparent au repos, devient `bg-ink-950/90 backdrop-blur-xl` après 24px de scroll
- Liens desktop avec underline animé (`after:w-0 → after:w-full`)
- Menu mobile en drawer (`max-h` animé, `overflow-hidden`)
- Verrouille le scroll du body quand le menu est ouvert (`document.body.style.overflow`)
- CTA "Commander" avec lien WhatsApp pré-rempli

### 4.2 Hero (`Hero.tsx`)

- Plein écran (`min-h-screen`) avec image de fond Pexels + overlays gradient
- Titre H1 avec dégradé doré sur "Prestance X"
- Deux CTA : "Découvrir la collection" (scroll) + "Commander sur WhatsApp"
- Bande de statistiques (3 colonnes)
- Indicateur de scroll animé en bas
- Animations en cascade avec délais (`[animation-delay:...]`)

### 4.3 Collections (`Collections.tsx`)

- Grille responsive : 1 col mobile → 2 cols tablette → 4 cols desktop
- Chaque carte : image `aspect-[4/5]` avec hover zoom (`group-hover:scale-110`)
- Badge de catégorie en overlay
- Lien "Découvrir" → WhatsApp avec message contextuel par catégorie
- Animation au scroll avec délais en cascade (`transitionDelay`)

### 4.4 About (`About.tsx`)

- Layout 2 colonnes (image + texte)
- Badge flottant "100% Pièces vérifiées"
- Cadre décoratif en arrière-plan (`border-gold-500/20`)
- 4 piliers en grille avec icônes `Check`
- Signature de marque en bas

### 4.5 WhyChooseUs (`WhyChooseUs.tsx`)

- 4 cartes avec icônes Lucide (`Gem`, `Briefcase`, `Wallet`, `Recycle`)
- Numéro en filigrane (watermark) `01-04`
- Barre d'accent doré animée en bas au hover (`w-0 → w-full`)
- Effet de levée au hover (`-translate-y-1.5`)

### 4.6 Gallery (`Gallery.tsx`)

- Grille mosaïque (masonry-like) avec `grid-cols` et `col-span/row-span` variables
- 6 images avec overlay gradient + caption au hover
- Lien "Voir plus sur WhatsApp"

### 4.7 Testimonials (`Testimonials.tsx`)

- 3 avis clients sur fond sombre (`bg-ink-950`)
- Étoiles dorées (5 par avis)
- Avatar avec initiale du nom
- Fond avec texture `bg-grain`

### 4.8 Contact (`Contact.tsx`)

- Layout 2 colonnes : infos + formulaire
- **Formulaire** : Nom, Téléphone, Message
- À la soumission, construit un message WhatsApp pré-rempli et ouvre `wa.me`
- Bouton "Commander maintenant" (vert WhatsApp)
- Liens sociaux : Instagram, Facebook, WhatsApp
- Feedback visuel : bouton affiche "Message envoyé" pendant 4s

### 4.9 Footer (`Footer.tsx`)

- 4 colonnes : marque + description, navigation, contact
- Liens sociaux en icônes
- Barre inférieure : copyright + "Retour en haut"

### 4.10 WhatsAppButton (`WhatsAppButton.tsx`)

- Bouton flottant fixe en bas à droite (`fixed bottom-5 right-5`)
- Apparaît après 400px de scroll
- Effet `ping` pulsé
- Bulle d'aide ("Besoin d'aide ?") après 1.5s, fermable
- Lien WhatsApp pré-rempli

---

## 5. Hook personnalisé : useReveal

**Fichier :** `src/hooks/useReveal.ts`

```ts
const { ref, visible } = useReveal<HTMLDivElement>();
```

- `ref` — à attacher à l'élément conteneur
- `visible` — `true` quand l'élément entre dans le viewport (threshold 12%, rootMargin -60px)

**Utilisation dans un composant :**

```tsx
const { ref, visible } = useReveal<HTMLDivElement>();

return (
  <div ref={ref}>
    <div className={`reveal ${visible ? 'is-visible' : ''}`}>
      Contenu animé
    </div>
  </div>
);
```

Pour des animations en cascade, ajouter `style={{ transitionDelay: '${i * 120}ms' }}`.

---

## 6. Données centralisées

**Fichier :** `src/data/content.ts`

| Export          | Type     | Description                                  |
|-----------------|----------|----------------------------------------------|
| `BRAND`         | Object   | Nom, tagline, ville, numéro WhatsApp, réseaux |
| `whatsappLink`  | Function | Génère une URL `wa.me` avec message encodé   |
| `NAV_LINKS`     | Array    | Liens de navigation (label + href)           |
| `CATEGORIES`    | Array    | 4 catégories de produits (titre, description, image, tag) |
| `ADVANTAGES`     | Array    | 4 avantages (titre, description, icône)       |
| `GALLERY`        | Array    | 6 images de galerie (src, alt, span)          |
| `TESTIMONIALS`   | Array    | 3 avis clients (nom, rôle, citation)         |

### Fonction `whatsappLink`

```ts
whatsappLink('Bonjour Prestance X, je souhaite commander.')
// → https://wa.me/22890000000?text=Bonjour%20Prestance%20X...
```

Utilisée partout dans le site pour générer des liens WhatsApp avec messages contextuels.

---

## 7. SEO

### Métadonnées dans `index.html`

| Balise             | Contenu                                                    |
|--------------------|------------------------------------------------------------|
| `<title>`          | Prestance X \| Mode masculine élégante à Lomé              |
| `meta description` | Découvrez Prestance X, votre boutique de vêtements classiques... |
| `meta keywords`    | mode masculine, friperie, seconde main, chemises, Lomé...  |
| `og:title`         | Prestance X \| Mode masculine élégante à Lomé              |
| `og:description`   | Des vêtements classiques sélectionnés avec soin...         |
| `og:locale`        | fr_FR                                                      |
| `twitter:card`     | summary_large_image                                        |
| `theme-color`      | #1a1714                                                    |

### Bonnes pratiques appliquées

- `lang="fr"` sur `<html>`
- Attributs `alt` sur toutes les images
- `aria-label` sur les boutons/icônes sans texte visible
- `loading="lazy"` sur les images hors viewport
- `loading="eager"` sur l'image Hero
- Structure sémantique (`<header>`, `<main>`, `<section>`, `<footer>`, `<article>`, `<figure>`)

---

## 8. Responsive design

| Breakpoint | Largeur | Comportement                            |
|------------|---------|-----------------------------------------|
| Mobile     | < 640px | 1 colonne, menu drawer, padding 5       |
| `sm`       | ≥ 640px | Grilles 2 colonnes, boutons en ligne     |
| `lg`       | ≥ 1024px | Navigation desktop, grilles 3-4 colonnes |
| `xl`       | ≥ 1280px | Conteneur max-w-7xl                      |

**Mobile-first :** tous les styles de base sont pour mobile, les préfixes `sm:`, `lg:` augmentent la complexité sur écrans plus larges.

---

## 9. Points d'extension

### 9.1 Ajouter une catégorie de produit

Dans `src/data/content.ts`, ajouter un objet au tableau `CATEGORIES` :

```ts
{
  title: 'Montres & Bijoux',
  description: 'Les accessoires qui affirment votre personnalité.',
  image: 'https://images.pexels.com/photos/...',
  tag: 'Accessoires',
}
```

La grille s'adapte automatiquement.

### 9.2 Ajouter un avis client

Dans `TESTIMONIALS` :

```ts
{
  name: 'Yaovi M.',
  role: 'Avocat',
  quote: 'Service impeccable et pièces de grande qualité.',
}
```

### 9.3 Ajouter une image à la galerie

Dans `GALLERY` :

```ts
{ src: 'https://...', alt: 'Description', span: 'lg:col-span-2' }
```

`span` contrôle la taille : `''` pour 1x1, `'lg:col-span-2'` pour large, `'lg:row-span-2'` pour grand.

### 9.4 Ajouter une nouvelle section

1. Créer `src/components/NouvelleSection.tsx`
2. Importer et utiliser `useReveal` pour l'animation
3. Ajouter dans `App.tsx` :
   ```tsx
   import NouvelleSection from './components/NouvelleSection';
   // dans <main>
   <NouvelleSection />
   ```
4. Ajouter le lien dans `NAV_LINKS` (`content.ts`) :
   ```ts
   { label: 'Nouvelle', href: '#nouvelle' }
   ```

### 9.5 Changer la palette de couleurs

Dans `tailwind.config.js`, modifier les valeurs hexadécimales des ramps `ink`, `gold`, `cream`, `leather`. Tous les composants se mettent à jour automatiquement.

### 9.6 Remplacer les images par de vraies photos

Dans `content.ts`, remplacez les URLs Pexels par vos propres images (hébergées sur un CDN, Pexels, Unsplash, ou localement dans `public/`). Pour des images locales :

```ts
image: '/images/chemise.jpg'  // fichier dans public/images/
```

---

## 10. Scripts npm

| Script             | Commande          | Description                          |
|--------------------|-------------------|--------------------------------------|
| `dev`              | `npm run dev`     | Serveur de développement (HMR)       |
| `build`            | `npm run build`   | Build de production → `dist/`         |
| `preview`          | `npm run preview` | Prévisualiser le build localement     |
| `typecheck`        | `npm run typecheck` | Vérification TypeScript             |
| `lint`             | `npm run lint`    | Linter ESLint                        |

---

## 11. Déploiement

Le build génère un dossier `dist/` avec des fichiers statiques (HTML, CSS, JS). Déployable sur :

| Plateforme  | Méthode                                         |
|-------------|-------------------------------------------------|
| Vercel      | `vercel` (CLI) ou connecter le repo Git         |
| Netlify     | Glisser-déposer `dist/` ou connecter le repo    |
| GitHub Pages| Pousser le contenu de `dist/` sur la branche gh-pages |
| Hébergeur   | Servir le dossier `dist/` via nginx/Apache      |

Le site est entièrement statique — aucun backend requis.

---

## 12. Conventions de code

- **Nomage des composants** : PascalCase (`Navbar.tsx`, `Hero.tsx`)
- **Nomage des fichiers** : kebab-case pour les utilitaires, PascalCase pour les composants
- **Imports** : imports nommés, pas de default export sauf pour les composants
- **Classes Tailwind** : ordonnées大致 par catégorie (layout → couleur → typographie → espacement → animation)
- **Accessibilité** : `aria-label` sur les éléments interactifs sans texte, `alt` sur les images
- **Performance** : `loading="lazy"` sur les images hors viewport, `preconnect` sur les polices Google
