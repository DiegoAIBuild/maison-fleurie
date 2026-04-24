export const siteConfig = {
  // ============================================================
  // BUSINESS INFO — Change these for each client
  // ============================================================
  name: "Maison Fleurie",
  tagline: "L'art floral au coeur de Tours",
  description:
    "Artisan fleuriste au coeur de Tours. Bouquets sur mesure, compositions florales pour mariages et evenements, abonnements entreprises.",
  url: "https://maison-fleurie.vercel.app",
  locale: "fr-FR",

  contact: {
    phone: "02 47 XX XX XX",
    email: "contact@maison-fleurie.fr",
    address: "22 rue Colbert, 37000 Tours",
    city: "Tours",
    postalCode: "37000",
    country: "FR",
    googleMapsEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2717.5!2d0.6849!3d47.3941!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDfCsDIzJzM4LjgiTiAwwrA0MScwNS42IkU!5e0!3m2!1sfr!2sfr!4v1",
    googleMapsLink:
      "https://www.google.com/maps/search/22+rue+Colbert,+37000+Tours",
    parking: "Parking Vinci Nationale a 2 min a pied",
    transport: "Tram ligne A — arret Place Jean Jaures",
  },

  hours: {
    label: "Mar-Sam 9h-19h / Dim 9h-13h",
    closed: "Ferme le lundi",
    structured: "Tu-Sa 09:00-19:00, Su 09:00-13:00",
  },

  social: {
    instagram: "https://instagram.com/maison-fleurie-tours",
    facebook: "https://facebook.com/maison-fleurie-tours",
  },

  // ============================================================
  // DESIGN TOKENS — Swap palette per client
  // ============================================================
  theme: {
    primary: "#DB2777",
    primaryLight: "#F472B6",
    accent: "#A855F7",
    background: "#FDF2F8",
    backgroundAlt: "#FFFFFF",
    text: "#4A0D2B",
    textMuted: "#831843",
    border: "#FBCFE8",
  },

  // ============================================================
  // CONTENT SECTIONS
  // ============================================================
  hero: {
    image: "https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=1920&q=80",
    rating: 4.9,
    reviewCount: 185,
    cta: { label: "Commander un bouquet", href: "/contact" },
    ctaSecondary: { label: "Nos creations", href: "/creations" },
  },

  about: {
    title: "Le savoir-faire floral, transmis avec passion",
    paragraphs: [
      "Depuis 2018, Maison Fleurie apporte couleur et poesie dans les rues de Tours. Notre atelier, situe rue Colbert, est un lieu ou chaque bouquet est compose a la main avec des fleurs fraiches selectionnees chez les meilleurs producteurs locaux et europeens.",
      "Mariages, evenements d'entreprise ou simplement le plaisir d'offrir : nous creons des compositions uniques qui racontent une histoire. Chaque saison inspire nos creations, du romantisme des pivoines printanieres a la chaleur des dahlias d'automne.",
    ],
    signature: "Claire Dubois, artisan fleuriste",
    image: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=600&q=80",
  },

  creations: [
    {
      name: "Bouquets sur mesure",
      price: "A partir de 35\u20ac",
      description:
        "Compositions personnalisees selon vos envies, l'occasion et la saison. Fleurs fraiches du jour, assemblees avec soin dans notre atelier.",
      image: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=600&q=80",
    },
    {
      name: "Decoration evenementielle",
      price: "Sur devis",
      description:
        "Mariages, receptions, galas : nous concevons l'univers floral de vos evenements, de l'esquisse a l'installation le jour J.",
      image: "https://images.unsplash.com/photo-1519378058457-4c29a0a2efac?w=600&q=80",
    },
    {
      name: "Abonnement floral entreprises",
      price: "A partir de 89\u20ac/mois",
      description:
        "Des fleurs fraiches chaque semaine dans vos locaux. Accueil, salles de reunion, espaces de coworking : sublimez votre environnement de travail.",
      image: "https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=600&q=80",
    },
    {
      name: "Plantes d'interieur",
      price: "15 - 120\u20ac",
      description:
        "Une selection de plantes vertes, succulentes et fleuries pour vegetaliser votre interieur. Conseils d'entretien offerts.",
      image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=600&q=80",
    },
  ],

  testimonials: [
    {
      text: "Un bouquet sublime pour l'anniversaire de ma mere. Les fleurs etaient d'une fraicheur remarquable et la composition absolument magnifique. Je recommande les yeux fermes.",
      author: "Camille R.",
      role: "Cliente fidele",
      rating: 5,
    },
    {
      text: "Claire a decore notre mariage de A a Z. Une creativite sans limite, une ecoute parfaite et un resultat qui a epoustoufle tous nos invites. Merci infiniment.",
      author: "Julien & Manon",
      role: "Mariage juin 2025",
      rating: 5,
    },
    {
      text: "Depuis que nous avons souscrit l'abonnement pour nos bureaux, l'ambiance a change. Les equipes adorent, et nos clients le remarquent aussi. Des fleurs toujours fraiches.",
      author: "Thomas D.",
      role: "Directeur d'agence",
      rating: 5,
    },
  ],

  // ============================================================
  // SEO / SCHEMA.ORG
  // ============================================================
  seo: {
    title: "Maison Fleurie Tours | Fleuriste Artisanale — Bouquets sur mesure",
    description:
      "Fleuriste artisanale au coeur de Tours. Bouquets sur mesure, decoration de mariages et evenements, abonnements floraux pour entreprises. Appelez-nous : 02 47 XX XX XX.",
    keywords: [
      "fleuriste tours",
      "bouquet sur mesure tours",
      "fleuriste mariage tours",
      "decoration florale tours",
      "livraison fleurs tours",
    ],
    ogImage: "/og-image.jpg",
  },

  schema: {
    "@context": "https://schema.org" as const,
    "@type": "Florist" as const,
    name: "Maison Fleurie",
    image: "https://maison-fleurie.vercel.app/og-image.jpg",
    address: {
      "@type": "PostalAddress" as const,
      streetAddress: "22 rue Colbert",
      addressLocality: "Tours",
      postalCode: "37000",
      addressCountry: "FR",
    },
    telephone: "+332470000000",
    priceRange: "\u20ac\u20ac",
    openingHours: "Tu-Sa 09:00-19:00, Su 09:00-13:00",
    aggregateRating: {
      "@type": "AggregateRating" as const,
      ratingValue: "4.9",
      reviewCount: "185",
    },
  },
} as const;

export type SiteConfig = typeof siteConfig;
