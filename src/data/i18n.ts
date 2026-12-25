import type { Language } from "@/types/store";

export interface UiCopy {
  nav: {
    all: string;
    tops: string;
    bottoms: string;
    footwear: string;
    bags: string;
    accessories: string;
    flashSale: string;
    newIn: string;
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
    socialProofPrefix: string;
    socialProofAction: string;
    socialProofView: string;
  };
}

export const UI_COPY: Record<Language, UiCopy> = {
  en: {
    nav: {
      all: "All",
      tops: "Tops",
      bottoms: "Bottoms",
      footwear: "Footwear",
      bags: "Bags",
      accessories: "Accessories",
      flashSale: "Flash Sale",
      newIn: "New In",
      searchPlaceholder: "Search sneakers, tees, bags...",
      openMenu: "Open menu",
      openCart: "Open bag",
      openSearch: "Search catalog",
    },
    hero: {
      shopNow: "Shop Now",
      explore: "Explore Drop",
      featuredTag: "Featured Piece",
      prevSlide: "Previous slide",
      nextSlide: "Next slide",
    },
    flashSale: {
      eyebrow: "Limited Window",
      title: "City Flash Sale",
      subtitle: "Small-batch Bandung staples marked down for today's rotation.",
      endsIn: "Ends in",
      hours: "HRS",
      minutes: "MIN",
      seconds: "SEC",
      viewAll: "See All Deals",
      offSuffix: "OFF",
    },
    offers: {
      eyebrow: "Curated Edits",
      title: "Special Offers",
      subtitle: "Thoughtful pairings across vulcanized footwear, heavyweight jersey, and transit carry.",
    },
    newIn: {
      eyebrow: "Fresh From The Workshop",
      title: "New In & Catalog",
      subtitle: "Explore every piece currently in rotation, crafted with durable tropical-ready fabrics.",
      allFilter: "All Pieces",
      emptyState: "No pieces match your current filter.",
      clearFilters: "Reset Filters",
      quickAdd: "Quick Add",
      quickView: "Quick View",
      showingCount: "pieces",
    },
    categories: {
      eyebrow: "Shop By Discipline",
      title: "Built For Movement",
      subtitle: "Start from the ground up with everyday silhouettes tested on Bandung streets.",
      exploreCta: "Explore",
    },
    bestSeller: {
      eyebrow: "Community Favorites",
      title: "Most Worn Rotation",
      subtitle: "Consistently restocked essentials rated highest by daily commuters.",
      reviewsLabel: "reviews",
      addToBag: "Add to Bag",
    },
    campaign: {
      eyebrow: "Atelier Note · Bandung 40142",
      title: "Designed Slowly, Worn Daily Across Every Street",
      body: "From unbleached local canvas mills to small-batch vulcanizing presses, every ARAH KOTA garment is built to soften with wear instead of wearing out.",
      primaryCta: "Shop Collection",
      secondaryCta: "View New Drops",
      stats: [
        { value: "100%", label: "Bandung Small-Batch" },
        { value: "260gsm", label: "Core Jersey Weight" },
        { value: "30 Days", label: "Free Size Exchange" },
      ],
    },
    search: {
      title: "Search ARAH KOTA",
      placeholder: "Try 'canvas', 'hoodie', 'sling', or 'cap'...",
      popularLabel: "Popular searches",
      noResults: "No matching items found. Try another keyword.",
      resultsLabel: "results",
      closeLabel: "Close search",
    },
    cart: {
      title: "Your Bag",
      emptyTitle: "Your bag is currently empty",
      emptyBody: "Add vulcanized sneakers, heavyweight tees, or a transit sling to get started.",
      continueShopping: "Continue Shopping",
      freeShippingUnlocked: "Free Java & Bali shipping unlocked!",
      freeShippingRemaining: "Add {amount} more for free Java & Bali shipping",
      subtotal: "Subtotal",
      shippingNote: "Taxes included. Shipping calculated at checkout.",
      checkout: "Proceed to Checkout",
      checkoutSuccess: "Order preview ready — demo checkout complete!",
      remove: "Remove",
      clearAll: "Clear Bag",
      sizeLabel: "Size",
      colorLabel: "Color",
    },
    quickView: {
      selectColor: "Colorway",
      selectSize: "Size",
      sizeGuide: "True to local Indonesian sizing",
      addToBag: "Add to Bag",
      addedToBag: "Added to Bag",
      featuresTitle: "Craft & Details",
      reviewsLabel: "verified reviews",
      shippingPerk: "Free shipping over Rp 500.000",
      exchangePerk: "30-day easy size exchange",
      closeLabel: "Close quick view",
    },
    footer: {
      aboutBlurb:
        "Independent Indonesian streetwear and vulcanized footwear label founded in Bandung. Honest materials, relaxed proportions, everyday durability.",
      shopHeading: "Catalog",
      infoHeading: "Customer Care",
      studioHeading: "Bandung Studio",
      infoLinks: [
        "Sizing & Fit Guide",
        "Shipping & Returns",
        "Care Instructions",
        "Stockists & Pop-Ups",
        "FAQ",
      ],
      rights: "All rights reserved.",
      originBadge: "Made in Bandung, ID",
    },
    newsletter: {
      eyebrow: "Studio Dispatch",
      title: "Early access to small-batch drops",
      subtitle: "No spam — only restock alerts, workshop notes, and seasonal archive previews.",
      placeholder: "you@domain.com",
      cta: "Join List",
      successMessage: "You are on the list. Watch your inbox for our next Bandung drop.",
      errorMessage: "Please enter a valid email address.",
    },
    toast: {
      addedTitle: "Added to bag",
      removedTitle: "Removed from bag",
      socialProofPrefix: "from",
      socialProofAction: "just ordered",
      socialProofView: "View",
    },
  },
  id: {
    nav: {
      all: "Semua",
      tops: "Atasan",
      bottoms: "Bawahan",
      footwear: "Sepatu",
      bags: "Tas",
      accessories: "Aksesori",
      flashSale: "Flash Sale",
      newIn: "Terbaru",
      searchPlaceholder: "Cari sepatu, kaos, tas...",
      openMenu: "Buka menu",
      openCart: "Buka tas belanja",
      openSearch: "Cari produk",
    },
    hero: {
      shopNow: "Belanja Sekarang",
      explore: "Lihat Rilisan",
      featuredTag: "Pilihan Utama",
      prevSlide: "Slide sebelumnya",
      nextSlide: "Slide berikutnya",
    },
    flashSale: {
      eyebrow: "Waktu Terbatas",
      title: "Flash Sale Kota",
      subtitle: "Koleksi pilihan produksi terbatas Bandung dengan potongan spesial hari ini.",
      endsIn: "Berakhir dalam",
      hours: "JAM",
      minutes: "MNT",
      seconds: "DTK",
      viewAll: "Lihat Semua Promo",
      offSuffix: "OFF",
    },
    offers: {
      eyebrow: "Pilihan Kurasi",
      title: "Penawaran Spesial",
      subtitle: "Kombinasi favorit sepatu vulkanisir, kaos heavyweight, dan tas harian.",
    },
    newIn: {
      eyebrow: "Baru Dari Workshop",
      title: "Terbaru & Katalog",
      subtitle: "Jelajahi seluruh siluet aktif dengan bahan pilihan yang nyaman untuk iklim tropis.",
      allFilter: "Semua Produk",
      emptyState: "Tidak ada produk yang cocok dengan filter ini.",
      clearFilters: "Reset Filter",
      quickAdd: "Tambah Cepat",
      quickView: "Lihat Detail",
      showingCount: "produk",
    },
    categories: {
      eyebrow: "Belanja Per Kategori",
      title: "Dirancang Untuk Bergerak",
      subtitle: "Mulai dari langkah kaki hingga perlengkapan harian yang teruji di jalanan Bandung.",
      exploreCta: "Jelajahi",
    },
    bestSeller: {
      eyebrow: "Favorit Komunitas",
      title: "Paling Sering Dipakai",
      subtitle: "Produk andalan yang selalu di-restock dengan ulasan tertinggi dari pelanggan.",
      reviewsLabel: "ulasan",
      addToBag: "Tambah ke Tas",
    },
    campaign: {
      eyebrow: "Catatan Atelier · Bandung 40142",
      title: "Dirancang Perlahan, Dipakai Setiap Hari",
      body: "Dari kanvas katun lokal hingga proses vulkanisir batch kecil, setiap karya ARAH KOTA dibuat makin nyaman seiring pemakaian.",
      primaryCta: "Belanja Koleksi",
      secondaryCta: "Lihat Rilisan Baru",
      stats: [
        { value: "100%", label: "Batch Kecil Bandung" },
        { value: "260gsm", label: "Ketebalan Kaos Inti" },
        { value: "30 Hari", label: "Gratis Tukar Ukuran" },
      ],
    },
    search: {
      title: "Cari di ARAH KOTA",
      placeholder: "Coba 'kanvas', 'hoodie', 'sling', atau 'topi'...",
      popularLabel: "Pencarian populer",
      noResults: "Produk tidak ditemukan. Coba kata kunci lain.",
      resultsLabel: "hasil",
      closeLabel: "Tutup pencarian",
    },
    cart: {
      title: "Tas Belanja",
      emptyTitle: "Tas belanja masih kosong",
      emptyBody: "Tambahkan sepatu vulkanisir, kaos heavyweight, atau tas harian untuk mulai belanja.",
      continueShopping: "Lanjut Belanja",
      freeShippingUnlocked: "Gratis ongkir Jawa & Bali sudah aktif!",
      freeShippingRemaining: "Tambah {amount} lagi untuk gratis ongkir Jawa & Bali",
      subtotal: "Subtotal",
      shippingNote: "Harga termasuk pajak. Ongkir dihitung saat checkout.",
      checkout: "Lanjut Checkout",
      checkoutSuccess: "Ringkasan pesanan siap — simulasi checkout berhasil!",
      remove: "Hapus",
      clearAll: "Kosongkan Tas",
      sizeLabel: "Ukuran",
      colorLabel: "Warna",
    },
    quickView: {
      selectColor: "Pilihan Warna",
      selectSize: "Ukuran",
      sizeGuide: "Sesuai standar ukuran lokal Indonesia",
      addToBag: "Tambah ke Tas",
      addedToBag: "Ditambahkan",
      featuresTitle: "Material & Detail",
      reviewsLabel: "ulasan terverifikasi",
      shippingPerk: "Gratis ongkir min. Rp 500.000",
      exchangePerk: "30 hari tukar ukuran mudah",
      closeLabel: "Tutup detail cepat",
    },
    footer: {
      aboutBlurb:
        "Label streetwear dan sepatu vulkanisir independen asal Bandung. Material jujur, potongan santai, tahan dipakai setiap hari.",
      shopHeading: "Katalog",
      infoHeading: "Layanan",
      studioHeading: "Studio Bandung",
      infoLinks: [
        "Panduan Ukuran",
        "Pengiriman & Retur",
        "Perawatan Produk",
        "Stockist & Pop-Up",
        "Tanya Jawab",
      ],
      rights: "Seluruh hak cipta dilindungi.",
      originBadge: "Buatan Bandung, ID",
    },
    newsletter: {
      eyebrow: "Kabar Studio",
      title: "Akses awal untuk rilisan batch kecil",
      subtitle: "Tanpa spam — hanya info restock, cerita workshop, dan pratinjau arsip musiman.",
      placeholder: "nama@email.com",
      cta: "Daftar",
      successMessage: "Terima kasih! Email Anda terdaftar untuk info rilisan Bandung berikutnya.",
      errorMessage: "Masukkan alamat email yang valid.",
    },
    toast: {
      addedTitle: "Ditambahkan ke tas",
      removedTitle: "Dihapus dari tas",
      socialProofPrefix: "dari",
      socialProofAction: "baru memesan",
      socialProofView: "Lihat",
    },
  },
};
