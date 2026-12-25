import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, Search, ShoppingBag, X } from "lucide-react";
import { BRAND_CONFIG, MEGA_MENU_GROUPS } from "@/data/brand";
import { UI_COPY } from "@/data/i18n";
import { useCart } from "@/context/CartContext";
import { useStore } from "@/context/StoreContext";
import type { ProductCategory } from "@/types/store";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

function BrandMark() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      className="shrink-0 text-cream"
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="1.5"
        width="21"
        height="21"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M7 16.5L12 6.5L17 16.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="14.5" r="2" fill="var(--terracotta)" />
    </svg>
  );
}

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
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
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [setIsMobileMenuOpen]);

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

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isMobileMenuOpen]);

  const handleCategoryNavigate = (category: ProductCategory | "all") => {
    setActiveCategory(category);
    setIsMegaOpen(false);
    setIsMobileMenuOpen(false);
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

  const handleSectionLink = (sectionId: string) => {
    setIsMegaOpen(false);
    setIsMobileMenuOpen(false);
    if (sectionId === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    scrollToSection(sectionId);
  };

  const shopLabel = language === "id" ? "Belanja" : "Shop";
  const homeLabel = language === "id" ? "Beranda" : "Home";
  const bestSellersLabel = language === "id" ? "Terlaris" : "Best Sellers";

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 h-[64px] w-full border-b border-cream/10 transition-all duration-300",
          isScrolled
            ? "bg-forest-deep/95 shadow-md backdrop-blur"
            : "bg-forest-deep"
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
            <span className="font-display text-lg font-extrabold uppercase tracking-[0.06em] text-cream">
              {BRAND_CONFIG.name}
            </span>
          </a>

          {/* Center: Desktop Navigation */}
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
              className="px-3.5 py-2 text-xs font-bold uppercase tracking-[0.08em] text-cream/85 transition-colors hover:text-cream"
            >
              {homeLabel}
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
                  "inline-flex items-center gap-1 px-3.5 py-2 text-xs font-bold uppercase tracking-[0.08em] text-cream/85 transition-colors hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isMegaOpen && "text-cream"
                )}
              >
                <span>{shopLabel}</span>
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 text-cream/65 transition-transform duration-200",
                    isMegaOpen && "rotate-180"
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
                            className="font-display text-sm font-bold text-forest-deep transition-colors hover:text-terracotta"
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
                                  className="text-left text-xs font-medium leading-snug text-muted-foreground transition-colors hover:text-foreground"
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
                      <span className="text-xs text-muted-foreground">
                        {BRAND_CONFIG.tagline}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCategoryNavigate("all")}
                        className="rounded-full bg-sand px-4 py-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-terracotta hover:text-cream"
                      >
                        {copy.newIn.allFilter}
                      </button>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>

            <a
              href="#flash-sale"
              onClick={(event) => {
                event.preventDefault();
                handleSectionLink("flash-sale");
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-[0.08em] text-terracotta transition-colors hover:text-cream"
            >
              <span
                className="h-1.5 w-1.5 bg-terracotta"
                aria-hidden="true"
              />
              <span>{copy.nav.flashSale}</span>
            </a>

            <a
              href="#new-in"
              onClick={(event) => {
                event.preventDefault();
                handleSectionLink("new-in");
              }}
              className="px-3.5 py-2 text-xs font-bold uppercase tracking-[0.08em] text-cream/85 transition-colors hover:text-cream"
            >
              {copy.nav.newIn}
            </a>

            <a
              href="#best-sellers"
              onClick={(event) => {
                event.preventDefault();
                handleSectionLink("best-sellers");
              }}
              className="px-3.5 py-2 text-xs font-bold uppercase tracking-[0.08em] text-cream/85 transition-colors hover:text-cream"
            >
              {bestSellersLabel}
            </a>
          </nav>

          {/* Right: Utilities */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Language Pill Switcher (Desktop) */}
            <div
              className="hidden items-center border border-cream/25 bg-forest p-0.5 lg:flex"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => setLanguage("id")}
                className={cn(
                  "px-2.5 py-1 text-[11px] font-bold tracking-wide transition-colors",
                  language === "id"
                    ? "bg-terracotta text-cream"
                    : "text-cream/70 hover:text-cream"
                )}
                aria-pressed={language === "id"}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={cn(
                  "px-2.5 py-1 text-[11px] font-bold tracking-wide transition-colors",
                  language === "en"
                    ? "bg-terracotta text-cream"
                    : "text-cream/70 hover:text-cream"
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
              className="inline-flex h-9 w-9 items-center justify-center border border-cream/25 bg-transparent text-cream transition-colors hover:border-terracotta hover:bg-terracotta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Search className="h-4 w-4" />
            </button>

            {/* Cart Trigger */}
            <button
              type="button"
              onClick={openCart}
              aria-label={`${copy.nav.openCart} (${itemCount})`}
              className="relative inline-flex h-9 w-9 items-center justify-center border border-cream/25 bg-transparent text-cream transition-colors hover:border-terracotta hover:bg-terracotta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ShoppingBag className="h-4 w-4" />
              {itemCount > 0 ? (
                <span className="absolute -right-1.5 -top-1.5 inline-flex min-w-[18px] items-center justify-center bg-terracotta px-1 py-0.5 text-[10px] font-bold leading-none text-cream">
                  {itemCount > 99 ? "99+" : itemCount}
                </span>
              ) : null}
            </button>

            {/* Mobile Menu Trigger */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label={copy.nav.openMenu}
              aria-expanded={isMobileMenuOpen}
              className="inline-flex h-9 w-9 items-center justify-center border border-cream/40 bg-transparent text-cream transition-colors hover:border-terracotta hover:bg-terracotta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Out Navigation Drawer */}
      {isMobileMenuOpen ? (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            className="absolute inset-0 bg-forest-deep/45 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-hidden="true"
          />

          <div className="absolute inset-y-0 right-0 flex w-full max-w-xs flex-col border-l border-border bg-card shadow-2xl">
            <div className="flex h-[72px] items-center justify-between border-b border-border px-5">
              <div className="inline-flex items-center gap-2">
                <BrandMark />
                <span className="font-display text-base font-extrabold tracking-tight text-forest-deep">
                  {BRAND_CONFIG.name}
                </span>
              </div>
              <Button
                variant="icon"
                size="icon"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label={copy.quickView.closeLabel}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-6">
              <nav className="space-y-1" aria-label="Mobile links">
                <button
                  type="button"
                  onClick={() => handleSectionLink("top")}
                  className="flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left font-display text-base font-bold text-foreground transition-colors hover:bg-sand"
                >
                  <span>{homeLabel}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSectionLink("flash-sale")}
                  className="flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left font-display text-base font-bold text-foreground transition-colors hover:bg-sand"
                >
                  <span>{copy.nav.flashSale}</span>
                  <span className="rounded-full bg-terracotta px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-cream">
                    Live
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSectionLink("new-in")}
                  className="flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left font-display text-base font-bold text-foreground transition-colors hover:bg-sand"
                >
                  <span>{copy.nav.newIn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSectionLink("best-sellers")}
                  className="flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left font-display text-base font-bold text-foreground transition-colors hover:bg-sand"
                >
                  <span>{bestSellersLabel}</span>
                </button>
              </nav>

              <div className="mt-6 border-t border-border pt-6">
                <p className="mb-3 px-4 text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                  {shopLabel}
                </p>
                <div className="space-y-1">
                  {MEGA_MENU_GROUPS.map((group) => (
                    <button
                      key={group.category}
                      type="button"
                      onClick={() => handleCategoryNavigate(group.category)}
                      className="flex w-full items-center justify-between rounded-2xl px-4 py-2.5 text-left text-sm font-medium text-foreground transition-colors hover:bg-sand"
                    >
                      <span>{group.title}</span>
                      <span className="text-xs text-muted-foreground">→</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-border bg-sand/60 p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-muted-foreground">
                  {language === "id" ? "Bahasa" : "Language"}
                </span>
                <div
                  className="flex items-center rounded-full border border-border bg-card p-0.5"
                  role="group"
                  aria-label="Mobile language switcher"
                >
                  <button
                    type="button"
                    onClick={() => setLanguage("id")}
                    className={cn(
                      "rounded-full px-3 py-1 text-xs font-bold transition-colors",
                      language === "id"
                        ? "bg-forest-deep text-cream"
                        : "text-muted-foreground"
                    )}
                    aria-pressed={language === "id"}
                  >
                    ID
                  </button>
                  <button
                    type="button"
                    onClick={() => setLanguage("en")}
                    className={cn(
                      "rounded-full px-3 py-1 text-xs font-bold transition-colors",
                      language === "en"
                        ? "bg-forest-deep text-cream"
                        : "text-muted-foreground"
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
      ) : null}
    </>
  );
}
