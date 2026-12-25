import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Instagram,
  Phone,
  Store,
} from "lucide-react";
import {
  BRAND_CONFIG_EXTENDED,
  buildStorePhoneUrl,
} from "@/config/brandConfig";
import { BRAND_CONFIG } from "@/data/brand";
import { useStore } from "@/context/StoreContext";
import type { ProductCategory } from "@/types/store";
import { cn } from "@/lib/utils";

interface MenuDestination {
  id: string;
  index: string;
  labelId: string;
  labelEn: string;
  eyebrowId: string;
  eyebrowEn: string;
  descriptionId: string;
  descriptionEn: string;
  imageUrl: string;
  sectionId?: string;
  href?: string;
  category?: ProductCategory | "all";
}

const MENU_DESTINATIONS: MenuDestination[] = [
  {
    id: "beranda",
    index: "01",
    labelId: "Beranda",
    labelEn: "Home",
    eyebrowId: "Dari Malang · Sejak 2003",
    eyebrowEn: "From Malang · Since 2003",
    descriptionId: "Dari Malang, Untuk Stylemu — streetwear kasual yang nyaman dan berkarakter.",
    descriptionEn: "From Malang, For Your Style — expressive casual streetwear built for daily wear.",
    imageUrl:
      "https://inspired27.com/cdn/shop/files/RAIN_JACKET.jpg?v=1778427218&width=900",
    sectionId: "top",
  },
  {
    id: "koleksi",
    index: "02",
    labelId: "Koleksi",
    labelEn: "Collection",
    eyebrowId: "Outer · Kemeja · Kaos · Tas",
    eyebrowEn: "Outer · Shirts · Tees · Bags",
    descriptionId: "Eksplorasi seluruh koleksi signature dan rilisan edisi terbatas.",
    descriptionEn: "Explore every signature piece and limited-edition release.",
    imageUrl:
      "https://inspired27.com/cdn/shop/files/YES_PAYDAY_DEKOR_ONLINE3_-_WEB2.jpg?v=1798128355&width=900",
    sectionId: "new-in",
    category: "all",
  },
  {
    id: "lookbook",
    index: "03",
    labelId: "Lookbook",
    labelEn: "Lookbook",
    eyebrowId: "Inspirasi Styling Harian",
    eyebrowEn: "Daily Styling Inspiration",
    descriptionId: "Padu padan warna netral dan earth tone untuk kampus hingga kerja santai.",
    descriptionEn: "Neutral and earth-tone layering for campus and casual work.",
    imageUrl:
      "https://inspired27.com/cdn/shop/files/banner_new_arrival_web_jpg.jpg?v=1786175552&width=900",
    sectionId: "lookbook",
  },
  {
    id: "brand-story",
    index: "04",
    labelId: "Cerita Brand",
    labelEn: "Brand Story",
    eyebrowId: "Perjalanan 2003 – 2026",
    eyebrowEn: "2003 – 2026 Heritage",
    descriptionId: "Berawal dari kultur underground & Y2K Malang hingga tiga cabang aktif.",
    descriptionEn: "From Malang's underground & Y2K roots to three active branches.",
    imageUrl:
      "https://inspired27.com/cdn/shop/files/new_hero.jpg?v=1778808489&width=900",
    sectionId: "brand-story",
  },
  {
    id: "press-release",
    index: "05",
    labelId: "Press Release",
    labelEn: "Press Release",
    eyebrowId: "Siaran Pers · 18 Des 2026",
    eyebrowEn: "Official Release · 18 Dec 2026",
    descriptionId: "Rilis resmi, standar QC, boilerplate media, dan kontak pers Inspired27.",
    descriptionEn: "Official release, QC standards, boilerplate, and press contacts.",
    imageUrl:
      "https://inspired27.com/cdn/shop/files/potrait.jpg?v=1779004812&width=900",
    sectionId: "press-release",
  },
  {
    id: "strategi-peso",
    index: "06",
    labelId: "Strategi PESO",
    labelEn: "PESO Strategy",
    eyebrowId: "Komunikasi & Kampanye",
    eyebrowEn: "Communications & Campaign",
    descriptionId: "Ekosistem media Paid, Earned, Shared, Owned & komposisi konten 100%.",
    descriptionEn: "Paid, Earned, Shared, Owned media matrix & 100% content composition.",
    imageUrl:
      "https://inspired27.com/cdn/shop/files/Potrait_Pants.jpg?v=1779005054&width=900",
    sectionId: "strategi-peso",
  },
  {
    id: "cabang",
    index: "07",
    labelId: "Cabang",
    labelEn: "Stores",
    eyebrowId: "3 Cabang Malang Raya",
    eyebrowEn: "3 Malang Branches",
    descriptionId: "Kunjungi cabang Soekarno Hatta, Kendalsari, Singosari & kanal resmi.",
    descriptionEn: "Visit Soekarno Hatta, Kendalsari, Singosari & official channels.",
    imageUrl:
      "https://inspired27.com/cdn/shop/files/27.BAGPACK_ORION_-_FEED3.jpg?v=1779005176&width=900",
    sectionId: "offline-stores",
  },
  {
    id: "newsroom",
    index: "08",
    labelId: "Newsroom",
    labelEn: "Newsroom",
    eyebrowId: "Halaman Khusus Media",
    eyebrowEn: "Dedicated Media Page",
    descriptionId: "Buka halaman penuh Press & Newsroom beserta Media Kit siap salin.",
    descriptionEn: "Open the standalone Press & Newsroom page with copyable Media Kit.",
    imageUrl:
      "https://inspired27.com/cdn/shop/files/IN.INS-ZH004_1_28232112-3065-4d8a-9771-e4616209d888.jpg?v=1787559056&width=900",
    href: "/press",
  },
];

export interface EditorialMenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateSection: (sectionId: string, category?: ProductCategory | "all") => void;
}

export function EditorialMenuOverlay({
  isOpen,
  onClose,
  onNavigateSection,
}: EditorialMenuOverlayProps) {
  const { language, setLanguage } = useStore();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activePreviewIndex, setActivePreviewIndex] = useState<number>(0);
  const [isRendered, setIsRendered] = useState<boolean>(isOpen);
  const [isAnimatingIn, setIsAnimatingIn] = useState<boolean>(false);
  const [cursorOffset, setCursorOffset] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });
  const closeTimerRef = useRef<number | null>(null);
  const storePhone = buildStorePhoneUrl();

  useEffect(() => {
    if (isOpen) {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
      setIsRendered(true);
      const raf1 = window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          setIsAnimatingIn(true);
        });
      });
      return () => window.cancelAnimationFrame(raf1);
    }

    setIsAnimatingIn(false);
    setHoveredIndex(null);
    closeTimerRef.current = window.setTimeout(() => {
      setIsRendered(false);
      closeTimerRef.current = null;
    }, 620);

    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, onClose]);

  if (!isRendered) return null;

  const activeItem =
    MENU_DESTINATIONS[activePreviewIndex] ?? MENU_DESTINATIONS[0];

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;
    setCursorOffset({
      x: Math.max(-18, Math.min(18, relX * 32)),
      y: Math.max(-14, Math.min(14, relY * 24)),
    });
  };

  const handleSelect = (item: MenuDestination) => {
    if (item.href) {
      onClose();
      window.setTimeout(() => {
        window.location.href = item.href ?? "/press";
      }, 280);
      return;
    }

    const sectionId = item.sectionId ?? "top";
    onClose();
    window.setTimeout(() => {
      onNavigateSection(sectionId, item.category);
    }, 320);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={language === "id" ? "Menu Navigasi Utama" : "Primary Navigation Menu"}
      onMouseMove={handleMouseMove}
      className="fixed inset-0 z-[60] flex flex-col bg-forest-deep text-cream"
      style={{
        clipPath: isAnimatingIn
          ? "inset(0% 0% 0% 0%)"
          : "inset(0% 0% 100% 0%)",
        transition: "clip-path 0.65s cubic-bezier(0.76, 0, 0.24, 1)",
      }}
    >
      {/* Subtle architectural grid texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      {/* Overlay Top Bar */}
      <div className="relative z-10 flex h-[64px] shrink-0 items-center justify-between border-b border-cream/10 px-4 sm:px-6 lg:px-10">
        <a
          href="#main-content"
          onClick={(e) => {
            e.preventDefault();
            onClose();
            window.setTimeout(() => onNavigateSection("top"), 320);
          }}
          className="inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
        >
          <img
            src={BRAND_CONFIG.logoUrl}
            alt={BRAND_CONFIG.name}
            className="h-7 w-auto object-contain"
          />
        </a>

        <div className="flex items-center gap-3">
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-cream/50 sm:inline">
            {BRAND_CONFIG_EXTENDED.tagline}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label={language === "id" ? "Tutup menu" : "Close menu"}
            className="group inline-flex h-10 cursor-pointer items-center gap-2.5 border border-cream/25 px-4 text-[11px] font-bold uppercase tracking-[0.14em] text-cream transition-colors hover:border-terracotta hover:bg-terracotta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta"
          >
            <span>{language === "id" ? "Tutup" : "Close"}</span>
            <span className="relative flex h-3.5 w-3.5 items-center justify-center" aria-hidden="true">
              <span className="absolute h-[1.5px] w-3.5 rotate-45 bg-current transition-transform duration-300 group-hover:rotate-[135deg]" />
              <span className="absolute h-[1.5px] w-3.5 -rotate-45 bg-current transition-transform duration-300 group-hover:rotate-45" />
            </span>
          </button>
        </div>
      </div>

      {/* Main Split Stage: Preview Image (Left) + Masked Staggered Nav Links (Right) */}
      <div className="relative z-10 grid min-h-0 flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-12">
        {/* Left: Cinematic Hover Image Preview Frame (Desktop) */}
        <div className="relative hidden items-center justify-center overflow-hidden border-r border-cream/10 p-10 lg:col-span-6 lg:flex xl:p-14">
          <div
            className="relative aspect-[4/5] w-full max-w-[460px] overflow-hidden border border-cream/15 bg-forest"
            style={{
              transform: `translate3d(${cursorOffset.x}px, ${cursorOffset.y}px, 0) scale(${isAnimatingIn ? 1 : 1.06})`,
              opacity: isAnimatingIn ? 1 : 0,
              transition:
                "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.55s ease",
            }}
          >
            {MENU_DESTINATIONS.map((item, idx) => {
              const isVisible = idx === activePreviewIndex;
              return (
                <img
                  key={item.id}
                  src={item.imageUrl}
                  alt={language === "id" ? item.labelId : item.labelEn}
                  className={cn(
                    "absolute inset-0 h-full w-full object-cover transition-all duration-700",
                    isVisible
                      ? "scale-100 opacity-100"
                      : "pointer-events-none scale-110 opacity-0",
                  )}
                  style={{
                    transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                />
              );
            })}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/15 to-transparent"
            />

            {/* Top-left numeric counter */}
            <div className="absolute left-5 top-5 flex items-center gap-2 border border-cream/20 bg-forest-deep/75 px-3 py-1 font-mono text-[11px] font-bold tracking-widest text-cream backdrop-blur-sm">
              <span className="text-terracotta">
                {activeItem?.index ?? "01"}
              </span>
              <span className="text-cream/40">/</span>
              <span className="text-cream/75">{`0${MENU_DESTINATIONS.length}`}</span>
            </div>

            {/* Bottom caption */}
            {activeItem ? (
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-terracotta">
                  {language === "id" ? activeItem.eyebrowId : activeItem.eyebrowEn}
                </p>
                <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-cream/90">
                  {language === "id"
                    ? activeItem.descriptionId
                    : activeItem.descriptionEn}
                </p>
              </div>
            ) : null}
          </div>
        </div>

        {/* Right: Giant Masked Staggered Typography Links */}
        <div className="flex flex-col justify-between px-5 py-8 sm:px-8 lg:col-span-6 lg:px-12 lg:py-10 xl:px-16">
          <nav
            aria-label={language === "id" ? "Daftar halaman" : "Site sections"}
            className="flex flex-col"
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {MENU_DESTINATIONS.map((item, idx) => {
              const label = language === "id" ? item.labelId : item.labelEn;
              const isDimmed = hoveredIndex !== null && hoveredIndex !== idx;
              const isHighlighted = hoveredIndex === idx;
              const delayMs = isAnimatingIn ? 140 + idx * 50 : 0;

              return (
                <div
                  key={item.id}
                  className="overflow-hidden border-b border-cream/10 last:border-b-0"
                >
                  <button
                    type="button"
                    onMouseEnter={() => {
                      setHoveredIndex(idx);
                      setActivePreviewIndex(idx);
                    }}
                    onFocus={() => {
                      setHoveredIndex(idx);
                      setActivePreviewIndex(idx);
                    }}
                    onClick={() => handleSelect(item)}
                    className={cn(
                      "group flex w-full cursor-pointer items-center justify-between gap-4 py-3 text-left transition-all duration-300 focus-visible:outline-none sm:py-3.5",
                      isDimmed ? "opacity-35" : "opacity-100",
                    )}
                    style={{
                      transform: isAnimatingIn
                        ? "translateY(0%)"
                        : "translateY(110%)",
                      transition: `transform 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, opacity 0.25s ease`,
                    }}
                  >
                    <div className="flex min-w-0 items-baseline gap-4">
                      <span
                        className={cn(
                          "font-mono text-xs font-bold tabular-nums transition-colors duration-300",
                          isHighlighted ? "text-terracotta" : "text-cream/40",
                        )}
                      >
                        {item.index}
                      </span>
                      <span
                        className={cn(
                          "font-display text-2xl font-extrabold uppercase tracking-[-0.025em] transition-all duration-300 sm:text-4xl xl:text-[2.65rem]",
                          isHighlighted
                            ? "translate-x-2 text-terracotta"
                            : "text-cream",
                        )}
                      >
                        {label}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      <span
                        className={cn(
                          "hidden h-[1.5px] bg-terracotta transition-all duration-300 sm:block",
                          isHighlighted ? "w-10 opacity-100" : "w-0 opacity-0",
                        )}
                        aria-hidden="true"
                      />
                      <ArrowUpRight
                        className={cn(
                          "h-5 w-5 transition-all duration-300",
                          isHighlighted
                            ? "rotate-12 text-terracotta"
                            : "text-cream/40",
                        )}
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                </div>
              );
            })}
          </nav>

          {/* Footer Meta Row inside Overlay */}
          <div
            className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-cream/10 pt-5 text-xs"
            style={{
              opacity: isAnimatingIn ? 1 : 0,
              transform: isAnimatingIn ? "translateY(0)" : "translateY(12px)",
              transition: "opacity 0.45s ease 0.42s, transform 0.45s ease 0.42s",
            }}
          >
            <div className="flex flex-wrap items-center gap-4 text-cream/70">
              <a
                href={storePhone.href}
                className="inline-flex items-center gap-1.5 font-semibold transition-colors hover:text-terracotta"
              >
                <Phone className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                <span>{BRAND_CONFIG_EXTENDED.officialStorePhone}</span>
              </a>
              <a
                href="https://instagram.com/inspired27"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold transition-colors hover:text-terracotta"
              >
                <Instagram className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                <span>@inspired27</span>
              </a>
              <a
                href="https://tiktok.com/@inspired27store"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold transition-colors hover:text-terracotta"
              >
                <Store className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
                <span>@inspired27store</span>
              </a>
            </div>

            {/* Language Switcher */}
            <div
              className="flex items-center border border-cream/25 bg-forest p-0.5"
              role="group"
              aria-label="Overlay language switcher"
            >
              <button
                type="button"
                onClick={() => setLanguage("id")}
                className={cn(
                  "cursor-pointer px-2.5 py-1 text-[10px] font-bold tracking-wider transition-colors",
                  language === "id"
                    ? "bg-terracotta text-cream"
                    : "text-cream/65 hover:text-cream",
                )}
                aria-pressed={language === "id"}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={cn(
                  "cursor-pointer px-2.5 py-1 text-[10px] font-bold tracking-wider transition-colors",
                  language === "en"
                    ? "bg-terracotta text-cream"
                    : "text-cream/65 hover:text-cream",
                )}
                aria-pressed={language === "en"}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
