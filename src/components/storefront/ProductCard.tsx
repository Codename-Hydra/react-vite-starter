import { useState, type MouseEvent } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  Plus,
} from "lucide-react";
import { toast } from "sonner";
import type { Product } from "@/types/store";
import { UI_COPY } from "@/data/i18n";
import { useStore } from "@/context/StoreContext";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { PlaceholderVisual } from "@/components/storefront/PlaceholderVisual";
import { cn, formatIdr } from "@/lib/utils";

export interface ProductCardProps {
  product: Product;
  compact?: boolean;
}

export function ProductCard({ product, compact = false }: ProductCardProps) {
  const { language, openQuickView } = useStore();
  const { addItem } = useCart();
  const copy = UI_COPY[language];

  const [colorIndex, setColorIndex] = useState(0);
  const colorCount = product.colorways.length;
  const activeColorway = product.colorways[colorIndex] ?? product.colorways[0];
  const defaultSize = product.sizes[0] ?? "One Size";

  const hasDiscount =
    typeof product.originalPriceIdr === "number" &&
    product.originalPriceIdr > product.priceIdr;

  const computedDiscount =
    product.discountPercent ??
    (hasDiscount && product.originalPriceIdr
      ? Math.round(
          ((product.originalPriceIdr - product.priceIdr) /
            product.originalPriceIdr) *
            100
        )
      : 0);

  const stockLabel =
    product.stockStatus === "limited" ? "STOK TERBATAS" : "READY STOCK";

  const topLeftBadge = product.isLimitedEdition
    ? "EDISI TERBATAS"
    : stockLabel;

  const handleCycleColor = (delta: number, e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setColorIndex((prev) => (prev + delta + colorCount) % colorCount);
  };

  const handleQuickAdd = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (!activeColorway) return;
    addItem(product.id, activeColorway.id, defaultSize, 1);
    toast.success(`${copy.toast.addedTitle}: ${product.name}`, {
      description: `${activeColorway.name} · ${copy.cart.sizeLabel} ${defaultSize}`,
    });
  };

  if (!activeColorway) return null;

  return (
    <article className="group flex h-full flex-col rounded-none border border-border bg-card p-2.5 transition-all duration-300 hover:border-foreground">
      {/* Visual container */}
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-none bg-muted">
        <button
          type="button"
          onClick={() => openQuickView(product)}
          className="block h-full w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={`${copy.newIn.quickView}: ${product.name}`}
        >
          <PlaceholderVisual
            silhouette={product.silhouette}
            bgFrom={activeColorway.bgFrom}
            bgTo={activeColorway.bgTo}
            ink={activeColorway.ink}
            imageUrl={activeColorway.imageUrl ?? product.imageUrl}
            className="transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </button>

        {/* Top-left badge: EDISI TERBATAS or honest stock badge */}
        <span
          className={cn(
            "pointer-events-none absolute left-2 top-2 rounded-none px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em]",
            product.isLimitedEdition
              ? "bg-forest-deep text-cream"
              : product.stockStatus === "limited"
                ? "border border-foreground bg-cream/95 text-foreground"
                : "border border-border bg-cream/95 text-foreground"
          )}
        >
          {topLeftBadge}
        </span>

        {/* Top-right discount pill (subtle & clean, only when discounted) */}
        {computedDiscount > 0 ? (
          <span className="pointer-events-none absolute right-2 top-2 rounded-none bg-terracotta px-2 py-0.5 text-[10px] font-bold tabular-nums tracking-wide text-cream">
            {`-${computedDiscount}%`}
          </span>
        ) : null}

        {/* Mini-carousel arrows for multiple colorways */}
        {colorCount > 1 ? (
          <>
            <button
              type="button"
              onClick={(e) => handleCycleColor(-1, e)}
              aria-label={`Previous colorway for ${product.name}`}
              className="absolute left-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-none border border-border/70 bg-cream/90 text-foreground opacity-0 backdrop-blur-sm transition-opacity hover:bg-cream focus-visible:opacity-100 group-hover:opacity-100"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={(e) => handleCycleColor(1, e)}
              aria-label={`Next colorway for ${product.name}`}
              className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-none border border-border/70 bg-cream/90 text-foreground opacity-0 backdrop-blur-sm transition-opacity hover:bg-cream focus-visible:opacity-100 group-hover:opacity-100"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>

            <div className="pointer-events-none absolute bottom-2.5 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-none bg-cream/75 px-2 py-1 backdrop-blur-sm">
              {product.colorways.map((cw, idx) => (
                <span
                  key={cw.id}
                  className={cn(
                    "h-1 rounded-none transition-all",
                    idx === colorIndex
                      ? "w-4 bg-forest-deep"
                      : "w-1.5 bg-foreground/30"
                  )}
                />
              ))}
            </div>
          </>
        ) : null}

        {/* Hover/focus Quick View + Quick Add overlay */}
        <div className="pointer-events-none absolute inset-x-2.5 bottom-9 flex items-center justify-center gap-2 opacity-0 translate-y-1 transition-all duration-200 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:opacity-100">
          <button
            type="button"
            onClick={() => openQuickView(product)}
            className="inline-flex h-8 items-center gap-1.5 rounded-none border border-border bg-cream/95 px-3 text-[11px] font-semibold uppercase tracking-[0.06em] text-foreground backdrop-blur-sm transition-colors hover:bg-card"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{copy.newIn.quickView}</span>
          </button>
          <button
            type="button"
            onClick={handleQuickAdd}
            className="inline-flex h-8 items-center gap-1 rounded-none bg-forest-deep px-3 text-[11px] font-semibold uppercase tracking-[0.06em] text-cream transition-colors hover:bg-terracotta"
            aria-label={`${copy.newIn.quickAdd}: ${product.name}`}
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{copy.newIn.quickAdd}</span>
          </button>
        </div>
      </div>

      {/* Merchandising info */}
      <div className="flex flex-1 flex-col px-1 pt-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-terracotta">
              {product.category}
            </p>
            {product.isLimitedEdition ? (
              <span
                className={cn(
                  "text-[9px] font-bold uppercase tracking-[0.1em]",
                  product.stockStatus === "limited"
                    ? "text-terracotta"
                    : "text-muted-foreground"
                )}
              >
                {`· ${stockLabel}`}
              </span>
            ) : null}
          </div>
          {typeof product.rating === "number" && typeof product.reviewCount === "number" ? (
            <div className="flex items-center gap-1 text-[11px] text-muted-foreground tabular-nums">
              <span className="font-semibold text-foreground">
                {product.rating.toFixed(1)}
              </span>
              <span>({product.reviewCount})</span>
            </div>
          ) : null}
        </div>

        <button
          type="button"
          onClick={() => openQuickView(product)}
          className="mt-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <h3 className="line-clamp-1 font-display text-base font-bold text-foreground transition-colors group-hover:text-terracotta sm:text-[1.0625rem]">
            {product.name}
          </h3>
        </button>

        {/* Always show short positioning subtitle before price */}
        <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">
          {product.subtitle}
        </p>

        {/* Double-ring circular colorway swatch dots */}
        <div
          className="mt-3 flex items-center gap-2"
          role="radiogroup"
          aria-label={`${product.name} colorways`}
        >
          {product.colorways.map((cw, idx) => {
            const isSelected = idx === colorIndex;
            return (
              <button
                key={cw.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                aria-label={cw.name}
                title={cw.name}
                onClick={() => setColorIndex(idx)}
                className={cn(
                  "flex h-6 w-6 items-center justify-center rounded-full border-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isSelected
                    ? "border-foreground scale-105"
                    : "border-transparent hover:border-border"
                )}
              >
                <span
                  className="h-4 w-4 rounded-full border border-black/10"
                  style={{ backgroundColor: cw.hex }}
                />
              </button>
            );
          })}
        </div>

        {/* Price + Quick Add */}
        <div className="mt-auto pt-4">
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="font-display text-base font-extrabold tabular-nums text-foreground sm:text-lg">
              {formatIdr(product.priceIdr)}
            </span>
            {hasDiscount && product.originalPriceIdr ? (
              <span className="text-xs tabular-nums text-muted-foreground line-through">
                {formatIdr(product.originalPriceIdr)}
              </span>
            ) : null}
          </div>

          <Button
            type="button"
            variant="default"
            size={compact ? "sm" : "default"}
            onClick={handleQuickAdd}
            className="mt-3 w-full rounded-none bg-forest-deep text-cream hover:bg-terracotta"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copy.newIn.quickAdd}</span>
          </Button>
        </div>
      </div>
    </article>
  );
}
