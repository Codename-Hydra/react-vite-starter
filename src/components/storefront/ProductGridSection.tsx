import { RotateCcw } from "lucide-react";
import type { Product } from "@/types/store";
import { UI_COPY } from "@/data/i18n";
import { useStore, type CategoryFilter } from "@/context/StoreContext";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/storefront/ProductCard";
import { cn } from "@/lib/utils";

export interface ProductGridSectionProps {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  products: Product[];
  bgClass?: string;
  showCategoryFilter?: boolean;
}

const FILTER_ORDER: CategoryFilter[] = [
  "all",
  "tops",
  "bottoms",
  "footwear",
  "bags",
  "accessories",
];

export function ProductGridSection({
  id,
  eyebrow,
  title,
  subtitle,
  products,
  bgClass = "bg-cream",
  showCategoryFilter = false,
}: ProductGridSectionProps) {
  const { language, activeCategory, setActiveCategory } = useStore();
  const copy = UI_COPY[language];

  const getCategoryLabel = (cat: CategoryFilter): string => {
    switch (cat) {
      case "all":
        return copy.nav.all;
      case "tops":
        return copy.nav.tops;
      case "bottoms":
        return copy.nav.bottoms;
      case "footwear":
        return copy.nav.footwear;
      case "bags":
        return copy.nav.bags;
      case "accessories":
        return copy.nav.accessories;
    }
  };

  return (
    <section id={id} className={cn(bgClass, "py-20 lg:py-28")}>
      <div className="container">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-terracotta">
              {eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
              {title}
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
              {subtitle}
            </p>
          </div>

          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
            {`${products.length} ${copy.newIn.showingCount}`}
          </p>
        </div>

        {showCategoryFilter ? (
          <div
            className="scrollbar-none mt-8 flex items-center gap-2 overflow-x-auto pb-1"
            role="tablist"
            aria-label="Filter catalog by category"
          >
            {FILTER_ORDER.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    "whitespace-nowrap rounded-full px-5 py-2 text-xs font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-sm",
                    isActive
                      ? "bg-forest-deep text-cream shadow-sm"
                      : "border border-border bg-card text-foreground hover:bg-sand"
                  )}
                >
                  {getCategoryLabel(category)}
                </button>
              );
            })}
          </div>
        ) : null}

        {products.length === 0 ? (
          <div className="mt-10 flex flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-card/60 px-6 py-16 text-center">
            <p className="font-display text-lg font-bold text-foreground">
              {copy.newIn.emptyState}
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="mt-5"
              onClick={() => setActiveCategory("all")}
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.newIn.clearFilters}</span>
            </Button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
