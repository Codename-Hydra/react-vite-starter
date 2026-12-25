import type {
  CategoryTile,
  HeroSlide,
  MegaMenuGroup,
  SocialProofEntry,
  SpecialOffer,
} from "@/types/store";

export const BRAND_CONFIG = {
  name: "inspired27",
  logoUrl: "https://inspired27.com/cdn/shop/files/inspired27-lg.png?height=60&v=1778146559",
  tagline: "Streetwear & Daily Essentials — Malang, East Java",
  origin: "Malang, East Java, Indonesia",
  addressLines: [
    "Soekarno Hatta No.D-511",
    "Malang, East Java 65141",
    "Indonesia",
  ],
  email: "halo@inspired27.com",
  year: 2026,
  freeShippingThresholdIdr: 500000,
  flashSaleHoursFromLoad: 6,
  socials: [
    {
      label: "Instagram",
      handle: "@inspired27",
      href: "https://www.instagram.com/inspired27",
    },
    {
      label: "TikTok",
      handle: "@inspired27official",
      href: "https://www.tiktok.com/@inspired27official",
    },
    {
      label: "Facebook",
      handle: "INSPIRED27",
      href: "https://web.facebook.com/INSPIRED27/",
    },
  ],
} as const;

export const MARQUEE_MESSAGES: string[] = [
  "DELIVERY WITHIN 1-2 BUSINESS DAYS",
  "FLASH SALE UP TO 65% OFF ALL ITEMS",
  "SUBSCRIBE TO TAKE 10% OFF ALL NEW ARRIVALS",
  "SOEKARNO HATTA NO.D-511 · MALANG, EAST JAVA",
  "FREE SHIPPING OVER RP 500.000",
];

export const MEGA_MENU_GROUPS: MegaMenuGroup[] = [
  {
    title: "Tops",
    category: "tops",
    items: [
      { label: "T-Shirts", category: "tops", query: "tshirt" },
      { label: "Longsleeves", category: "tops", query: "ls" },
      { label: "Jackets & Vests", category: "tops", query: "jacket" },
      { label: "23rd Anniversary", category: "tops", query: "anniversary" },
    ],
  },
  {
    title: "Bottoms",
    category: "bottoms",
    items: [
      { label: "Long Pants", category: "bottoms", query: "celana" },
      { label: "Chinos", category: "bottoms", query: "chinos" },
      { label: "Pinstripe", category: "bottoms", query: "pinstripe" },
    ],
  },
  {
    title: "Bags",
    category: "bags",
    items: [
      { label: "Slingbag", category: "bags", query: "slingbag" },
      { label: "Totebag", category: "bags", query: "totebag" },
    ],
  },
  {
    title: "Accessories",
    category: "accessories",
    items: [
      { label: "Headwears", category: "accessories" },
      { label: "Keychains & More", category: "accessories" },
    ],
  },
  {
    title: "Footwear",
    category: "footwear",
    items: [
      { label: "Shoes", category: "footwear" },
      { label: "Sandals", category: "footwear" },
    ],
  },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-payday",
    eyebrow: "PAYDAY DROP · UP TO 65% OFF",
    titleLead: "NEW",
    titleHighlight: "ARRIVAL",
    subtitle:
      "Oversize tees, jackets, bottoms, and daily bags marked down up to 65% for today's rotation.",
    primaryCtaLabel: "SHOP NOW",
    primaryCtaTarget: "flash-sale",
    secondaryCtaLabel: "EXPLORE CATALOG",
    secondaryCtaTarget: "new-in",
    floatingLabel: "PAYDAY SALE · -65%",
    floatingRoute: "FLASH DROP",
    featuredProductId: "ins-tp-04",
    bgFrom: "#181818",
    bgTo: "#101010",
    imageUrl:
      "https://inspired27.com/cdn/shop/files/YES_PAYDAY_DEKOR_ONLINE3_-_WEB2.jpg?v=1798128355&width=900",
    specs: [
      { title: "65% OFF", subtitle: "Selected Items" },
      { title: "1–2 Days", subtitle: "Fast Dispatch" },
      { title: "Malang ID", subtitle: "Est. 2003" },
    ],
  },
  {
    id: "slide-new-arrival",
    eyebrow: "SPECIAL ANNIVERSARY 23RD",
    titleLead: "UNION &",
    titleHighlight: "CREST SERIES",
    subtitle:
      "Archival varsity graphics paired with heavy combed cotton boxy silhouettes built for daily wear.",
    primaryCtaLabel: "SHOP TOPS",
    primaryCtaTarget: "tops",
    secondaryCtaLabel: "VIEW NEW-IN",
    secondaryCtaTarget: "new-in",
    floatingLabel: "BEST SELLER",
    floatingRoute: "INS-TP-05",
    featuredProductId: "ins-tp-05",
    bgFrom: "#181818",
    bgTo: "#101010",
    imageUrl:
      "https://inspired27.com/cdn/shop/files/banner_new_arrival_web_jpg.jpg?v=1786175552&width=900",
    specs: [
      { title: "Oversize", subtitle: "Boxy Fit" },
      { title: "Heavyweight", subtitle: "Combed Cotton" },
      { title: "Limited", subtitle: "Small Batch" },
    ],
  },
  {
    id: "slide-outerwear",
    eyebrow: "OUTERWEAR & UTILITY CARRY",
    titleLead: "BUILT FOR",
    titleHighlight: "THE STREET",
    subtitle:
      "Reversible wind jackets, relaxed chinos, and daily utility bags engineered for all-weather movement.",
    primaryCtaLabel: "SHOP JACKETS",
    primaryCtaTarget: "best-sellers",
    secondaryCtaLabel: "SHOP BAGS",
    secondaryCtaTarget: "bags",
    floatingLabel: "OBSCURE SLING · -64%",
    floatingRoute: "INS-BG-01",
    featuredProductId: "ins-bg-01",
    bgFrom: "#181818",
    bgTo: "#101010",
    imageUrl:
      "https://inspired27.com/cdn/shop/files/new_hero.jpg?v=1778808489&width=900",
    specs: [
      { title: "Reversible", subtitle: "2-Way Jacket" },
      { title: "Ripstop", subtitle: "Durable Carry" },
      { title: "Rp 112K+", subtitle: "Sale Pricing" },
    ],
  },
];

export const SPECIAL_OFFERS: SpecialOffer[] = [
  {
    id: "offer-tshirt",
    eyebrow: "TODAY'S SALE",
    title: "T-SHIRT ALL ITEM 65%",
    subtitle: "Concrete Ovs, Remain, Union Ts, Crest Ts, and Anniversary drops.",
    ctaLabel: "Shop T-Shirts",
    category: "tops",
    discountLabel: "-65%",
    bgClass: "bg-forest-deep",
    textClass: "text-cream",
    silhouette: "tshirt",
  },
  {
    id: "offer-jacket",
    eyebrow: "OUTERWEAR EDIT",
    title: "JACKET DISC ALL ITEM 65%",
    subtitle: "Vanguard Jk and Shield Reversible built for unpredictable weather.",
    ctaLabel: "Shop Jackets",
    category: "tops",
    discountLabel: "-65%",
    bgClass: "bg-terracotta",
    textClass: "text-cream",
    silhouette: "jacket",
  },
  {
    id: "offer-pants",
    eyebrow: "BOTTOMS ROTATION",
    title: "PANTS SALE 65%",
    subtitle: "Relaxed Pinstripe trousers and Ravel daily chinos ready to pair.",
    ctaLabel: "Shop Bottoms",
    category: "bottoms",
    discountLabel: "-65%",
    bgClass: "bg-sand",
    textClass: "text-foreground",
    silhouette: "pants",
  },
];

export const CATEGORY_TILES: CategoryTile[] = [
  {
    id: "cat-tops",
    category: "tops",
    title: "TOPS",
    subtitle: "Oversize tees, longsleeves & jackets.",
    countLabel: "7 ITEMS",
    silhouette: "tshirt",
    bgFrom: "#242424",
    bgTo: "#101010",
    imageUrl: "https://inspired27.com/cdn/shop/files/potrait.jpg?v=1779004812&width=900",
  },
  {
    id: "cat-bottoms",
    category: "bottoms",
    title: "BOTTOMS",
    subtitle: "Pinstripe trousers & Ravel chinos.",
    countLabel: "2 ITEMS",
    silhouette: "pants",
    bgFrom: "#242424",
    bgTo: "#101010",
    imageUrl: "https://inspired27.com/cdn/shop/files/Potrait_Pants.jpg?v=1779005054&width=900",
  },
  {
    id: "cat-bags",
    category: "bags",
    title: "BAGS",
    subtitle: "Slingbag Obscure & Totebag Grid.",
    countLabel: "2 ITEMS",
    silhouette: "slingbag",
    bgFrom: "#242424",
    bgTo: "#101010",
    imageUrl:
      "https://inspired27.com/cdn/shop/files/27.BAGPACK_ORION_-_FEED3.jpg?v=1779005176&width=900",
  },
  {
    id: "cat-accessories",
    category: "accessories",
    title: "ACCESSORIES",
    subtitle: "Caps, headwears & daily extras.",
    countLabel: "COLLECTION",
    silhouette: "cap",
    bgFrom: "#242424",
    bgTo: "#101010",
    imageUrl:
      "https://inspired27.com/cdn/shop/files/18.FEED_POLOCAP_-_FEED4.jpg?v=1779005212&width=900",
  },
];

export const SOCIAL_PROOF_ENTRIES: SocialProofEntry[] = [
  {
    id: "sp-1",
    customer: "Raka P.",
    city: "Malang",
    productId: "ins-bg-01",
    timeAgo: "4 min ago",
  },
  {
    id: "sp-2",
    customer: "Nadia W.",
    city: "Jakarta Selatan",
    productId: "ins-tp-01",
    timeAgo: "9 min ago",
  },
  {
    id: "sp-3",
    customer: "Bima A.",
    city: "Surabaya",
    productId: "ins-jk-01",
    timeAgo: "16 min ago",
  },
  {
    id: "sp-4",
    customer: "Dina K.",
    city: "Bandung",
    productId: "ins-bt-01",
    timeAgo: "24 min ago",
  },
  {
    id: "sp-5",
    customer: "Farhan R.",
    city: "Yogyakarta",
    productId: "ins-jk-02",
    timeAgo: "31 min ago",
  },
];
