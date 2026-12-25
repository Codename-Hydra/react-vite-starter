import { useEffect, useState } from "react";
import {
  Check,
  RefreshCw,
  ShieldCheck,
  Star,
  Truck,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { UI_COPY } from "@/data/i18n";
import { useStore } from "@/context/StoreContext";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { PlaceholderVisual } from "@/components/storefront/PlaceholderVisual";
import { cn, formatIdr } from "@/lib/utils";

export function QuickViewModal() {
  const { language, quickViewProduct, closeQuickView } = useStore();
  const { addItem, openCart } = useCart();
  const copy = UI_COPY[language];

  const [selectedColorId, setSelectedColorId] = useState<string>("");
  const [selectedSize, setSelectedSize] = useState<string>("");

  useEffect(() => {
    if (!quickViewProduct) return;
    setSelectedColorId(quickViewProduct.colorways[0]?.id ?? "");
    setSelectedSize(quickViewProduct.sizes[0] ?? "One Size");
  }, [quickViewProduct]);

  useEffect(() => {
    if (!quickViewProduct) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeQuickView();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [quickViewProduct, closeQuickView]);

  if (!quickViewProduct) return null;

  const activeColorway =
    quickViewProduct.colorways.find((cw) => cw.id === selectedColorId) ??
    quickViewProduct.colorways[0];

  if (!activeColorway) return null;

  const activeSize = selectedSize || quickViewProduct.sizes[0] || "One Size";

  const hasDiscount =
    typeof quickViewProduct.originalPriceIdr === "number" &&
    quickViewProduct.originalPriceIdr > quickViewProduct.priceIdr;

  const handleAddToCart = () => {
    addItem(quickViewProduct.id, activeColorway.id, activeSize, 1);
    toast.success(`${copy.quickView.addedToBag}: ${quickViewProduct.name}`, {
      description: `${activeColorway.name} · ${copy.cart.sizeLabel} ${activeSize}`,
    });
    closeQuickView();
    openCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label={copy.quickView.closeLabel}
        onClick={closeQuickView}
        className="fixed inset-0 bg-forest-deep/55 backdrop-blur-sm transition-opacity"
      />

      {/* Modal panel */}
      <div className="relative z-10 grid max-h-[92vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-[28px] border border-border bg-card shadow-2xl md:grid-cols-2 md:overflow-hidden">
        {/* Close button */}
        <Button
          type="button"
          variant="icon"
          size="icon"
          onClick={closeQuickView}
          aria-label={copy.quickView.closeLabel}
          className="absolute right-4 top-4 z-20 rounded-full shadow-sm"
        >
          <X className="h-4 w-4" />
        </Button>

        {/* Left: visual showcase */}
        <div className="relative min-h-[290px] bg-sand md:min-h-[520px]">
          <PlaceholderVisual
            silhouette={quickViewProduct.silhouette}
            bgFrom={activeColorway.bgFrom}
            bgTo={activeColorway.bgTo}
            ink={activeColorway.ink}
            label={activeColorway.name}
            imageUrl={activeColorway.imageUrl ?? quickViewProduct.imageUrl}
            className="h-full min-h-[290px] md:min-h-[520px]"
          />

          <div className="absolute left-4 top-4 flex flex-wrap gap-1.5">
            {quickViewProduct.badges.map((badge) => (
              <span
                key={badge}
                className="rounded-full bg-cream/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-foreground shadow-sm backdrop-blur-sm"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>

        {/* Right: product details & controls */}
        <div className="flex flex-col p-6 sm:p-8 md:max-h-[92vh] md:overflow-y-auto">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-terracotta">
            {quickViewProduct.category}
          </p>

          <h2
            id="quick-view-title"
            className="mt-1.5 pr-10 font-display text-2xl font-extrabold leading-tight text-foreground sm:text-3xl"
          >
            {quickViewProduct.name}
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            {quickViewProduct.subtitle}
          </p>

          <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
            <div className="flex items-center gap-0.5" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                  key={idx}
                  className={cn(
                    "h-3.5 w-3.5",
                    idx < Math.round(quickViewProduct.rating)
                      ? "fill-terracotta text-terracotta"
                      : "text-border"
                  )}
                />
              ))}
            </div>
            <span className="font-bold text-foreground tabular-nums">
              {quickViewProduct.rating.toFixed(1)}
            </span>
            <span>
              ({quickViewProduct.reviewCount} {copy.quickView.reviewsLabel})
            </span>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <span className="font-display text-2xl font-extrabold tabular-nums text-foreground">
              {formatIdr(quickViewProduct.priceIdr)}
            </span>
            {hasDiscount && quickViewProduct.originalPriceIdr ? (
              <>
                <span className="text-sm tabular-nums text-muted-foreground line-through">
                  {formatIdr(quickViewProduct.originalPriceIdr)}
                </span>
                {quickViewProduct.discountPercent ? (
                  <span className="rounded-full bg-terracotta px-2.5 py-0.5 text-[11px] font-bold text-cream tabular-nums">
                    {`-${quickViewProduct.discountPercent}%`}
                  </span>
                ) : null}
              </>
            ) : null}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            {quickViewProduct.description}
          </p>

          {/* Colorway selector */}
          <div className="mt-6">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold uppercase tracking-[0.14em] text-foreground">
                {copy.quickView.selectColor}
              </span>
              <span className="font-medium text-muted-foreground">
                {activeColorway.name}
              </span>
            </div>
            <div className="mt-2.5 flex items-center gap-2.5" role="radiogroup" aria-label={copy.quickView.selectColor}>
              {quickViewProduct.colorways.map((cw) => {
                const isSelected = cw.id === activeColorway.id;
                return (
                  <button
                    key={cw.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    aria-label={cw.name}
                    title={cw.name}
                    onClick={() => setSelectedColorId(cw.id)}
                    className={cn(
                      "flex h-9 w-9 items-center justify-center rounded-full border-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      isSelected
                        ? "border-foreground scale-105"
                        : "border-transparent hover:border-border"
                    )}
                  >
                    <span
                      className="h-6 w-6 rounded-full border border-black/15"
                      style={{ backgroundColor: cw.hex }}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size selector */}
          <div className="mt-5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold uppercase tracking-[0.14em] text-foreground">
                {copy.quickView.selectSize}
              </span>
              <span className="text-muted-foreground">
                {copy.quickView.sizeGuide}
              </span>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2" role="radiogroup" aria-label={copy.quickView.selectSize}>
              {quickViewProduct.sizes.map((size) => {
                const isSelected = size === activeSize;
                return (
                  <button
                    key={size}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      "min-w-[44px] rounded-full px-4 py-2 text-xs font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      isSelected
                        ? "bg-forest-deep text-cream shadow-sm"
                        : "border border-border bg-cream text-foreground hover:bg-sand"
                    )}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Add to Bag button */}
          <Button
            type="button"
            variant="default"
            size="lg"
            onClick={handleAddToCart}
            className="mt-6 w-full"
          >
            <Check className="h-4 w-4" aria-hidden="true" />
            <span>
              {`${copy.quickView.addToBag} — ${formatIdr(quickViewProduct.priceIdr)}`}
            </span>
          </Button>

          {/* Craft perks */}
          <div className="mt-5 grid grid-cols-1 gap-2.5 border-t border-border pt-5 sm:grid-cols-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sand text-forest-deep">
                <Truck className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-xs font-medium text-foreground">
                {copy.quickView.shippingPerk}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sand text-forest-deep">
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-xs font-medium text-foreground">
                {copy.quickView.exchangePerk}
              </span>
            </div>
          </div>

          {/* Material & feature chips */}
          <div className="mt-5">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-foreground">
              {copy.quickView.featuresTitle}
            </p>
            <ul className="mt-2.5 space-y-2">
              {quickViewProduct.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-xs text-muted-foreground">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sand text-forest">
                    <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                  </span>
                  <span className="leading-relaxed">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
