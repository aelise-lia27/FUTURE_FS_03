import chemise from '../assets/images/chemise.webp';
import pantalon from '../assets/images/pantalon.webp';
import completVeste from '../assets/images/completVeste.webp';
import cardigan from '../assets/images/completVeste.webp';
import chaussure from '../assets/images/chaussure.webp';
import tie from '../assets/images/hero-img.webp';

export const BRAND = {
  name: 'Prestance X',
  tagline: 'Mode masculine élégante',
  city: 'Lomé, Togo',
  whatsappNumber: '+22890793329',
  instagram: 'https://instagram.com',
  facebook: 'https://facebook.com',
};

export const whatsappLink = (message: string) =>
  `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const NAV_LINKS = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Collections', href: '#collections' },
  { label: 'À propos', href: '#apropos' },
  { label: 'Galerie', href: '#galerie' },
  { label: 'Avis', href: '#avis' },
  { label: 'Contact', href: '#contact' },
];

export const CATEGORIES = [
  {
    title: 'Chemises classiques',
    description: "Des chemises élégantes adaptées aux rendez-vous professionnels et aux occasions spéciales.",
    image: chemise,
    tag: 'Chemises',
  },
  {
    title: 'Pantalons & Jeans',
    description: 'Des pièces soigneusement choisies pour un style moderne et confortable.',
    image: pantalon,
    tag: 'Pantalons',
  },
  {
    title: 'Cardigans & Vestes',
    description: 'Une touche d\'élégance pour compléter votre tenue.',
    image: cardigan,
    tag: 'Vestes',
  },
  {
    title: 'Chaussures & Accessoires',
    description: 'Les détails qui font la différence.',
    image: chaussure,
    tag: 'Accessoires',
  },
];

export const ADVANTAGES = [
  {
    title: 'Qualité sélectionnée',
    description: 'Chaque article est choisi avec attention.',
    icon: 'Gem',
  },
  {
    title: 'Style professionnel',
    description: 'Des vêtements adaptés au travail, aux événements et aux sorties.',
    icon: 'Briefcase',
  },
  {
    title: 'Prix accessibles',
    description: "L'élégance sans dépasser son budget.",
    icon: 'Wallet',
  },
  {
    title: 'Mode responsable',
    description: 'Donner une seconde vie aux vêtements.',
    icon: 'Recycle',
  },
];

export const GALLERY = [
  { src: chemise, alt: 'Chemise blanche élégante', span: 'lg:col-span-2 lg:row-span-2' },
  { src: pantalon, alt: 'Pantalon de costume', span: '' },
  { src: cardigan, alt: 'Chaussures en cuir', span: '' },
  { src: completVeste, alt: 'Look complet élégant', span: '' },
  { src: tie, alt: 'Veste et cardigan', span: '' },
];

export const TESTIMONIALS = [
  {
    name: 'Kossi A.',
    role: 'Commercial',
    quote: "J'ai trouvé une chemise parfaite pour mes rendez-vous professionnels. La qualité est remarquable et le prix imbattable.",
  },
  {
    name: 'Mawuli K.',
    role: 'Étudiant en master',
    quote: "Prestance X m'a permis de m'habiller élégamment pour mes soutenances sans ruiner mon budget étudiant.",
  },
  {
    name: 'Komlan D.',
    role: 'Entrepreneur',
    quote: "Des pièces vraiment bien sélectionnées. Chaque article que j'ai commandé était impeccable. Service client au top sur WhatsApp.",
  },
];
