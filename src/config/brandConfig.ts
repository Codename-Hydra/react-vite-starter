/**
 * Centralized Store Configuration — Inspired27
 *
 * Single source of truth for store channels, official phone, branch details,
 * and dedicated Press/PR Media Contacts (kept separate from general shopping CS).
 */

export interface BranchConfig {
  id: string;
  name: string;
  status: "verified" | "needs_input";
  address: string;
  hours: string | null;
  mapsUrl: string | null;
  note?: string;
}

export interface MarketplaceConfig {
  id: "instagram" | "tiktok";
  label: string;
  handleOrFollowers: string;
  url: string | null;
}

export interface MediaContact {
  id: string;
  name: string;
  role: string;
  phoneDisplay: string;
  phoneE164: string;
  whatsappDigits: string;
}

export const BRAND_CONFIG_EXTENDED = {
  name: "inspired27",
  brandTitle: "Inspired27",
  tagline: "Dari Malang, Untuk Stylemu",
  foundedYear: 2003,
  founder: "Uji Kuswanto",
  spokespersonName: "Kuncoro",
  spokespersonRole: "Wakil Manager Inspired27",
  teamSizeLabel: "±35 Tim",
  originCity: "Malang, Jawa Timur",
  email: "halo@inspired27.com", // [NEEDS INPUT: confirm official CS email]
  logoUrl:
    "https://inspired27.com/cdn/shop/files/inspired27-lg.png?height=60&v=1778146559",
  year: 2026,
  freeShippingThresholdIdr: 500000,
  flashSaleHoursFromLoad: 6,

  /** Official Store Landline (set officialStorePhoneIsWhatsApp to true if verified as WA Business) */
  officialStorePhone: "(0341) 476885",
  officialStorePhoneE164: "+62341476885",
  officialStorePhoneIsWhatsApp: false,

  /** General Shopping CS WhatsApp [NOT IN PDF / NEEDS INPUT]: format 628xxxxxxxxxx */
  whatsappNumber: null as string | null,
  whatsappDisplayLabel: "Hubungi Admin Belanja via WhatsApp",

  /** Dedicated Press / PR Media Contacts (18 Dec 2026 Press Release — separate from shopping CS) */
  mediaContacts: [
    {
      id: "ucin",
      name: "Admin Ucin",
      role: "Kontak Media & Pers",
      phoneDisplay: "0895-4121-77790",
      phoneE164: "+62895412177790",
      whatsappDigits: "62895412177790",
    },
    {
      id: "nisa",
      name: "Admin Nisa",
      role: "Kontak Media & Pers",
      phoneDisplay: "0858-9524-6253",
      phoneE164: "+6285895246253",
      whatsappDigits: "6285895246253",
    },
  ] as MediaContact[],

  /** [NOT IN PDF / NEEDS INPUT]: Isi tautan resmi kebijakan retur & panduan ukuran cm */
  sizeGuideUrl: null as string | null,
  returnPolicyUrl: null as string | null,
  sizeGuideFallbackText:
    "Panduan ukuran detail (cm) dan rekomendasi fit tersedia melalui chat admin sebelum checkout.",
  returnPolicyFallbackText:
    "Info penukaran ukuran & pengembalian dapat dikonfirmasi langsung bersama admin toko.",

  /** Compact dismissible campaign announcement bar (#10) */
  campaignBar: {
    enabled: true,
    id: "campaign-des2026-jan2027",
    periodLabel: "25 Des 2026 – 7 Jan 2027",
    headlineId:
      "Momen Akhir Tahun · 25 Des 2026 – 7 Jan 2027: Cek promo spesial di Toko Singosari (2 Jan 2027, 23.59–00.00 WIB).",
    headlineEn:
      "Year-End Moment · 25 Dec 2026 – 7 Jan 2027: Special promo at Singosari Store (2 Jan 2027, 23.59–00.00 WIB).",
    ctaLabelId: "Info Cabang",
    ctaLabelEn: "Store Info",
    targetSectionId: "offline-stores",
  },

  /** 3 Malang Branches — verified full street addresses */
  branches: [
    {
      id: "soekarno-hatta",
      name: "Cabang Soekarno Hatta (Pusat)",
      status: "verified",
      address:
        "Jl. Soekarno Hatta No. D-511, Mojolangu, Kec. Lowokwaru, Kota Malang, Jawa Timur 65141",
      hours: null, // [NEEDS INPUT: jam operasional]
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Jl.+Soekarno+Hatta+No.+D-511,+Mojolangu,+Lowokwaru,+Kota+Malang,+Jawa+Timur+65141",
      note: "Store utama Inspired27.",
    },
    {
      id: "kendalsari",
      name: "Cabang Kendalsari (2nd Store)",
      status: "verified",
      address:
        "Jl. Kendalsari 1 No. IIA, Tulusrejo, Kec. Lowokwaru, Kota Malang, Jawa Timur 65141",
      hours: null, // [NEEDS INPUT: jam operasional]
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Jl.+Kendalsari+1+No.+IIA,+Tulusrejo,+Lowokwaru,+Kota+Malang,+Jawa+Timur+65141",
      note: "Lokasi observasi lapangan proposal [Hal. 4].",
    },
    {
      id: "singosari",
      name: "Cabang Singosari (Inspired Garage)",
      status: "verified",
      address:
        "Jl. Raya Ardimulyo No. 27, Karangjati, Kec. Singosari, Kabupaten Malang, Jawa Timur 65153",
      hours: null, // [NEEDS INPUT: jam operasional]
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Jl.+Raya+Ardimulyo+No.+27,+Karangjati,+Singosari,+Kabupaten+Malang,+Jawa+Timur+65153",
      note: "Lokasi Promo Tahun Baru 2 Jan 2027 [Hal. 26].",
    },
  ] as BranchConfig[],

  /** Official Social Channels */
  channels: [
    {
      id: "instagram",
      label: "Instagram",
      handleOrFollowers: "147 rb Followers · @inspired27",
      url: "https://instagram.com/inspired27",
    },
    {
      id: "tiktok",
      label: "TikTok",
      handleOrFollowers: "21,4 rb Followers · @inspired27store",
      url: "https://tiktok.com/@inspired27store",
    },
  ] as MarketplaceConfig[],
} as const;

export function buildWhatsappUrl(message?: string): string | null {
  const raw = BRAND_CONFIG_EXTENDED.whatsappNumber;
  if (!raw) return null;
  const digits = raw.replace(/\D/g, "");
  if (!digits) return null;
  const base = `https://wa.me/${digits}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function buildStorePhoneUrl(): {
  href: string;
  isWhatsApp: boolean;
} {
  if (BRAND_CONFIG_EXTENDED.officialStorePhoneIsWhatsApp) {
    const digits = BRAND_CONFIG_EXTENDED.officialStorePhoneE164.replace(/\D/g, "");
    return { href: `https://wa.me/${digits}`, isWhatsApp: true };
  }
  return {
    href: `tel:${BRAND_CONFIG_EXTENDED.officialStorePhoneE164}`,
    isWhatsApp: false,
  };
}

export function buildMediaWhatsappUrl(
  contact: MediaContact,
  message?: string,
): string {
  const base = `https://wa.me/${contact.whatsappDigits}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
