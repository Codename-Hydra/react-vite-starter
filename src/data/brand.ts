import type {
  CategoryTile,
  HeritageMilestone,
  HeroSlide,
  LookbookCollection,
  MegaMenuGroup,
  SpecialOffer,
} from "@/types/store";
import { BRAND_CONFIG_EXTENDED } from "@/config/brandConfig";

export const BRAND_CONFIG = {
  name: BRAND_CONFIG_EXTENDED.name,
  logoUrl: BRAND_CONFIG_EXTENDED.logoUrl,
  tagline: BRAND_CONFIG_EXTENDED.tagline,
  origin: "Malang, Jawa Timur, Indonesia",
  addressLines: [
    "Soekarno Hatta No. D-511",
    "Malang, Jawa Timur 65141",
    "Indonesia",
  ],
  email: BRAND_CONFIG_EXTENDED.email,
  year: BRAND_CONFIG_EXTENDED.year,
  freeShippingThresholdIdr: BRAND_CONFIG_EXTENDED.freeShippingThresholdIdr,
  flashSaleHoursFromLoad: BRAND_CONFIG_EXTENDED.flashSaleHoursFromLoad,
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

export const CREDIBILITY_METRICS = [
  { value: "Sejak 2003", labelId: "Lahir di Kota Malang", labelEn: "Born in Malang" },
  { value: "3 Cabang", labelId: "Hadir di Malang Raya", labelEn: "Malang Stores" },
  { value: "181,2 rb", labelId: "Followers Shopee", labelEn: "Shopee Followers" },
  { value: "147 rb", labelId: "Followers Instagram", labelEn: "Instagram Followers" },
  { value: "76,2%", labelId: "Pelanggan Repeat Order", labelEn: "Repeat Customers" },
] as const;

export const MARQUEE_MESSAGES: string[] = [
  "DARI MALANG, UNTUK STYLEMU",
  "STREETWEAR LOKAL MALANG SEJAK 2003",
  "OUTER · KEMEJA · KAOS · BOTTOMS · TAS",
  "3 CABANG DI MALANG & OFFICIAL MARKETPLACE",
  "KUALITAS NYAMAN & DESAIN ORISINAL",
];

export const MEGA_MENU_GROUPS: MegaMenuGroup[] = [
  {
    title: "Outer",
    category: "outer",
    items: [
      { label: "Jaket Vanguard", category: "outer", query: "vanguard" },
      { label: "Jaket Reversible", category: "outer", query: "reversible" },
      { label: "Anniversary 23rd LS", category: "outer", query: "anniversary" },
    ],
  },
  {
    title: "Kemeja",
    category: "kemeja",
    items: [
      { label: "Kemeja Harian", category: "kemeja" },
      { label: "Tanya Ketersediaan", category: "kemeja" },
    ],
  },
  {
    title: "Kaos",
    category: "kaos",
    items: [
      { label: "Concrete Ovs", category: "kaos", query: "concrete" },
      { label: "Remain Series", category: "kaos", query: "remain" },
      { label: "Union Ts", category: "kaos", query: "union" },
      { label: "Crest Ts", category: "kaos", query: "crest" },
    ],
  },
  {
    title: "Bottoms",
    category: "bottoms",
    items: [
      { label: "Celana Pinstripe", category: "bottoms", query: "pinstripe" },
      { label: "Chinos Ravel", category: "bottoms", query: "chinos" },
    ],
  },
  {
    title: "Tas & Lainnya",
    category: "bags",
    items: [
      { label: "Slingbag Obscure", category: "bags", query: "slingbag" },
      { label: "Totebag Grid", category: "bags", query: "totebag" },
      { label: "Edisi Terbatas", category: "limited" },
    ],
  },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-outer",
    eyebrow: "FROM MALANG · SINCE 2003",
    titleLead: "Dari Malang,",
    titleHighlight: "Untuk Stylemu",
    subtitle:
      "Streetwear kasual asal Malang dengan desain unik, jahitan rapi, dan kenyamanan harian — dari outer, kemeja, hingga kaos andalanmu.",
    primaryCtaLabel: "Eksplor Koleksi",
    primaryCtaTarget: "new-in",
    secondaryCtaLabel: "Kenali Brand",
    secondaryCtaTarget: "brand-story",
    floatingLabel: "OUTER ANDALAN",
    floatingRoute: "VANGUARD JK",
    featuredProductId: "ins-jk-01",
    bgFrom: "#181818",
    bgTo: "#101010",
    imageUrl:
      "https://inspired27.com/cdn/shop/files/RAIN_JACKET.jpg?v=1778427218&width=900",
    specs: [
      { title: "Outer", subtitle: "Layering Favorit" },
      { title: "Kemeja & Kaos", subtitle: "Rotasi Harian" },
      { title: "Sejak 2003", subtitle: "Lokal Malang" },
    ],
  },
  {
    id: "slide-kemeja-kaos",
    eyebrow: "KOLEKSI SIGNATURE · EARTH TONE & NETRAL",
    titleLead: "Tampil Beda,",
    titleHighlight: "Tetap Nyaman",
    subtitle:
      "Pilihan kaos oversize dan siluet kasual bernuansa netral yang mudah dipadukan dari kampus, kafe, hingga ruang kerja santai.",
    primaryCtaLabel: "Lihat Kaos & Outer",
    primaryCtaTarget: "kaos",
    secondaryCtaLabel: "Lihat Lookbook",
    secondaryCtaTarget: "lookbook",
    floatingLabel: "KOLEKSI KAOS",
    floatingRoute: "UNION TS",
    featuredProductId: "ins-tp-04",
    bgFrom: "#181818",
    bgTo: "#101010",
    imageUrl:
      "https://inspired27.com/cdn/shop/files/banner_new_arrival_web_jpg.jpg?v=1786175552&width=900",
    specs: [
      { title: "Desain Unik", subtitle: "Bukan Pasaran" },
      { title: "Jahitan Rapi", subtitle: "Awet Dipakai" },
      { title: "3 Cabang", subtitle: "Malang Raya" },
    ],
  },
  {
    id: "slide-edisi-terbatas",
    eyebrow: "SPECIAL ANNIVERSARY 23RD",
    titleLead: "Karya Lokal,",
    titleHighlight: "Berani Berkembang",
    subtitle:
      "Merayakan lebih dari dua dekade bertumbuh bersama komunitas Malang melalui rilisan edisi terbatas dan tas utility harian.",
    primaryCtaLabel: "Edisi Terbatas",
    primaryCtaTarget: "limited",
    secondaryCtaLabel: "Cek Flash Sale",
    secondaryCtaTarget: "flash-sale",
    floatingLabel: "LIMITED EDITION",
    floatingRoute: "23RD LS",
    featuredProductId: "ins-tp-03",
    bgFrom: "#181818",
    bgTo: "#101010",
    imageUrl:
      "https://inspired27.com/cdn/shop/files/new_hero.jpg?v=1778808489&width=900",
    specs: [
      { title: "23 Tahun", subtitle: "2003 – 2026" },
      { title: "±35 Tim", subtitle: "Karya Lokal" },
      { title: "Stok Terbatas", subtitle: "Rilisan Pilihan" },
    ],
  },
];

export const SPECIAL_OFFERS: SpecialOffer[] = [
  {
    id: "offer-outer",
    eyebrow: "MOST WANTED",
    title: "KOLEKSI OUTER & JAKET",
    subtitle: "Vanguard Jk, Shield Reversible, dan edisi spesial 23rd Anniversary untuk layering harian.",
    ctaLabel: "Lihat Outer",
    category: "outer",
    discountLabel: "SIGNATURE",
    bgClass: "bg-forest-deep",
    textClass: "text-cream",
    silhouette: "jacket",
  },
  {
    id: "offer-kaos",
    eyebrow: "EVERYDAY ESSENTIAL",
    title: "KAOS OVERSIZE & GRAFIS",
    subtitle: "Concrete Ovs, Remain, Union Ts, dan Crest Ts dengan warna netral yang mudah dipadukan.",
    ctaLabel: "Lihat Kaos",
    category: "kaos",
    discountLabel: "CORE LINE",
    bgClass: "bg-terracotta",
    textClass: "text-cream",
    silhouette: "tshirt",
  },
  {
    id: "offer-kemeja",
    eyebrow: "SMART CASUAL",
    title: "KEMEJA & BOTTOMS",
    subtitle: "Kemeja pilihan (cek stok via admin) berpadu sempurna dengan Pinstripe & Chinos Ravel.",
    ctaLabel: "Lihat Bottoms",
    category: "bottoms",
    discountLabel: "MIX & MATCH",
    bgClass: "bg-sand",
    textClass: "text-foreground",
    silhouette: "pants",
  },
];

export const CATEGORY_TILES: CategoryTile[] = [
  {
    id: "cat-outer",
    category: "outer",
    title: "OUTER",
    subtitle: "Jaket Vanguard, Reversible & 23rd LS.",
    countLabel: "3 PRODUK",
    silhouette: "jacket",
    bgFrom: "#242424",
    bgTo: "#101010",
    imageUrl: "https://inspired27.com/cdn/shop/files/RAIN_JACKET.jpg?v=1778427218&width=900",
  },
  {
    id: "cat-kemeja",
    category: "kemeja",
    title: "KEMEJA",
    subtitle: "Kategori utama — cek stok terbaru di toko & chat admin.",
    countLabel: "SEGERA HADIR",
    silhouette: "tshirt",
    bgFrom: "#242424",
    bgTo: "#101010",
    imageUrl: "https://inspired27.com/cdn/shop/files/potrait.jpg?v=1779004812&width=900",
  },
  {
    id: "cat-kaos",
    category: "kaos",
    title: "KAOS",
    subtitle: "Oversize minimalis & grafis arsip.",
    countLabel: "4 PRODUK",
    silhouette: "tshirt",
    bgFrom: "#242424",
    bgTo: "#101010",
    imageUrl:
      "https://inspired27.com/cdn/shop/files/IN.INS-ZH004_1_28232112-3065-4d8a-9771-e4616209d888.jpg?v=1787559056&width=900",
  },
  {
    id: "cat-bottoms",
    category: "bottoms",
    title: "BOTTOMS",
    subtitle: "Celana Pinstripe & Chinos Ravel.",
    countLabel: "2 PRODUK",
    silhouette: "pants",
    bgFrom: "#242424",
    bgTo: "#101010",
    imageUrl: "https://inspired27.com/cdn/shop/files/Potrait_Pants.jpg?v=1779005054&width=900",
  },
];

export const HERITAGE_MILESTONES: HeritageMilestone[] = [
  {
    year: "2003",
    titleId: "Lahir dari Kultur Underground & Y2K",
    titleEn: "Born from Underground & Y2K Culture",
    bodyId:
      "Didirikan di Malang oleh Uji Kuswanto dari semangat musik underground dan gaya Y2K, menjadi bagian dari gelombang awal distro independen Malang.",
    bodyEn:
      "Founded in Malang by Uji Kuswanto from underground music and Y2K energy, growing alongside Malang's earliest independent distro wave.",
  },
  {
    year: "Filosofi",
    titleId: "Makna di Balik Nama & Simbol",
    titleEn: "The Meaning Behind the Name & Symbol",
    bodyId:
      "\"Inspired\" berarti semangat menghadirkan inspirasi lewat gaya berpakaian. Angka \"27\" membawa harapan keberuntungan dan kemakmuran, sementara filosofi kura-kura menggambarkan langkah pelan tapi pasti — kuat, konsisten, dan berumur panjang.",
    bodyEn:
      "\"Inspired\" reflects bringing fresh inspiration through everyday style. \"27\" represents hope and prosperity, paired with the turtle philosophy: steady, resilient, and built to last.",
  },
  {
    year: "Komunitas",
    titleId: "Tumbuh Bersama 3 Cabang & ±35 Tim",
    titleEn: "Growing with 3 Stores & ±35 Team Members",
    bodyId:
      "Dari satu titik pertemuan anak muda Malang, Inspired27 berkembang menjadi brand lokal legendaris dengan tiga cabang di Malang Raya serta komunitas digital ratusan ribu pengikut.",
    bodyEn:
      "From a single local youth hangout in Malang, Inspired27 has grown into a respected local label with three Malang branches and a thriving digital community.",
  },
  {
    year: "2026",
    titleId: "Tetap Relevan, Dari Malang Untuk Stylemu",
    titleEn: "Still Relevant, From Malang For Your Style",
    bodyId:
      "Memasuki tahun ke-23, kami terus menghadirkan streetwear kasual bernuansa netral dan earth tone yang nyaman dipakai di kampus, ruang kreatif, hingga aktivitas harianmu.",
    bodyEn:
      "Entering our 23rd year, we continue refining casual streetwear in versatile neutral and earth-tone palettes crafted for campus, studio, and daily city life.",
  },
];

export const LOOKBOOK_COLLECTIONS: LookbookCollection[] = [
  {
    id: "look-campus",
    tagId: "GAYA HARIAN · KAMPUS & KAFE",
    tagEn: "DAILY EDIT · CAMPUS & HANGOUT",
    titleId: "Daily Campus & Hangout",
    subtitleId:
      "Kombinasi santai bernuansa netral dan earth tone: kaos oversize yang nyaman, layering outer ringan, dan slingbag ringkas untuk mobilitas seharian.",
    titleEn: "Daily Campus & Hangout",
    subtitleEn:
      "Relaxed neutral and earth-tone layering: easy oversize tees, everyday outerwear, and a compact slingbag built for all-day movement.",
    paletteLabels: [
      { name: "Jet Black", hex: "#191919" },
      { name: "Earth Khaki", hex: "#8b7b63" },
      { name: "Concrete", hex: "#5a5e63" },
      { name: "Off White", hex: "#ebe9e2" },
    ],
    productIds: ["ins-tp-01", "ins-tp-02", "ins-bg-01"],
    imageUrl:
      "https://inspired27.com/cdn/shop/files/YES_PAYDAY_DEKOR_ONLINE3_-_WEB2.jpg?v=1798128355&width=900",
  },
  {
    id: "look-work",
    tagId: "GAYA RAPI · KERJA KASUAL",
    tagEn: "SMART EDIT · DAILY WORK",
    titleId: "Smart Casual & Daily Work",
    subtitleId:
      "Siluet lebih rapi tanpa kehilangan karakter streetwear: padukan outer terstruktur atau kemeja dengan celana chinos earth tone dan pinstripe.",
    titleEn: "Smart Casual & Daily Work",
    subtitleEn:
      "Cleaner everyday proportions with streetwear ease: pair structured outerwear or shirts with earth-tone chinos and pinstripe trousers.",
    paletteLabels: [
      { name: "Charcoal", hex: "#242424" },
      { name: "Pinstripe", hex: "#191919" },
      { name: "Khaki Twill", hex: "#8b7b63" },
      { name: "Stone", hex: "#c9bba6" },
    ],
    productIds: ["ins-jk-01", "ins-bt-02", "ins-bt-01"],
    imageUrl:
      "https://inspired27.com/cdn/shop/files/RAIN_JACKET.jpg?v=1778427218&width=900",
  },
];

export const CRAFTSMANSHIP_PILLARS = [
  {
    icon: "sparkles" as const,
    titleId: "Desain Unik & Tidak Pasaran",
    titleEn: "Distinctive Original Design",
    bodyId:
      "Setiap rilisan dirancang dengan karakter visual kuat khas Inspired27 — mudah dikenali namun tetap tenang dan fleksibel untuk dipakai sehari-hari.",
    bodyEn:
      "Every piece carries Inspired27's distinct visual character — expressive yet effortless to style every day.",
  },
  {
    icon: "shield" as const,
    titleId: "Jahitan Rapi & Siap Dipakai Lama",
    titleEn: "Neat Stitching Built for Daily Wear",
    bodyId:
      "Fokus pada kerapian detail kerah, keliman, dan sambungan panel agar nyaman di kulit serta awet mengikuti aktivitas harianmu.",
    bodyEn:
      "Focused attention on collar, hem, and panel finishing for everyday comfort and dependable wear.",
  },
  {
    icon: "layers" as const,
    titleId: "Warna Netral & Earth Tone",
    titleEn: "Versatile Neutral & Earth Tones",
    bodyId:
      "Palet hitam, putih, khaki, dan abu-abu memudahkan kamu memadukan satu item dengan banyak outfit tanpa terasa membosankan.",
    bodyEn:
      "Black, white, khaki, and charcoal palettes make it easy to remix one staple across multiple daily outfits.",
  },
  {
    icon: "check" as const,
    titleId: "Foto Jujur & Bantuan Pilih Ukuran",
    titleEn: "Honest Visuals & Fit Support",
    bodyId:
      "Kami mengutamakan tampilan foto apa adanya dan siap membantu cek ukuran lewat chat admin sebelum kamu memesan.",
    bodyEn:
      "Natural product presentation backed by admin sizing guidance before you check out.",
  },
] as const;

export const COMMUNITY_UGC_SLOTS = [
  {
    id: "ugc-1",
    captionId: "Outer layering untuk cuaca Malang",
    captionEn: "Outer layering for Malang weather",
    imageUrl: "https://inspired27.com/cdn/shop/files/RAIN_JACKET.jpg?v=1778427218&width=900",
  },
  {
    id: "ugc-2",
    captionId: "Oversize tee daily rotation",
    captionEn: "Oversize tee daily rotation",
    imageUrl:
      "https://inspired27.com/cdn/shop/files/banner_new_arrival_web_jpg.jpg?v=1786175552&width=900",
  },
  {
    id: "ugc-3",
    captionId: "Bottoms & chinos silhouette",
    captionEn: "Bottoms & chinos silhouette",
    imageUrl: "https://inspired27.com/cdn/shop/files/Potrait_Pants.jpg?v=1779005054&width=900",
  },
  {
    id: "ugc-4",
    captionId: "Utility carry buat mobilitas kota",
    captionEn: "Utility carry for city movement",
    imageUrl:
      "https://inspired27.com/cdn/shop/files/27.BAGPACK_ORION_-_FEED3.jpg?v=1779005176&width=900",
  },
] as const;
