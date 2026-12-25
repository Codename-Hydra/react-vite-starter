import { useEffect, useState } from "react";
import { Clock, Zap } from "lucide-react";
import { BRAND_CONFIG } from "@/data/brand";
import { PRODUCTS } from "@/data/products";
import { UI_COPY } from "@/data/i18n";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/storefront/ProductCard";

function formatCountdown(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  return [hours, minutes, seconds]
    .map((unit) => String(unit).padStart(2, "0"))
    .join(":");
}

export function FlashSaleSection() {
  const { language } = useStore();
  const copy = UI_COPY[language];

  const [remainingSeconds, setRemainingSeconds] = useState(
    () => BRAND_CONFIG.flashSaleHoursFromLoad * 3600
  );

  const isExpired = remainingSeconds <= 0;

  useEffect(() => {
    if (isExpired) return;
    const id = window.setInterval(() => {
      setRemainingSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [isExpired]);

  const flashProducts = PRODUCTS.filter((product) => product.isFlashSale);

  return (
    <section
      id="flash-sale"
      className="border-t border-border bg-sand py-16 lg:py-24"
    >
      <div className="container">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-terracotta">
              <Zap className="h-3.5 w-3.5 fill-terracotta" aria-hidden="true" />
              <span>{copy.flashSale.eyebrow}</span>
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              {copy.flashSale.title}
            </h2>
            <p className="mt-3 max-w-xl text-sm text-muted-foreground sm:text-base">
              {copy.flashSale.subtitle}
            </p>
          </div>

          {isExpired ? (
            <div className="inline-flex self-start items-center gap-2 rounded-none border border-terracotta/40 bg-card px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-terracotta sm:self-auto">
              <Clock className="h-4 w-4" aria-hidden="true" />
              <span>
                {language === "id"
                  ? "Promo berikutnya segera hadir"
                  : "Next drop soon"}
              </span>
            </div>
          ) : (
            <div
              className="inline-flex self-start items-center gap-2.5 rounded-none border border-forest-deep bg-forest-deep px-4 py-2.5 text-cream tabular-nums sm:self-auto"
              aria-live="polite"
            >
              <Clock className="h-4 w-4 text-kraft" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-cream/75">
                {copy.flashSale.endsIn}
              </span>
              <span className="font-display text-base font-extrabold tracking-wider">
                {formatCountdown(remainingSeconds)}
              </span>
            </div>
          )}
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {flashProducts.map((product) => (
            <ProductCard key={product.id} product={product} compact />
          ))}
        </div>
      </div>
    </section>
  );
}
