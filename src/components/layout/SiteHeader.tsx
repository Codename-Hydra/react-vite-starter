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
                  "inline-flex cursor-pointer items-center gap-1 px-3.5 py-2 text-xs font-bold uppercase tracking-[0.08em] text-cream/85 transition-colors hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isMegaOpen && "text-cream"
                )}
              >
                <span>{copy.nav.shop}</span>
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
                            className="cursor-pointer font-display text-sm font-bold uppercase tracking-wide text-forest-deep transition-colors hover:text-terracotta"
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
              href="#flash-sale"
              onClick={(event) => {
                event.preventDefault();
                handleSectionLink("flash-sale");
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-[0.08em] text-terracotta transition-colors hover:text-cream"
            >
              <span className="h-1.5 w-1.5 bg-terracotta" aria-hidden="true" />
              <span>{copy.nav.flashSale}</span>
            </a>

            <a
              href="#brand-story"
              onClick={(event) => {
                event.preventDefault();
                handleSectionLink("brand-story");
              }}
              className="px-3.5 py-2 text-xs font-bold uppercase tracking-[0.08em] text-cream/85 transition-colors hover:text-cream"
            >
              {copy.nav.brandStory}
            </a>

            <a
              href="#offline-stores"
              onClick={(event) => {
                event.preventDefault();
                handleSectionLink("offline-stores");
              }}
              className="px-3.5 py-2 text-xs font-bold uppercase tracking-[0.08em] text-cream/85 transition-colors hover:text-cream"
            >
              {copy.nav.stores}
            </a>

            <a
              href="#press-release"
              onClick={(event) => {
                event.preventDefault();
                handleSectionLink("press-release");
              }}
              className="px-2.5 py-2 text-xs font-bold uppercase tracking-[0.06em] text-cream/85 transition-colors hover:text-terracotta whitespace-nowrap"
            >
              Press Release
            </a>

            <a
              href="#strategi-peso"
              onClick={(event) => {
                event.preventDefault();
                handleSectionLink("strategi-peso");
              }}
              className="px-2.5 py-2 text-xs font-bold uppercase tracking-[0.06em] text-cream/85 transition-colors hover:text-terracotta whitespace-nowrap"
            >
              Strategi PESO
            </a>
          </nav>

          {/* Right: Utilities */}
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
                  "cursor-pointer px-2.5 py-1 text-[11px] font-bold tracking-wide transition-colors",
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

            {/* Mobile Menu Trigger */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label={copy.nav.openMenu}
              aria-expanded={isMobileMenuOpen}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-cream/40 bg-transparent text-cream transition-colors hover:border-terracotta hover:bg-terracotta focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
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
            className="absolute inset-0 bg-forest-deep/55 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-hidden="true"
          />

          <div className="absolute inset-y-0 right-0 flex w-full max-w-xs flex-col border-l border-border bg-card shadow-2xl">
            <div className="flex h-[64px] items-center justify-between border-b border-cream/10 bg-forest-deep px-5">
              <BrandMark />
              <Button
                variant="outlineLight"
                size="icon-sm"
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
                  className="flex w-full cursor-pointer items-center justify-between px-3 py-3 text-left font-display text-sm font-bold uppercase tracking-[0.06em] text-foreground transition-colors hover:bg-sand"
                >
                  <span>{copy.nav.home}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSectionLink("flash-sale")}
                  className="flex w-full cursor-pointer items-center justify-between px-3 py-3 text-left font-display text-sm font-bold uppercase tracking-[0.06em] text-foreground transition-colors hover:bg-sand"
                >
                  <span>{copy.nav.flashSale}</span>
                  <span className="bg-olive px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-cream">
                    Promo
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSectionLink("brand-story")}
                  className="flex w-full cursor-pointer items-center justify-between px-3 py-3 text-left font-display text-sm font-bold uppercase tracking-[0.06em] text-foreground transition-colors hover:bg-sand"
                >
                  <span>{copy.nav.brandStory}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSectionLink("offline-stores")}
                  className="flex w-full cursor-pointer items-center justify-between px-3 py-3 text-left font-display text-sm font-bold uppercase tracking-[0.06em] text-foreground transition-colors hover:bg-sand"
                >
                  <span>{copy.nav.stores}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSectionLink("press-release")}
                  className="flex w-full cursor-pointer items-center justify-between px-3 py-3 text-left font-display text-sm font-bold uppercase tracking-[0.06em] text-foreground transition-colors hover:bg-sand"
                >
                  <span>Press Release</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSectionLink("strategi-peso")}
                  className="flex w-full cursor-pointer items-center justify-between px-3 py-3 text-left font-display text-sm font-bold uppercase tracking-[0.06em] text-foreground transition-colors hover:bg-sand"
                >
                  <span>Strategi PESO</span>
                </button>
                <a
                  href="/press"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex w-full items-center justify-between px-3 py-3 text-left font-display text-sm font-bold uppercase tracking-[0.06em] text-terracotta transition-colors hover:bg-sand"
                >
                  <span>Blog / Press</span>
                </a>
              </nav>

              <div className="mt-6 border-t border-border pt-6">
                <p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                  {copy.nav.shop}
                </p>
                <div className="space-y-1">
                  {MEGA_MENU_GROUPS.map((group) => (
                    <button
                      key={group.category}
                      type="button"
                      onClick={() => handleCategoryNavigate(group.category)}
                      className="flex w-full cursor-pointer items-center justify-between px-3 py-2.5 text-left text-sm font-medium text-foreground transition-colors hover:bg-sand"
                    >
                      <span>{group.title}</span>
                      <span className="text-xs text-muted-foreground">→</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-border bg-sand p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-[0.1em] text-muted-foreground">
                  {language === "id" ? "Bahasa" : "Language"}
                </span>
                <div
                  className="flex items-center border border-border bg-card p-0.5"
                  role="group"
                  aria-label="Mobile language switcher"
                >
                  <button
                    type="button"
                    onClick={() => setLanguage("id")}
                    className={cn(
                      "cursor-pointer px-3 py-1 text-xs font-bold transition-colors",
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
                      "cursor-pointer px-3 py-1 text-xs font-bold transition-colors",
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
