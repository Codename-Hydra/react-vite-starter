import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { SOCIAL_PROOF_ENTRIES } from "@/data/brand";
import { getProductById } from "@/data/products";
import { UI_COPY } from "@/data/i18n";
import { useStore } from "@/context/StoreContext";
import { PlaceholderVisual } from "@/components/storefront/PlaceholderVisual";

const ROTATION_MS = 12000;
const SHOW_AFTER_SCROLL_Y = 380;

export function SocialProofToast() {
  const { language, openQuickView } = useStore();
  const copy = UI_COPY[language];

  const [isDismissed, setIsDismissed] = useState(false);
  const [hasScrolledPastHero, setHasScrolledPastHero] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setHasScrolledPastHero(window.scrollY > SHOW_AFTER_SCROLL_Y);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (isDismissed || !hasScrolledPastHero || SOCIAL_PROOF_ENTRIES.length <= 1) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % SOCIAL_PROOF_ENTRIES.length);
    }, ROTATION_MS);
    return () => window.clearInterval(id);
  }, [isDismissed, hasScrolledPastHero]);

  if (isDismissed || !hasScrolledPastHero) return null;

  const entry = SOCIAL_PROOF_ENTRIES[index] ?? SOCIAL_PROOF_ENTRIES[0];
  if (!entry) return null;
  const product = getProductById(entry.productId);
  if (!product) return null;

  const colorway = product.colorways[0];
  if (!colorway) return null;

  return (
    <aside
      aria-live="polite"
      className="fixed bottom-5 left-5 z-30 hidden w-[320px] items-center gap-3 border border-border bg-card/95 p-3 shadow-lg backdrop-blur-md sm:flex"
    >
      <button
        type="button"
        onClick={() => openQuickView(product)}
        className="h-14 w-14 shrink-0 overflow-hidden border border-border/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-label={`${copy.toast.socialProofView}: ${product.name}`}
      >
        <PlaceholderVisual
          silhouette={product.silhouette}
          bgFrom={colorway.bgFrom}
          bgTo={colorway.bgTo}
          ink={colorway.ink}
          imageUrl={colorway.imageUrl ?? product.imageUrl}
        />
      </button>

      <div className="min-w-0 flex-1 pr-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-terracotta">
          Recently purchased
        </p>
        <p className="truncate text-xs text-muted-foreground">
          <span className="font-semibold text-foreground">{entry.customer}</span>{" "}
          {copy.toast.socialProofPrefix} {entry.city}
        </p>
        <button
          type="button"
          onClick={() => openQuickView(product)}
          className="mt-0.5 block max-w-full truncate text-left font-display text-xs font-bold text-foreground underline-offset-2 hover:text-terracotta hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {product.name}
        </button>
        <p className="mt-0.5 text-[10px] text-muted-foreground/80">
          {entry.timeAgo}
        </p>
      </div>

      <button
        type="button"
        onClick={() => setIsDismissed(true)}
        aria-label="Dismiss recent purchase notification"
        className="absolute right-2.5 top-2.5 flex h-6 w-6 items-center justify-center text-muted-foreground transition-colors hover:bg-sand hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </aside>
  );
}
