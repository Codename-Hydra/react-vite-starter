import { useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Pause,
  Play,
} from "lucide-react";
import { HERO_SLIDES } from "@/data/brand";
import { getProductById } from "@/data/products";
import { UI_COPY } from "@/data/i18n";
import { useStore, type CategoryFilter } from "@/context/StoreContext";
import { Button } from "@/components/ui/button";
import { PlaceholderVisual } from "@/components/storefront/PlaceholderVisual";
import { cn, formatIdr } from "@/lib/utils";

const AUTO_ROTATE_MS = 6000;
const CATEGORY_TARGETS = new Set<string>([
  "tops",
  "bottoms",
  "footwear",
  "bags",
  "accessories",
  "all",
]);

function WavyUnderline() {
  return (
    <svg
      viewBox="0 0 260 16"
      fill="none"
      className="mt-1 h-3.5 w-full max-w-[290px] text-terracotta"
      aria-hidden="true"
    >
      <path
        d="M3 10.5C28 3.5 52 14.5 79 8.5C106 2.5 130 14 157 8C184 2 208 13.5 235 7.5C244 5.5 251 6.5 257 8.5"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HeroCarousel() {
  const { language, setActiveCategory, openQuickView } = useStore();
  const copy = UI_COPY[language];

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const slideCount = HERO_SLIDES.length;
  const slide = HERO_SLIDES[activeIndex] ?? HERO_SLIDES[0];
  const featuredProduct = slide ? getProductById(slide.featuredProductId) : undefined;
  const featuredColorway = featuredProduct?.colorways[0];

  useEffect(() => {
    if (!isPlaying || slideCount <= 1) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slideCount);
    }, AUTO_ROTATE_MS);
    return () => window.clearInterval(id);
  }, [isPlaying, slideCount]);

  if (!slide) return null;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + slideCount) % slideCount);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slideCount);
  };

  const handleNavigateTarget = (target: string) => {
    if (CATEGORY_TARGETS.has(target)) {
      setActiveCategory(target as CategoryFilter);
      document.getElementById("new-in")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    const section = document.getElementById(target);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    } else {
      document.getElementById("new-in")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      className="relative overflow-hidden bg-forest-deep py-10 text-cream lg:py-16"
      aria-roledescription="carousel"
      aria-label="Featured seasonal drops"
    >
      <div className="container">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: dark streetwear editorial copy & CTAs */}
          <div className="flex flex-col items-start lg:col-span-6">
            <div className="inline-flex items-center gap-2 border border-cream/25 bg-forest px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-cream">
              <MapPin className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
              <span>{slide.eyebrow}</span>
            </div>

            <h1 className="mt-6 font-display text-[2.75rem] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-cream sm:text-6xl lg:text-[4.5rem]">
              <span className="block">{slide.titleLead}</span>
              <span className="relative inline-block text-terracotta">
                {slide.titleHighlight}
                <WavyUnderline />
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/75 sm:text-lg">
              {slide.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button
                variant="terracotta"
                size="lg"
                onClick={() => handleNavigateTarget(slide.primaryCtaTarget)}
              >
                <span>{slide.primaryCtaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                variant="outlineLight"
                size="lg"
                onClick={() => handleNavigateTarget(slide.secondaryCtaTarget)}
              >
                {slide.secondaryCtaLabel}
              </Button>
            </div>

            {/* Carousel controls */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={copy.hero.prevSlide}
                  className="flex h-9 w-9 items-center justify-center border border-cream/25 text-cream transition-colors hover:border-terracotta hover:bg-terracotta"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={copy.hero.nextSlide}
                  className="flex h-9 w-9 items-center justify-center border border-cream/25 text-cream transition-colors hover:border-terracotta hover:bg-terracotta"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
                  className="flex h-9 w-9 items-center justify-center border border-cream/25 text-cream transition-colors hover:border-terracotta hover:bg-terracotta"
                >
                  {isPlaying ? (
                    <Pause className="h-3.5 w-3.5" />
                  ) : (
                    <Play className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <div className="flex items-center gap-2 pl-2" role="tablist" aria-label="Hero slides">
                {HERO_SLIDES.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Slide ${idx + 1}: ${item.titleHighlight}`}
                      onClick={() => setActiveIndex(idx)}
                      className={cn(
                        "flex h-7 items-center justify-center text-[11px] font-bold transition-all tabular-nums",
                        isActive
                          ? "bg-terracotta px-3 text-cream"
                          : "w-7 border border-cream/25 text-cream/70 hover:border-cream hover:text-cream"
                      )}
                    >
                      {`0${idx + 1}`}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Hairline divider + 3-column micro-specs */}
            <div className="mt-8 w-full max-w-lg border-t border-cream/15 pt-6">
              <div className="grid grid-cols-3 gap-4">
                {slide.specs.map((spec) => (
                  <div key={spec.title}>
                    <p className="font-display text-sm font-bold uppercase tracking-wide text-cream sm:text-base">
                      {spec.title}
                    </p>
                    <p className="mt-0.5 text-xs text-cream/65">
                      {spec.subtitle}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right column: showcase visual frame */}
          <div className="lg:col-span-6">
            <div className="relative min-h-[380px] overflow-hidden border border-cream/15 sm:min-h-[460px] lg:min-h-[520px]">
              <PlaceholderVisual
                silhouette={featuredProduct?.silhouette ?? "sneaker"}
                bgFrom={slide.bgFrom}
                bgTo={slide.bgTo}
                ink={featuredColorway?.ink ?? "#101010"}
                label={featuredProduct?.name ?? slide.titleHighlight}
                imageUrl={slide.imageUrl ?? featuredProduct?.imageUrl}
                className="min-h-[380px] sm:min-h-[460px] lg:min-h-[520px]"
              />

              {/* Top-left badge */}
              <div className="absolute left-4 top-4 inline-flex items-center gap-2 border border-cream/20 bg-forest-deep/90 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-cream backdrop-blur-md sm:left-5 sm:top-5">
                <span className="h-2 w-2 bg-terracotta" aria-hidden="true" />
                <span>{slide.floatingLabel}</span>
                <span className="text-cream/40">·</span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-cream/70">
                  {slide.floatingRoute}
                </span>
              </div>

              {/* Bottom-left floating product card */}
              {featuredProduct && featuredColorway ? (
                <button
                  type="button"
                  onClick={() => openQuickView(featuredProduct)}
                  className="animate-float group absolute bottom-5 left-5 flex max-w-[260px] items-center gap-3 border border-foreground/20 bg-card p-3 text-left shadow-xl transition-shadow hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:bottom-6 sm:left-6"
                >
                  <div className="h-14 w-14 shrink-0 overflow-hidden border border-border">
                    <PlaceholderVisual
                      silhouette={featuredProduct.silhouette}
                      bgFrom={featuredColorway.bgFrom}
                      bgTo={featuredColorway.bgTo}
                      ink={featuredColorway.ink}
                      imageUrl={featuredColorway.imageUrl ?? featuredProduct.imageUrl}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-terracotta">
                      {copy.hero.featuredTag}
                    </p>
                    <p className="truncate font-display text-sm font-bold text-foreground group-hover:text-forest">
                      {featuredProduct.name}
                    </p>
                    <div className="mt-0.5 flex items-center gap-1.5">
                      <span className="text-xs font-bold tabular-nums text-foreground">
                        {formatIdr(featuredProduct.priceIdr)}
                      </span>
                      {featuredProduct.originalPriceIdr ? (
                        <span className="text-[11px] tabular-nums text-muted-foreground line-through">
                          {formatIdr(featuredProduct.originalPriceIdr)}
                        </span>
                      ) : null}
                    </div>
                  </div>
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
