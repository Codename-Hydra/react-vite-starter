import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Search, X } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { UI_COPY } from "@/data/i18n";
import { useStore, type CategoryFilter } from "@/context/StoreContext";
import { cn, formatIdr } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { PlaceholderVisual } from "@/components/storefront/PlaceholderVisual";

const POPULAR_TERMS = ["canvas", "hoodie", "sling", "cap", "chino"];

export function SearchDrawer() {
  const {
    language,
    searchQuery,
    setSearchQuery,
    isSearchOpen,
    setIsSearchOpen,
    openQuickView,
  } = useStore();
  const copy = UI_COPY[language];

  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("all");
  const inputRef = useRef<HTMLInputElement>(null);

  const categoryChips: { id: CategoryFilter; label: string }[] = useMemo(
    () => [
      { id: "all", label: copy.nav.all },
      { id: "tops", label: copy.nav.tops },
      { id: "bottoms", label: copy.nav.bottoms },
      { id: "footwear", label: copy.nav.footwear },
      { id: "bags", label: copy.nav.bags },
      { id: "accessories", label: copy.nav.accessories },
    ],
    [copy.nav]
  );

  useEffect(() => {
    if (!isSearchOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 40);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isSearchOpen, setIsSearchOpen]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      if (selectedCategory !== "all" && product.category !== selectedCategory) {
        return false;
      }
      if (!query) return true;
      const haystack = [
        product.name,
        product.subtitle,
        product.category,
        product.description,
        ...product.badges,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    });
  }, [searchQuery, selectedCategory]);

  if (!isSearchOpen) return null;

  const handleClose = () => {
    setIsSearchOpen(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label={copy.search.title}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-forest-deep/45 backdrop-blur-sm"
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Top Slide Panel */}
      <div className="relative z-10 max-h-[88vh] w-full overflow-hidden rounded-b-3xl border-b border-border bg-card shadow-2xl">
        <div className="mx-auto flex max-w-5xl flex-col px-5 pb-6 pt-5 sm:px-8 sm:pt-7">
          {/* Header Row */}
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 className="font-display text-lg font-bold text-forest-deep sm:text-xl">
              {copy.search.title}
            </h2>
            <Button
              variant="icon"
              size="icon"
              onClick={handleClose}
              aria-label={copy.search.closeLabel}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Search Input */}
          <div className="relative flex items-center">
            <Search
              className="pointer-events-none absolute left-4 h-4 w-4 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder={copy.search.placeholder}
              aria-label={copy.search.placeholder}
              className="h-12 w-full rounded-full border border-border bg-cream pl-11 pr-11 text-sm text-foreground placeholder:text-muted-foreground focus:border-forest focus:outline-none focus:ring-2 focus:ring-ring/30"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  inputRef.current?.focus();
                }}
                aria-label="Clear search query"
                className="absolute right-3 inline-flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-sand hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </div>

          {/* Quick Category Chips */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {categoryChips.map((chip) => {
              const isActive = selectedCategory === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => setSelectedCategory(chip.id)}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors",
                    isActive
                      ? "bg-forest-deep text-cream"
                      : "border border-border bg-sand/70 text-foreground hover:bg-sand"
                  )}
                  aria-pressed={isActive}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>

          {/* Popular Suggestions when query empty */}
          {!searchQuery.trim() ? (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                {copy.search.popularLabel}:
              </span>
              {POPULAR_TERMS.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setSearchQuery(term)}
                  className="rounded-full bg-cream px-2.5 py-1 text-xs font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:bg-sand hover:decoration-terracotta"
                >
                  {term}
                </button>
              ))}
            </div>
          ) : null}

          {/* Result Count */}
          <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
            <span>
              <strong className="font-semibold text-foreground">
                {filteredProducts.length}
              </strong>{" "}
              {copy.search.resultsLabel}
            </span>
            {selectedCategory !== "all" || searchQuery ? (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                  inputRef.current?.focus();
                }}
                className="font-semibold text-terracotta hover:underline"
              >
                {copy.newIn.clearFilters}
              </button>
            ) : null}
          </div>

          {/* Results Grid */}
          <div className="mt-3 max-h-[48vh] overflow-y-auto pr-1">
            {filteredProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-3xl bg-cream px-6 py-12 text-center">
                <Search className="mb-3 h-7 w-7 text-muted-foreground/60" />
                <p className="text-sm font-medium text-foreground">
                  {copy.search.noResults}
                </p>
              </div>
            ) : (
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {filteredProducts.map((product) => {
                  const leadSwatch = product.colorways[0];
                  if (!leadSwatch) return null;
                  return (
                    <li key={product.id}>
                      <button
                        type="button"
                        onClick={() => {
                          openQuickView(product);
                          handleClose();
                        }}
                        className="group flex w-full items-center gap-3.5 rounded-2xl border border-border bg-cream/60 p-2.5 text-left transition-all hover:border-forest/40 hover:bg-sand/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-border/60">
                          <PlaceholderVisual
                            silhouette={product.silhouette}
                            bgFrom={leadSwatch.bgFrom}
                            bgTo={leadSwatch.bgTo}
                            ink={leadSwatch.ink}
                            imageUrl={leadSwatch.imageUrl ?? product.imageUrl}
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-terracotta">
                            {product.category}
                          </p>
                          <p className="truncate font-display text-sm font-bold text-foreground">
                            {product.name}
                          </p>
                          <div className="mt-0.5 flex items-center gap-2">
                            <span className="text-xs font-bold text-forest-deep">
                              {formatIdr(product.priceIdr)}
                            </span>
                            {product.originalPriceIdr ? (
                              <span className="text-[11px] text-muted-foreground line-through">
                                {formatIdr(product.originalPriceIdr)}
                              </span>
                            ) : null}
                          </div>
                        </div>
                        <ArrowUpRight className="mr-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-forest-deep" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
