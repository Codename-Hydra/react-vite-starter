import { useEffect, useRef, useState } from "react";
import { ChevronDown, Search, ShoppingBag } from "lucide-react";
import { BRAND_CONFIG, MEGA_MENU_GROUPS } from "@/data/brand";
import { UI_COPY } from "@/data/i18n";
import { useCart } from "@/context/CartContext";
import { useStore } from "@/context/StoreContext";
import type { ProductCategory } from "@/types/store";
import { cn } from "@/lib/utils";
import { EditorialMenuOverlay } from "@/components/layout/EditorialMenuOverlay";

function BrandMark() {
  return (
    <img
      src={BRAND_CONFIG.logoUrl}
      alt={BRAND_CONFIG.name}
      className="h-7 w-auto object-contain"
    />
  );
}

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  } else if (typeof window !== "undefined" && window.location.pathname !== "/") {
    window.location.href = `/#${id}`;
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

export function SiteHeader() {
  const {
    language,
    setLanguage,
    setActiveCategory,
    setSearchQuery,
    setIsSearchOpen,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
  } = useStore();
  const { itemCount, openCart } = useCart();
  const copy = UI_COPY[language];

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMegaOpen, setIsMegaOpen] = useState(false);
  const megaContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMegaOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (!isMegaOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (
        megaContainerRef.current &&
        !megaContainerRef.current.contains(event.target as Node)
      ) {
        setIsMegaOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMegaOpen]);

  const handleCategoryNavigate = (category: ProductCategory | "all") => {
    setActiveCategory(category);
    setIsMegaOpen(false);
    setIsMobileMenuOpen(false);
    if (typeof window !== "undefined" && window.location.pathname !== "/") {
      window.location.href = "/#new-in";
      return;
    }
    scrollToSection("new-in");
  };

  const handleMenuItemClick = (category: ProductCategory, query?: string) => {
    setIsMegaOpen(false);
    setIsMobileMenuOpen(false);
    if (query) {
      setActiveCategory(category);
      setSearchQuery(query);
      setIsSearchOpen(true);
    } else {
      handleCategoryNavigate(category);
    }
  };

  const handleSectionLink = (
    sectionId: string,
    category?: ProductCategory | "all",
  ) => {
    setIsMegaOpen(false);
    setIsMobileMenuOpen(false);
    if (category) {
      setActiveCategory(category);
    }
    if (typeof window !== "undefined" && window.location.pathname !== "/") {
      window.location.href = sectionId === "top" ? "/" : `/#${sectionId}`;
      return;
    }
    if (sectionId === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    scrollToSection(sectionId);
  };

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 h-[64px] w-full border-b border-cream/10 transition-all duration-300",
          isScrolled
            ? "bg-forest-deep/95 shadow-md backdrop-blur"
            : "bg-forest-deep",
        )}
      >
        <div className="mx-auto flex h-full max-w-[1360px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Left: Brand Logo */}
          <a
            href="#main-content"
            onClick={(event) => {
              event.preventDefault();
              handleSectionLink("top");
            }}
            className="inline-flex shrink-0 items-center gap-2.5 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={`${BRAND_CONFIG.name} home`}
          >
            <BrandMark />
          </a>

          {/* Center: Clean Editorial Desktop Links (overflow links live in fullscreen MENU) */}
          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Primary navigation"
          >
            <a
              href="#main-content"
              onClick={(event) => {
                event.preventDefault();
                handleSectionLink("top");
              }}
              className="px-3 py-2 text-xs font-bold uppercase tracking-[0.08em] text-cream/85 transition-colors hover:text-cream whitespace-nowrap"
            >
              {copy.nav.home}
            </a>

            {/* Mega Menu Trigger */}
            <div
              ref={megaContainerRef}
              className="relative"
              onMouseEnter={() => setIsMegaOpen(true)}
              onMouseLeave={() => setIsMegaOpen(false)}
            >
              <button
                type="button"
                onClick={() => setIsMegaOpen((prev) => !prev)}
                aria-expanded={isMegaOpen}
                aria-haspopup="true"
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1 px-3 py-2 text-xs font-bold uppercase tracking-[0.08em] text-cream/85 transition-colors hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring whitespace-nowrap",
                  isMegaOpen && "text-cream",
                )}
              >
                <span>{copy.nav.shop}</span>
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 text-cream/65 transition-transform duration-200",
                    isMegaOpen && "rotate-180",
                  )}
                />
              </button>

              {isMegaOpen ? (
                <div className="absolute left-1/2 top-full z-50 w-[760px] -translate-x-1/2 pt-3">
                  <div className="border border-border bg-card p-6 text-foreground shadow-xl">
                    <div className="grid grid-cols-5 gap-6">
                      {MEGA_MENU_GROUPS.map((group) => (
                        <div key={group.category} className="space-y-3">
                          <button
                            type="button"
                            onClick={() => handleCategoryNavigate(group.category)}
                            className="cursor-pointer font-display text-sm font-bold text-forest-deep transition-colors hover:text-terracotta"
                          >
                            {group.title}
                          </button>
                          <ul className="space-y-2">
                            {group.items.map((item) => (
                              <li key={item.label}>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleMenuItemClick(item.category, item.query)
                                  }
                                  className="cursor-pointer text-left text-xs font-medium leading-snug text-muted-foreground transition-colors hover:text-foreground"
                                >
                                  {item.label}
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                      <span className="text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                        {BRAND_CONFIG.tagline}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCategoryNavigate("all")}
                        className="cursor-pointer bg-sand px-4 py-1.5 text-xs font-bold uppercase tracking-[0.08em] text-foreground transition-colors hover:bg-terracotta hover:text-cream"
                      >
                        {copy.newIn.allFilter}
                      </button>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>

            <a
              href="#brand-story"
              onClick={(event) => {
                event.preventDefault();
                handleSectionLink("brand-story");
              }}
              className="px-3 py-2 text-xs font-bold uppercase tracking-[0.08em] text-cream/85 transition-colors hover:text-cream whitespace-nowrap"
            >
              {copy.nav.brandStory}
            </a>

            <a
              href="#press-release"
              onClick={(event) => {
                event.preventDefault();
                handleSectionLink("press-release");
              }}
              className="px-3 py-2 text-xs font-bold uppercase tracking-[0.08em] text-cream/85 transition-colors hover:text-terracotta whitespace-nowrap"
            >
              Press Release
            </a>

            <a
              href="#strategi-peso"
              onClick={(event) => {
                event.preventDefault();
                handleSectionLink("strategi-peso");
              }}
              className="px-3 py-2 text-xs font-bold uppercase tracking-[0.08em] text-cream/85 transition-colors hover:text-terracotta whitespace-nowrap"
            >
              Strategi PESO
            </a>
          </nav>

          {/* Right: Utilities + Signature Exo Ape MENU Trigger */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Language Switcher (Desktop) */}
            <div
              className="hidden items-center border border-cream/25 bg-forest p-0.5 lg:flex"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => setLanguage("id")}
                className={cn(
                  "cursor-pointer px-2.5 py-1 text-[11px] font-bold tracking-wide transition-colors",
                  language === "id"
                    ? "bg-terracotta text-cream"
                    : "text-cream/70 hover:text-cream",
                )}
                aria-pressed={language === "id"}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={cn(
                  "cursor-pointer px-2.5 py-1 text-[11px] font-bold tracking-wide transition-colors",
                  language === "en"
                    ? "bg-terracotta text-cream"
                    : "text-cream/70 hover:text-cream",
                )}
                aria-pressed={language === "en"}
              >
                EN
              </button>
            </div>

            {/* Search Trigger */}
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label={copy.nav.openSearch}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-cream/25 bg-transparent text-cream transition-colors hover:border-terracotta hover:bg-terracotta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Search className="h-4 w-4" />
            </button>

            {/* Cart Trigger */}
            <button
              type="button"
              onClick={openCart}
              aria-label={`${copy.nav.openCart} (${itemCount})`}
              className="relative inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-cream/25 bg-transparent text-cream transition-colors hover:border-terracotta hover:bg-terracotta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ShoppingBag className="h-4 w-4" />
              {itemCount > 0 ? (
                <span className="absolute -right-1.5 -top-1.5 inline-flex min-w-[18px] items-center justify-center bg-terracotta px-1 py-0.5 text-[10px] font-bold leading-none text-cream">
                  {itemCount > 99 ? "99+" : itemCount}
                </span>
              ) : null}
            </button>

            {/* Signature Fullscreen Editorial MENU Trigger (Desktop & Mobile) */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Tutup menu" : copy.nav.openMenu}
              aria-expanded={isMobileMenuOpen}
              className={cn(
                "group inline-flex h-9 cursor-pointer items-center gap-2.5 border px-3.5 text-[11px] font-bold uppercase tracking-[0.14em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta",
                isMobileMenuOpen
                  ? "border-terracotta bg-terracotta text-cream"
                  : "border-cream/40 bg-transparent text-cream hover:border-terracotta hover:bg-terracotta",
              )}
            >
              <span className="hidden sm:inline">Menu</span>
              <span
                className="relative flex h-2.5 w-4 flex-col justify-between"
                aria-hidden="true"
              >
                <span
                  className={cn(
                    "block h-[1.5px] w-full bg-current transition-transform duration-300",
                    isMobileMenuOpen && "translate-y-[4px] rotate-45",
                  )}
                />
                <span
                  className={cn(
                    "block h-[1.5px] w-full bg-current transition-transform duration-300",
                    isMobileMenuOpen && "-translate-y-[4px] -rotate-45",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Exo Ape–Inspired Fullscreen Cinematic Menu Overlay */}
      <EditorialMenuOverlay
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        onNavigateSection={handleSectionLink}
      />
    </>
  );
}
