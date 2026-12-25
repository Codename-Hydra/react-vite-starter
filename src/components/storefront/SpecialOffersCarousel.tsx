import { useRef } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { SPECIAL_OFFERS } from "@/data/brand";
import { UI_COPY } from "@/data/i18n";
import { useStore } from "@/context/StoreContext";
import { Button } from "@/components/ui/button";
import { PlaceholderVisual } from "@/components/storefront/PlaceholderVisual";
import { cn } from "@/lib/utils";
import type { SpecialOffer } from "@/types/store";

function getOfferPalette(offer: SpecialOffer): {
  bgFrom: string;
  bgTo: string;
  ink: string;
} {
  if (offer.bgClass.includes("forest")) {
    return { bgFrom: "#242424", bgTo: "#101010", ink: "#ebe9e2" };
  }
  if (offer.bgClass.includes("terracotta")) {
    return { bgFrom: "#c7744c", bgTo: "#9f502d", ink: "#faf5eb" };
  }
  return { bgFrom: "#f4f2ec", bgTo: "#e4e0d6", ink: "#181818" };
}

export function SpecialOffersCarousel() {
  const { language, setActiveCategory } = useStore();
  const copy = UI_COPY[language];
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = (direction: "prev" | "next") => {
    const el = scrollRef.current;
    if (!el) return;
    const distance = Math.max(320, el.clientWidth * 0.72);
    el.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: "smooth",
    });
  };

  const handleOfferClick = (offer: SpecialOffer) => {
    setActiveCategory(offer.category);
    document.getElementById("new-in")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="bg-cream py-16 lg:py-24">
      <div className="container">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-terracotta">
              {copy.offers.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
              {copy.offers.title}
            </h2>
            <p className="mt-2.5 max-w-xl text-sm text-muted-foreground sm:text-base">
              {copy.offers.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="icon"
              size="icon"
              className="rounded-none"
              onClick={() => handleScroll("prev")}
              aria-label="Scroll offers left"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              type="button"
              variant="icon"
              size="icon"
              className="rounded-none"
              onClick={() => handleScroll("next")}
              aria-label="Scroll offers right"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="scrollbar-none mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0"
        >
          {SPECIAL_OFFERS.map((offer) => {
            const palette = getOfferPalette(offer);
            const isLightCard =
              offer.textClass.includes("charcoal") ||
              offer.textClass.includes("foreground");

            return (
              <article
                key={offer.id}
                className={cn(
                  "relative flex min-h-[260px] w-[86%] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-none border border-border p-7 transition-all duration-300 hover:-translate-y-1 hover:border-foreground sm:w-[60%] lg:w-auto",
                  offer.bgClass,
                  offer.textClass
                )}
              >
                {/* Subtle vector artwork positioned on the right */}
                <div className="pointer-events-none absolute -bottom-8 -right-8 h-52 w-52 opacity-20">
                  <PlaceholderVisual
                    silhouette={offer.silhouette}
                    bgFrom={palette.bgFrom}
                    bgTo={palette.bgTo}
                    ink={palette.ink}
                    className="rounded-none"
                  />
                </div>

                <div className="relative z-10 max-w-[82%]">
                  <span
                    className={cn(
                      "inline-flex items-center rounded-none px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em]",
                      isLightCard
                        ? "bg-forest-deep text-cream"
                        : "border border-cream/25 bg-cream/15 text-cream backdrop-blur-sm"
                    )}
                  >
                    {offer.discountLabel}
                  </span>

                  <p
                    className={cn(
                      "mt-4 text-xs font-semibold uppercase tracking-[0.14em]",
                      isLightCard ? "text-terracotta" : "text-cream/75"
                    )}
                  >
                    {offer.eyebrow}
                  </p>

                  <h3 className="mt-1.5 font-display text-2xl font-extrabold leading-tight">
                    {offer.title}
                  </h3>

                  <p
                    className={cn(
                      "mt-2 text-sm leading-relaxed",
                      isLightCard ? "text-muted-foreground" : "text-cream/85"
                    )}
                  >
                    {offer.subtitle}
                  </p>
                </div>

                <div className="relative z-10 mt-6">
                  <Button
                    type="button"
                    variant={isLightCard ? "default" : "outlineLight"}
                    size="sm"
                    className="rounded-none"
                    onClick={() => handleOfferClick(offer)}
                  >
                    <span>{offer.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
