import type { ContactMessage, Newsletter, Product, SiteContent } from "./types";

export const seedSiteContent: SiteContent = {
  hero: {
    title: "Move Beyond Limits",
    subtitle: "Premium performance wear built for everyday athletes.",
    buttonText: "Shop Collection",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1800&q=85",
  },
  brandStory: {
    title: "Built for Movement.",
    body: "FORMA is designed for athletes who live between training, travel, and the city. Clean silhouettes, technical comfort, and a quiet confidence that moves with you.",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1400&q=85",
  },
  collections: [
    {
      title: "Running",
      description: "Light layers for long miles.",
      image:
        "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1200&q=85",
    },
    {
      title: "Training",
      description: "Supportive essentials for the studio and gym.",
      image:
        "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=1200&q=85",
    },
    {
      title: "Outdoor",
      description: "Weather-ready pieces for open-air sessions.",
      image:
        "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=1200&q=85",
    },
    {
      title: "Accessories",
      description: "Clean finishing tools for every routine.",
      image:
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=85",
    },
  ],
  lifestyleBanner: {
    title: "Performance Meets Style.",
    subtitle: "Train hard. Move lightly. Look composed.",
    image:
      "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?auto=format&fit=crop&w=1800&q=85",
  },
};

export const seedProducts: Product[] = [
  {
    id: "prod-aero-sculpt-legging",
    slug: "aero-sculpt-legging",
    title: "Aero Sculpt Legging",
    description:
      "A high-rise training legging with smooth compression, soft recovery, and a studio-to-street profile.",
    price: 118,
    gender: "Women",
    category: "Training",
    colors: ["Black", "Graphite", "Stone"],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1518459031867-a89b944bffe4?auto=format&fit=crop&w=1000&q=85",
    ],
    featured: true,
    createdAt: "2026-01-03T10:00:00.000Z",
  },
  {
    id: "prod-form-tank",
    slug: "form-training-tank",
    title: "Form Training Tank",
    description:
      "A featherweight training tank with a close neckline, relaxed sweep, and quick-dry finish.",
    price: 58,
    gender: "Women",
    category: "Training",
    colors: ["White", "Black", "Mist"],
    sizes: ["XS", "S", "M", "L"],
    images: [
      "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?auto=format&fit=crop&w=1000&q=85",
    ],
    featured: true,
    createdAt: "2026-01-04T10:00:00.000Z",
  },
  {
    id: "prod-tempo-short",
    slug: "tempo-run-short",
    title: "Tempo Run Short",
    description:
      "A split running short with an airy shell, secure liner, and barely-there waistband.",
    price: 72,
    gender: "Men",
    category: "Running",
    colors: ["Black", "Slate"],
    sizes: ["S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1550345332-09e3ac987658?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1000&q=85",
    ],
    featured: true,
    createdAt: "2026-01-05T10:00:00.000Z",
  },
  {
    id: "prod-axis-hoodie",
    slug: "axis-recovery-hoodie",
    title: "Axis Recovery Hoodie",
    description:
      "A structured cotton-blend hoodie made for warm-ups, travel days, and post-session recovery.",
    price: 128,
    gender: "Men",
    category: "Outdoor",
    colors: ["Black", "Heather Grey", "Bone"],
    sizes: ["S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1000&q=85",
    ],
    featured: true,
    createdAt: "2026-01-06T10:00:00.000Z",
  },
  {
    id: "prod-core-bra",
    slug: "core-support-bra",
    title: "Core Support Bra",
    description:
      "Medium support with a clean longline fit, brushed touch, and steady hold through intervals.",
    price: 68,
    gender: "Women",
    category: "Training",
    colors: ["Black", "Moss"],
    sizes: ["XS", "S", "M", "L"],
    images: [
      "https://images.unsplash.com/photo-1599058917765-a780eda07a3e?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=1000&q=85",
    ],
    featured: true,
    createdAt: "2026-01-07T10:00:00.000Z",
  },
  {
    id: "prod-weather-vest",
    slug: "weather-run-vest",
    title: "Weather Run Vest",
    description:
      "A packable, wind-resistant vest with quiet texture and room for cold-weather layering.",
    price: 148,
    gender: "Men",
    category: "Running",
    colors: ["Black", "Clay"],
    sizes: ["S", "M", "L", "XL"],
    images: [
      "https://images.unsplash.com/photo-1486218119243-13883505764c?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?auto=format&fit=crop&w=1000&q=85",
    ],
    featured: true,
    createdAt: "2026-01-08T10:00:00.000Z",
  },
  {
    id: "prod-studio-duffel",
    slug: "studio-duffel",
    title: "Studio Duffel",
    description:
      "A clean carryall with separate shoe storage, coated base, and just enough structure.",
    price: 98,
    gender: "Women",
    category: "Accessories",
    colors: ["Black", "Bone"],
    sizes: ["One Size"],
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=1000&q=85",
    ],
    featured: true,
    createdAt: "2026-01-09T10:00:00.000Z",
  },
  {
    id: "prod-trail-cap",
    slug: "trail-session-cap",
    title: "Trail Session Cap",
    description:
      "A low-profile running cap with breathable panels and an adjustable matte buckle.",
    price: 42,
    gender: "Men",
    category: "Accessories",
    colors: ["Black", "White"],
    sizes: ["One Size"],
    images: [
      "https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1000&q=85",
    ],
    featured: true,
    createdAt: "2026-01-10T10:00:00.000Z",
  },
];

export const seedNewsletters: Newsletter[] = [];
export const seedContacts: ContactMessage[] = [];
