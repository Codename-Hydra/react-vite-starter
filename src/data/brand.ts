import type {
  CategoryTile,
  HeroSlide,
  MegaMenuGroup,
  SocialProofEntry,
  SpecialOffer,
} from "@/types/store";

export const BRAND_CONFIG = {
  name: "ARAH KOTA",
  tagline: "Everyday Streetwear & Vulcanized Footwear from Bandung",
  origin: "Bandung, West Java, Indonesia",
  addressLines: [
    "Jl. Rancabentang No. 18, Ciumbuleuit",
    "Bandung, West Java 40142, Indonesia",
  ],
  email: "halo@arahkota.id",
  year: 2026,
  freeShippingThresholdIdr: 500000,
  flashSaleHoursFromLoad: 6,
  socials: [
    { label: "Instagram", handle: "@arahkota.id", href: "#instagram" },
    { label: "TikTok", handle: "@arahkota.studio", href: "#tiktok" },
    { label: "Journal", handle: "Catatan Kota", href: "#journal" },
  ],
} as const;

export const MARQUEE_MESSAGES: string[] = [
  "Free shipping across Java & Bali over Rp 500.000",
  "Crafted in small batches in Bandung, West Java",
  "30-day hassle-free size exchange",
  "New Release: Dago Low Canvas & Punclut Trail Runner",
  "Flash Sale active — up to 25% off city essentials",
];

export const MEGA_MENU_GROUPS: MegaMenuGroup[] = [
  {
    title: "Tops",
    category: "tops",
    items: [
      { label: "Heavyweight Tees (260gsm)", category: "tops", query: "tee" },
      { label: "French Terry Hoodies", category: "tops", query: "hoodie" },
      { label: "Ripstop Field Jackets", category: "tops", query: "jacket" },
      { label: "View All Tops", category: "tops" },
    ],
  },
  {
    title: "Bottoms",
    category: "bottoms",
    items: [
      { label: "Pleated Twill Chinos", category: "bottoms", query: "chino" },
      { label: "Parachute Cargo Pants", category: "bottoms", query: "cargo" },
      { label: "Duck Canvas Work Pants", category: "bottoms", query: "canvas" },
      { label: "View All Bottoms", category: "bottoms" },
    ],
  },
  {
    title: "Footwear",
    category: "footwear",
    items: [
      { label: "Dago Low Canvas", category: "footwear", query: "low" },
      { label: "Braga High Vulcanized", category: "footwear", query: "high" },
      { label: "Punclut Trail Runner", category: "footwear", query: "trail" },
      { label: "View All Footwear", category: "footwear" },
    ],
  },
  {
    title: "Bags",
    category: "bags",
    items: [
      { label: "Cordura Transit Slings", category: "bags", query: "sling" },
      { label: "Heavyweight Canvas Totes", category: "bags", query: "tote" },
      { label: "View All Bags", category: "bags" },
    ],
  },
  {
    title: "Accessories",
    category: "accessories",
    items: [
      { label: "Unstructured 6-Panel Caps", category: "accessories", query: "cap" },
      { label: "Folded Commuter Wallets", category: "accessories", query: "wallet" },
      { label: "View All Accessories", category: "accessories" },
    ],
  },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-dago-low",
    eyebrow: "Autumn / Dry Season Drop · 04",
    titleLead: "Built for Every",
    titleHighlight: "City Direction",
    subtitle:
      "Unbleached 12oz canvas sneakers vulcanized in Bandung alongside 260gsm everyday layers made to age with every kilometer.",
    primaryCtaLabel: "Shop Footwear",
    primaryCtaTarget: "footwear",
    secondaryCtaLabel: "Explore Flash Sale",
    secondaryCtaTarget: "flash-sale",
    floatingLabel: "Dago Low · Rp 349.000",
    floatingRoute: "ak-fw-01",
    featuredProductId: "ak-fw-01",
    bgFrom: "#f6eee0",
    bgTo: "#e7d8c0",
    specs: [
      { title: "12oz Canvas", subtitle: "Bandung Mill" },
      { title: "Vulcanized", subtitle: "Natural Gum Sole" },
      { title: "30 Days", subtitle: "Free Size Swap" },
    ],
  },
  {
    id: "slide-lembang-hoodie",
    eyebrow: "Highland Capsule · Small Batch",
    titleLead: "Weighted Comfort",
    titleHighlight: "After Sunset",
    subtitle:
      "380gsm loopback French terry hoodies and water-repellent ripstop field jackets cut boxy for breezy commutes across the plateau.",
    primaryCtaLabel: "Shop Tops",
    primaryCtaTarget: "tops",
    secondaryCtaLabel: "View New Arrivals",
    secondaryCtaTarget: "new-in",
    floatingLabel: "Lembang Hoodie · 23% Off",
    floatingRoute: "ak-tp-03",
    featuredProductId: "ak-tp-03",
    bgFrom: "#e8ebd9",
    bgTo: "#d0d6bc",
    specs: [
      { title: "380gsm Terry", subtitle: "Breathable Loop" },
      { title: "Cord-Free", subtitle: "Structured Hood" },
      { title: "Pre-Shrunk", subtitle: "Garment Washed" },
    ],
  },
  {
    id: "slide-transit-carry",
    eyebrow: "Daily Utility · Transit System",
    titleLead: "Carry Light,",
    titleHighlight: "Move Further",
    subtitle:
      "Weather-ready Cordura slings and standing waxed-canvas totes engineered around laptops, analog cameras, and sudden tropical downpours.",
    primaryCtaLabel: "Shop Bags",
    primaryCtaTarget: "bags",
    secondaryCtaLabel: "Browse Accessories",
    secondaryCtaTarget: "accessories",
    floatingLabel: "Transit Sling · Rp 229.000",
    floatingRoute: "ak-bg-01",
    featuredProductId: "ak-bg-01",
    bgFrom: "#f3e1d6",
    bgTo: "#e2beaa",
    specs: [
      { title: "500D Nylon", subtitle: "Rain-Ready Shell" },
      { title: "Quick Buckle", subtitle: "One-Hand Release" },
      { title: "4L / 18L", subtitle: "Daily Formats" },
    ],
  },
];

export const SPECIAL_OFFERS: SpecialOffer[] = [
  {
    id: "offer-footwear",
    eyebrow: "Flash Bundle · Save 22%",
    title: "Vulcanized Pair Deal",
    subtitle: "Grab Dago Low or Braga High with complimentary waxed reserve laces.",
    ctaLabel: "Shop Footwear",
    category: "footwear",
    discountLabel: "UP TO 22% OFF",
    bgClass: "bg-forest-deep",
    textClass: "text-cream",
    silhouette: "sneaker",
  },
  {
    id: "offer-tops",
    eyebrow: "Core Uniform · Save 25%",
    title: "Heavyweight Tees & Layers",
    subtitle: "Build your weekday rotation with 260gsm tees and 380gsm loopback hoodies.",
    ctaLabel: "Shop Tops",
    category: "tops",
    discountLabel: "UP TO 25% OFF",
    bgClass: "bg-terracotta",
    textClass: "text-cream",
    silhouette: "tshirt",
  },
  {
    id: "offer-carry",
    eyebrow: "Transit Edit · Limited",
    title: "Slings, Totes & Caps",
    subtitle: "Pair any bag with a washed 6-panel cap for effortless daily carry.",
    ctaLabel: "Explore Carry",
    category: "bags",
    discountLabel: "FROM RP 119K",
    bgClass: "bg-sand",
    textClass: "text-charcoal",
    silhouette: "slingbag",
  },
];

export const CATEGORY_TILES: CategoryTile[] = [
  {
    id: "cat-footwear",
    category: "footwear",
    title: "Footwear",
    subtitle: "Vulcanized canvas & highland runners",
    countLabel: "3 Silhouettes",
    silhouette: "sneaker",
    bgFrom: "#efe4d2",
    bgTo: "#dccab0",
  },
  {
    id: "cat-tops",
    category: "tops",
    title: "Tops & Outerwear",
    subtitle: "Heavyweight jersey, fleece & ripstop",
    countLabel: "4 Silhouettes",
    silhouette: "jacket",
    bgFrom: "#e4e8d6",
    bgTo: "#c7ceb0",
  },
  {
    id: "cat-bottoms",
    category: "bottoms",
    title: "Bottoms",
    subtitle: "Pleated twill, cargos & duck canvas",
    countLabel: "3 Silhouettes",
    silhouette: "pants",
    bgFrom: "#f0ddd2",
    bgTo: "#dbb8a3",
  },
  {
    id: "cat-bags",
    category: "bags",
    title: "Bags & Carry",
    subtitle: "Weatherproof slings & waxed totes",
    countLabel: "2 Silhouettes",
    silhouette: "totebag",
    bgFrom: "#dfe4ed",
    bgTo: "#c1cbe0",
  },
];

export const SOCIAL_PROOF_ENTRIES: SocialProofEntry[] = [
  {
    id: "sp-1",
    customer: "Raka P.",
    city: "Bandung",
    productId: "ak-fw-01",
    timeAgo: "4 min ago",
  },
  {
    id: "sp-2",
    customer: "Nadia W.",
    city: "Jakarta Selatan",
    productId: "ak-tp-03",
    timeAgo: "9 min ago",
  },
  {
    id: "sp-3",
    customer: "Bima A.",
    city: "Yogyakarta",
    productId: "ak-bg-01",
    timeAgo: "16 min ago",
  },
  {
    id: "sp-4",
    customer: "Salsa M.",
    city: "Surabaya",
    productId: "ak-tp-01",
    timeAgo: "24 min ago",
  },
  {
    id: "sp-5",
    customer: "Dimas K.",
    city: "Denpasar",
    productId: "ak-fw-02",
    timeAgo: "31 min ago",
  },
];
