import { useEffect } from "react";
import { Minus, Plus, ShoppingBag, Trash2, Truck, X } from "lucide-react";
import { toast } from "sonner";
import { getProductById } from "@/data/products";
import { UI_COPY } from "@/data/i18n";
import { useCart } from "@/context/CartContext";
import { useStore } from "@/context/StoreContext";
import { cn, formatIdr } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { PlaceholderVisual } from "@/components/storefront/PlaceholderVisual";

export function CartDrawer() {
  const { language } = useStore();
  const {
    items,
    itemCount,
    subtotalIdr,
    remainingForFreeShipping,
    freeShippingProgress,
    isOpen,
    removeItem,
    updateQuantity,
    clearCart,
    closeCart,
  } = useCart();

  const copy = UI_COPY[language];
  const freeShippingUnlocked = remainingForFreeShipping === 0;

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeCart();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  const handleBrowseCollection = () => {
    closeCart();
    const target = document.getElementById("new-in");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleCheckout = () => {
    if (items.length === 0) return;
    toast.success(copy.cart.checkoutSuccess, {
      description: `${itemCount} ${copy.newIn.showingCount} · ${formatIdr(subtotalIdr)}`,
    });
    clearCart();
    closeCart();
  };

  const handleClear = () => {
    clearCart();
    toast(copy.toast.removedTitle, {
      description: copy.cart.emptyTitle,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={copy.cart.title}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-forest-deep/45 backdrop-blur-sm"
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Slide-out Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-border bg-card shadow-2xl">
        {/* Header */}
        <div className="flex h-[72px] items-center justify-between border-b border-border px-6">
          <div className="flex items-center gap-2.5">
            <h2 className="font-display text-lg font-bold text-forest-deep">
              {copy.cart.title}
            </h2>
            <span className="inline-flex min-w-[24px] items-center justify-center rounded-full bg-sand px-2 py-0.5 text-xs font-bold text-foreground">
              {itemCount}
            </span>
          </div>
          <Button
            variant="icon"
            size="icon"
            onClick={closeCart}
            aria-label={copy.quickView.closeLabel}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Free Shipping Progress Bar */}
        <div className="border-b border-border bg-cream/70 px-6 py-4">
          <div className="mb-2 flex items-center gap-2 text-xs font-medium text-foreground">
            <Truck
              className={cn(
                "h-4 w-4 shrink-0",
                freeShippingUnlocked ? "text-forest" : "text-terracotta"
              )}
              aria-hidden="true"
            />
            <span>
              {freeShippingUnlocked
                ? copy.cart.freeShippingUnlocked
                : copy.cart.freeShippingRemaining.replace(
                    "{amount}",
                    formatIdr(remainingForFreeShipping)
                  )}
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-sand">
            <div
              className={cn(
                "h-full rounded-full transition-all duration-500",
                freeShippingUnlocked ? "bg-forest" : "bg-terracotta"
              )}
              style={{ width: `${freeShippingProgress}%` }}
              role="progressbar"
              aria-valuenow={freeShippingProgress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Free shipping progress"
            />
          </div>
        </div>

        {/* Cart Items or Empty State */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-sand text-forest-deep">
                <ShoppingBag className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-bold text-foreground">
                {copy.cart.emptyTitle}
              </h3>
              <p className="mt-2 max-w-[260px] text-sm leading-relaxed text-muted-foreground">
                {copy.cart.emptyBody}
              </p>
              <Button
                className="mt-6"
                onClick={handleBrowseCollection}
              >
                {copy.cart.continueShopping}
              </Button>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                const colorway =
                  product.colorways.find((cw) => cw.id === item.colorwayId) ??
                  product.colorways[0];
                if (!colorway) return null;
                const lineSubtotal = product.priceIdr * item.quantity;

                return (
                  <li
                    key={`${item.productId}-${item.colorwayId}-${item.size}`}
                    className="flex gap-4 rounded-2xl border border-border bg-cream/50 p-3"
                  >
                    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-border/60">
                      <PlaceholderVisual
                        silhouette={product.silhouette}
                        bgFrom={colorway.bgFrom}
                        bgTo={colorway.bgTo}
                        ink={colorway.ink}
                        imageUrl={colorway.imageUrl ?? product.imageUrl}
                      />
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="truncate font-display text-sm font-bold text-foreground">
                            {product.name}
                          </h3>
                          <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                            <span className="inline-flex items-center gap-1.5">
                              <span
                                className="h-2.5 w-2.5 rounded-full border border-foreground/20"
                                style={{ backgroundColor: colorway.hex }}
                                aria-hidden="true"
                              />
                              <span>{colorway.name}</span>
                            </span>
                            <span className="rounded-full bg-sand px-2 py-0.5 text-[10px] font-bold text-foreground">
                              {copy.cart.sizeLabel} {item.size}
                            </span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            removeItem(item.productId, item.colorwayId, item.size);
                            toast(copy.toast.removedTitle, {
                              description: product.name,
                            });
                          }}
                          aria-label={`${copy.cart.remove} ${product.name}`}
                          className="rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-sand hover:text-destructive"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-2">
                        {/* Quantity Stepper */}
                        <div className="inline-flex items-center rounded-full border border-border bg-card p-0.5">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.productId,
                                item.colorwayId,
                                item.size,
                                item.quantity - 1
                              )
                            }
                            aria-label={`Decrease quantity of ${product.name}`}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-full text-foreground transition-colors hover:bg-sand"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span
                            className="min-w-[26px] text-center text-xs font-bold text-foreground"
                            aria-live="polite"
                          >
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.productId,
                                item.colorwayId,
                                item.size,
                                item.quantity + 1
                              )
                            }
                            aria-label={`Increase quantity of ${product.name}`}
                            className="inline-flex h-7 w-7 items-center justify-center rounded-full text-foreground transition-colors hover:bg-sand"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <span className="text-sm font-bold text-forest-deep">
                          {formatIdr(lineSubtotal)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 ? (
          <div className="border-t border-border bg-cream/80 px-6 py-5">
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-medium text-muted-foreground">
                {copy.cart.subtotal}
              </span>
              <span className="font-display text-xl font-extrabold text-forest-deep">
                {formatIdr(subtotalIdr)}
              </span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              {copy.cart.shippingNote}
            </p>
            <div className="mt-4 flex items-center gap-2.5">
              <Button
                variant="terracotta"
                className="flex-1"
                onClick={handleCheckout}
              >
                {copy.cart.checkout}
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="h-11 px-4"
                onClick={handleClear}
              >
                {copy.cart.clearAll}
              </Button>
            </div>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
