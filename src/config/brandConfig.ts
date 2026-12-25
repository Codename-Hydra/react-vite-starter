/**
 * Centralized Store Configuration — Inspired27
 *
 * Single source of truth for store-specific fields that were marked
 * [NOT IN PDF / NEEDS INPUT] during Phase 1 proposal analysis.
 * Update values here once confirmed; all UI components gracefully
 * render honest Indonesian fallbacks while optional URLs remain null.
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
  id: "shopee" | "tokopedia" | "instagram" | "tiktok";
  label: string;
  handleOrFollowers: string;
  url: string | null;
}

export const BRAND_CONFIG_EXTENDED = {
  name: "inspired27",
  tagline: "Dari Malang, Untuk Stylemu",
  foundedYear: 2003,
  founder: "Uji Kuswanto",
  teamSizeLabel: "±35 Tim",
  originCity: "Malang, Jawa Timur",
  email: "halo@inspired27.com", // [NEEDS INPUT: confirm official CS email]
  logoUrl:
    "https://inspired27.com/cdn/shop/files/inspired27-lg.png?height=60&v=1778146559",
  year: 2026,
  freeShippingThresholdIdr: 500000,
  flashSaleHoursFromLoad: 6,

  /** [NOT IN PDF / NEEDS INPUT]: Isi dengan nomor WA resmi format 628xxxxxxxxxx */
  whatsappNumber: null as string | null,
  whatsappDisplayLabel: "Hubungi Admin via WhatsApp",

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

  /** 3 Malang Branches — exact PDF cites + verified website address */
  branches: [
    {
      id: "soekarno-hatta",
      name: "Cabang Soekarno Hatta",
      status: "verified",
      address: "Soekarno Hatta No. D-511, Malang, Jawa Timur 65141",
      hours: null, // [NEEDS INPUT: jam operasional]
      mapsUrl: null, // [NEEDS INPUT: Google Maps URL]
      note: "Alamat tercatat pada situs resmi inspired27.com.",
    },
    {
      id: "kendalsari",
      name: "Cabang Kendalsari",
      status: "needs_input",
      address: "Area Kendalsari, Malang (alamat lengkap & jam buka menyusul)",
      hours: null, // [NEEDS INPUT: jam operasional]
      mapsUrl: null, // [NEEDS INPUT: Google Maps URL]
      note: "Disebut dalam proposal resmi [Hal. 6, 17] — konfirmasi apakah sama dengan area Soekarno Hatta.",
    },
    {
      id: "singosari",
      name: "Cabang Singosari",
      status: "needs_input",
      address: "Area Singosari, Malang (alamat lengkap & jam buka menyusul)",
      hours: null, // [NEEDS INPUT: jam operasional]
      mapsUrl: null, // [NEEDS INPUT: Google Maps URL]
      note: "Lokasi Promo Tahun Baru 2 Jan 2027 [Hal. 6, 26].",
    },
  ] as BranchConfig[],

  /** Official Marketplace & Social Channels grounded in PDF [Hal. 6] */
  channels: [
    {
      id: "shopee",
      label: "Shopee Official",
      handleOrFollowers: "181,2 rb Followers",
      url: null, // [NEEDS INPUT: URL toko Shopee resmi]
    },
    {
      id: "tokopedia",
      label: "Tokopedia Official",
      handleOrFollowers: "Official Store",
      url: null, // [NEEDS INPUT: URL toko Tokopedia resmi]
    },
    {
      id: "instagram",
      label: "Instagram",
      handleOrFollowers: "147 rb Followers · @inspired27",
      url: "https://www.instagram.com/inspired27",
    },
    {
      id: "tiktok",
      label: "TikTok",
      handleOrFollowers: "21,4 rb Followers · @inspired27official",
      url: "https://www.tiktok.com/@inspired27official",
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
