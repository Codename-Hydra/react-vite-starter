import type { Language } from "@/types/store";

export interface UiCopy {
  nav: {
    home: string;
    shop: string;
    all: string;
    outer: string;
    kemeja: string;
    kaos: string;
    bottoms: string;
    bags: string;
    accessories: string;
    limited: string;
    brandStory: string;
    stores: string;
    flashSale: string;
    newIn: string;
    bestSellers: string;
    searchPlaceholder: string;
    openMenu: string;
    openCart: string;
    openSearch: string;
  };
  hero: {
    shopNow: string;
    explore: string;
    featuredTag: string;
    prevSlide: string;
    nextSlide: string;
  };
  flashSale: {
    eyebrow: string;
    title: string;
    subtitle: string;
    endsIn: string;
    hours: string;
    minutes: string;
    seconds: string;
    viewAll: string;
    offSuffix: string;
  };
  offers: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  newIn: {
    eyebrow: string;
    title: string;
    subtitle: string;
    allFilter: string;
    emptyState: string;
    clearFilters: string;
    quickAdd: string;
    quickView: string;
    showingCount: string;
  };
  categories: {
    eyebrow: string;
    title: string;
    subtitle: string;
    exploreCta: string;
  };
  bestSeller: {
    eyebrow: string;
    title: string;
    subtitle: string;
    reviewsLabel: string;
    addToBag: string;
  };
  craft: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  lookbook: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cta: string;
  };
  heritage: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  offline: {
    eyebrow: string;
    title: string;
    subtitle: string;
    branchesTitle: string;
    channelsTitle: string;
    ugcEyebrow: string;
    ugcTitle: string;
    ugcSubtitle: string;
  };
  campaign: {
    eyebrow: string;
    title: string;
    body: string;
    primaryCta: string;
    secondaryCta: string;
    stats: { value: string; label: string }[];
  };
  search: {
    title: string;
    placeholder: string;
    popularLabel: string;
    noResults: string;
    resultsLabel: string;
    closeLabel: string;
  };
  cart: {
    title: string;
    emptyTitle: string;
    emptyBody: string;
    continueShopping: string;
    freeShippingUnlocked: string;
    freeShippingRemaining: string;
    subtotal: string;
    shippingNote: string;
    checkout: string;
    checkoutSuccess: string;
    remove: string;
    clearAll: string;
    sizeLabel: string;
    colorLabel: string;
  };
  quickView: {
    selectColor: string;
    selectSize: string;
    sizeGuide: string;
    addToBag: string;
    addedToBag: string;
    featuresTitle: string;
    reviewsLabel: string;
    shippingPerk: string;
    exchangePerk: string;
    askAdmin: string;
    closeLabel: string;
  };
  footer: {
    aboutBlurb: string;
    shopHeading: string;
    infoHeading: string;
    studioHeading: string;
    infoLinks: string[];
    rights: string;
    originBadge: string;
  };
  newsletter: {
    eyebrow: string;
    title: string;
    subtitle: string;
    placeholder: string;
    cta: string;
    successMessage: string;
    errorMessage: string;
  };
  toast: {
    addedTitle: string;
    removedTitle: string;
  };
}

export const UI_COPY: Record<Language, UiCopy> = {
  id: {
    nav: {
      home: "Beranda",
      shop: "Koleksi",
      all: "Semua",
      outer: "Outer",
      kemeja: "Kemeja",
      kaos: "Kaos",
      bottoms: "Bottoms",
      bags: "Tas",
      accessories: "Aksesori",
      limited: "Edisi Terbatas",
      brandStory: "Cerita Brand",
      stores: "Cabang",
      flashSale: "Promo",
      newIn: "Katalog",
      bestSellers: "Favorit",
      searchPlaceholder: "Cari outer, kaos, celana, tas...",
      openMenu: "Buka menu",
      openCart: "Buka keranjang",
      openSearch: "Cari produk",
    },
    hero: {
      shopNow: "Eksplor Koleksi",
      explore: "Kenali Brand",
      featuredTag: "Pilihan Utama",
      prevSlide: "Slide sebelumnya",
      nextSlide: "Slide berikutnya",
    },
    flashSale: {
      eyebrow: "Penawaran Khusus",
      title: "PROMO & FLASH SALE",
      subtitle: "Pilihan koleksi pilihan dengan harga spesial — stok mengikuti ketersediaan cabang & marketplace.",
      endsIn: "Berakhir dalam",
      hours: "JAM",
      minutes: "MNT",
      seconds: "DTK",
      viewAll: "Lihat Semua Promo",
      offSuffix: "OFF",
    },
    offers: {
      eyebrow: "Sorotan Kategori",
      title: "PILIHAN UTAMA",
      subtitle: "Fokus pada outer, kaos, kemeja, dan bawahan untuk rotasi gaya harian.",
    },
    newIn: {
      eyebrow: "Pengenalan Produk",
      title: "KOLEKSI SIGNATURE",
      subtitle: "Pilih kategori favoritmu — dari outer andalan, kemeja harian, kaos oversize, hingga edisi terbatas 23 tahun.",
      allFilter: "Semua Produk",
      emptyState: "Belum ada produk pada filter ini. Hubungi admin untuk info ketersediaan terbaru.",
      clearFilters: "Lihat Semua",
      quickAdd: "Tambah",
      quickView: "Detail Produk",
      showingCount: "produk",
    },
    categories: {
      eyebrow: "Kategori Utama",
      title: "DISCOVER BY CATEGORY",
      subtitle: "Outer, kemeja, kaos, dan celana yang dirancang untuk aktivitas harianmu.",
      exploreCta: "Jelajahi",
    },
    bestSeller: {
      eyebrow: "Favorit Pelanggan",
      title: "MOST WORN ROTATION",
      subtitle: "Produk yang paling sering dicari dan dibeli ulang oleh pelanggan Inspired27.",
      reviewsLabel: "ulasan",
      addToBag: "Tambah ke Tas",
    },
    craft: {
      eyebrow: "Kenapa Layak Dimiliki",
      title: "KUALITAS & DESAIN YANG SEPADAN",
      subtitle: "Bukan sekadar mengikuti tren cepat — setiap item dibuat agar nyaman dipakai, rapi dilihat, dan awet menemani rutinitasmu.",
    },
    lookbook: {
      eyebrow: "Inspirasi Styling",
      title: "PILIH GAYA SESUAI HARI MU",
      subtitle: "Nuansa netral dan earth tone yang mudah di-mix & match — dari kampus hingga ruang kerja santai.",
      cta: "Lihat Item Terkait",
    },
    heritage: {
      eyebrow: "Pengenalan Brand · Sejak 2003",
      title: "DARI MALANG, TUMBUH BERSAMA KOMUNITAS",
      subtitle: "Lebih dari dua dekade menghadirkan streetwear lokal yang konsisten, berkarakter, dan dekat dengan generasi muda.",
    },
    offline: {
      eyebrow: "Offline & Online",
      title: "KUNJUNGI TOKO & KANAL RESMI",
      subtitle: "Belanja langsung di 3 cabang Malang atau melalui marketplace dan media sosial resmi Inspired27.",
      branchesTitle: "3 Cabang di Malang",
      channelsTitle: "Marketplace & Sosial Resmi",
      ugcEyebrow: "Komunitas",
      ugcTitle: "#DariMalangUntukStylemu",
      ugcSubtitle: "Gaya harian dari komunitas Malang dan seluruh Indonesia.",
    },
    campaign: {
      eyebrow: "Outerwear Highlight",
      title: "RAIN JACKET & OUTER LAYER",
      body: "Layering andalan untuk perubahan cuaca harian di kota — potongan nyaman, mudah dipadukan dengan kaos maupun kemeja.",
      primaryCta: "Lihat Detail Jaket",
      secondaryCta: "Eksplor Katalog",
      stats: [
        { value: "2003", label: "Berdiri di Malang" },
        { value: "3 Cabang", label: "Toko Malang Raya" },
        { value: "181,2 rb", label: "Followers Shopee" },
      ],
    },
    search: {
      title: "Cari di inspired27",
      placeholder: "Coba 'vanguard', 'oversize', 'pinstripe', atau 'slingbag'...",
      popularLabel: "Pencarian populer",
      noResults: "Produk tidak ditemukan. Coba kata kunci lain.",
      resultsLabel: "hasil",
      closeLabel: "Tutup pencarian",
    },
    cart: {
      title: "Keranjang Belanja",
      emptyTitle: "Keranjangmu masih kosong",
      emptyBody: "Pilih outer, kaos oversize, atau tas favoritmu untuk mulai belanja.",
      continueShopping: "Lihat Koleksi",
      freeShippingUnlocked: "Info ongkir gratis tercapai — konfirmasi bersama admin.",
      freeShippingRemaining: "Tambah {amount} lagi untuk mencapai batas promo ongkir Rp 500.000",
      subtotal: "Subtotal",
      shippingNote: "Konfirmasi stok, ongkir, & pembayaran dilakukan saat checkout.",
      checkout: "Lanjut Checkout (Demo)",
      checkoutSuccess: "Ringkasan keranjang tersimpan — lanjutkan ke admin/marketplace resmi.",
      remove: "Hapus",
      clearAll: "Kosongkan",
      sizeLabel: "Ukuran",
      colorLabel: "Varian",
    },
    quickView: {
      selectColor: "Pilih Varian",
      selectSize: "Pilih Ukuran",
      sizeGuide: "Panduan ukuran (cm) tersedia di chat admin",
      addToBag: "Tambah ke Keranjang",
      addedToBag: "Ditambahkan ke Keranjang",
      featuresTitle: "Highlight Produk",
      reviewsLabel: "ulasan",
      shippingPerk: "Info pengiriman & stok terkonfirmasi",
      exchangePerk: "Tanya kebijakan tukar ukuran via admin",
      askAdmin: "Tanya Ukuran via Admin",
      closeLabel: "Tutup detail",
    },
    footer: {
      aboutBlurb:
        "Brand streetwear kasual asal Malang sejak 2003. Menghadirkan desain unik, jahitan rapi, dan kenyamanan harian melalui 3 cabang serta kanal digital resmi.",
      shopHeading: "Koleksi",
      infoHeading: "Informasi",
      studioHeading: "Malang, Jawa Timur",
      infoLinks: [
        "Panduan Ukuran (Admin)",
        "Info Pengiriman",
        "Info Penukaran",
        "Cabang Malang",
        "FAQ",
      ],
      rights: "Seluruh hak cipta dilindungi.",
      originBadge: "Dari Malang, Untuk Stylemu · Sejak 2003",
    },
    newsletter: {
      eyebrow: "Info Rilisan",
      title: "Dapatkan kabar rilisan terbaru & promo",
      subtitle: "Notifikasi koleksi baru, restock ukuran, dan agenda toko di Malang.",
      placeholder: "nama@email.com",
      cta: "Daftar",
      successMessage: "Terima kasih! Email kamu masuk ke daftar demo rilisan inspired27.",
      errorMessage: "Masukkan alamat email yang valid.",
    },
    toast: {
      addedTitle: "Ditambahkan ke keranjang",
      removedTitle: "Dihapus dari keranjang",
    },
  },
  en: {
    nav: {
      home: "Home",
      shop: "Shop",
      all: "All",
      outer: "Outer",
      kemeja: "Shirts",
      kaos: "Tees",
      bottoms: "Bottoms",
      bags: "Bags",
      accessories: "Accessories",
      limited: "Limited",
      brandStory: "Brand Story",
      stores: "Stores",
      flashSale: "Promo",
      newIn: "Catalog",
      bestSellers: "Favorites",
      searchPlaceholder: "Search outer, tees, pants, bags...",
      openMenu: "Open menu",
      openCart: "Open cart",
      openSearch: "Search catalog",
    },
    hero: {
      shopNow: "Explore Collection",
      explore: "About The Brand",
      featuredTag: "Featured Piece",
      prevSlide: "Previous slide",
      nextSlide: "Next slide",
    },
    flashSale: {
      eyebrow: "Special Offers",
      title: "PROMO & FLASH SALE",
      subtitle: "Selected items at special pricing — availability follows store and marketplace stock.",
      endsIn: "Ends in",
      hours: "HRS",
      minutes: "MIN",
      seconds: "SEC",
      viewAll: "View All Deals",
      offSuffix: "OFF",
    },
    offers: {
      eyebrow: "Category Highlights",
      title: "CORE SELECTIONS",
      subtitle: "Focused on outerwear, tees, shirts, and bottoms for everyday rotation.",
    },
    newIn: {
      eyebrow: "Product Showcase",
      title: "SIGNATURE COLLECTION",
      subtitle: "Browse core categories — from signature outerwear, shirts, and oversize tees to 23rd anniversary releases.",
      allFilter: "All Items",
      emptyState: "No items listed under this filter yet. Chat with our admin for live stock updates.",
      clearFilters: "Show All",
      quickAdd: "Add",
      quickView: "View Details",
      showingCount: "items",
    },
    categories: {
      eyebrow: "Main Categories",
      title: "DISCOVER BY CATEGORY",
      subtitle: "Outerwear, shirts, tees, and bottoms tailored for daily wear.",
      exploreCta: "Explore",
    },
    bestSeller: {
      eyebrow: "Customer Favorites",
      title: "MOST WORN ROTATION",
      subtitle: "Pieces frequently reordered by the inspired27 community.",
      reviewsLabel: "reviews",
      addToBag: "Add to Bag",
    },
    craft: {
      eyebrow: "Why It's Worth It",
      title: "THOUGHTFUL DESIGN & QUALITY",
      subtitle: "Built to look distinct, sit comfortably, and stay in your daily rotation longer.",
    },
    lookbook: {
      eyebrow: "Style Curation",
      title: "CURATED FOR YOUR DAY",
      subtitle: "Neutral and earth-tone combinations that transition easily from campus to casual work.",
      cta: "Explore Matching Pieces",
    },
    heritage: {
      eyebrow: "Brand Story · Since 2003",
      title: "FROM MALANG, BUILT WITH COMMUNITY",
      subtitle: "Over two decades of consistent, expressive local streetwear shaped in Malang.",
    },
    offline: {
      eyebrow: "Offline & Online",
      title: "STORES & OFFICIAL CHANNELS",
      subtitle: "Visit our 3 Malang branches or shop through official marketplaces and social channels.",
      branchesTitle: "3 Malang Branches",
      channelsTitle: "Official Marketplaces & Social",
      ugcEyebrow: "Community",
      ugcTitle: "#DariMalangUntukStylemu",
      ugcSubtitle: "Everyday looks shared across Malang and Indonesia.",
    },
    campaign: {
      eyebrow: "Outerwear Highlight",
      title: "RAIN JACKET & OUTER LAYER",
      body: "Reliable layering for changing city weather — comfortable proportions built to pair with tees and shirts.",
      primaryCta: "View Jacket Details",
      secondaryCta: "Explore Catalog",
      stats: [
        { value: "2003", label: "Founded in Malang" },
        { value: "3 Stores", label: "Malang Branches" },
        { value: "181.2K", label: "Shopee Followers" },
      ],
    },
    search: {
      title: "Search inspired27",
      placeholder: "Try 'vanguard', 'oversize', 'pinstripe', or 'slingbag'...",
      popularLabel: "Popular searches",
      noResults: "No matching items found. Try another keyword.",
      resultsLabel: "results",
      closeLabel: "Close search",
    },
    cart: {
      title: "Your Bag",
      emptyTitle: "Your bag is empty",
      emptyBody: "Add outerwear, oversize tees, or a daily bag to start your order.",
      continueShopping: "Browse Collection",
      freeShippingUnlocked: "Free shipping threshold reached — confirm with admin.",
      freeShippingRemaining: "Add {amount} more to reach the Rp 500.000 shipping promo threshold",
      subtotal: "Subtotal",
      shippingNote: "Stock, shipping, and payment are confirmed at checkout.",
      checkout: "Continue Checkout (Demo)",
      checkoutSuccess: "Cart summary ready — continue via official store or admin.",
      remove: "Remove",
      clearAll: "Clear",
      sizeLabel: "Size",
      colorLabel: "Variant",
    },
    quickView: {
      selectColor: "Select Variant",
      selectSize: "Select Size",
      sizeGuide: "Exact cm size chart available via admin chat",
      addToBag: "Add to Bag",
      addedToBag: "Added to Bag",
      featuresTitle: "Product Highlights",
      reviewsLabel: "reviews",
      shippingPerk: "Confirmed stock & shipping info",
      exchangePerk: "Ask admin about size exchange policy",
      askAdmin: "Ask Sizing via Admin",
      closeLabel: "Close details",
    },
    footer: {
      aboutBlurb:
        "Casual streetwear brand born in Malang in 2003. Original design, neat finishing, and daily comfort across 3 stores and official digital channels.",
      shopHeading: "Collections",
      infoHeading: "Information",
      studioHeading: "Malang, East Java",
      infoLinks: [
        "Size Guide (Admin)",
        "Shipping Info",
        "Exchange Info",
        "Malang Stores",
        "FAQ",
      ],
      rights: "All rights reserved.",
      originBadge: "Dari Malang, Untuk Stylemu · Since 2003",
    },
    newsletter: {
      eyebrow: "Drop Updates",
      title: "Stay ahead of new drops & promos",
      subtitle: "Restock alerts, new releases, and Malang store updates.",
      placeholder: "you@domain.com",
      cta: "Subscribe",
      successMessage: "Thanks! Your email is added to the inspired27 demo list.",
      errorMessage: "Please enter a valid email address.",
    },
    toast: {
      addedTitle: "Added to bag",
      removedTitle: "Removed from bag",
    },
  },
};
