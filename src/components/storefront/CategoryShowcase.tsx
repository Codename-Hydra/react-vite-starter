import { ArrowUpRight } from "lucide-react";
import { CATEGORY_TILES } from "@/data/brand";
import { UI_COPY } from "@/data/i18n";
import { useStore } from "@/context/StoreContext";
import { PlaceholderVisual } from "@/components/storefront/PlaceholderVisual";

export function CategoryShowcase() {
  const { language, setActiveCategory } = useStore();
  const copy = UI_COPY[language];

  return (
    <section id="categories" className="bg-forest-deep py-20 text-cream lg:py-28">
      <div className="container">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-kraft">
            {copy.categories.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-cream sm:text-5xl">
            {copy.categories.title}
          </h2>
          <p className="mt-3 text-sm text-cream/75 sm:text-base">
            {copy.categories.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {CATEGORY_TILES.map((tile) => (
            <button
              key={tile.id}
              type="button"
              onClick={() => {
                setActiveCategory(tile.category);
                document
                  .getElementById("new-in")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group relative flex aspect-[3/4] w-full flex-col justify-between overflow-hidden rounded-3xl border border-cream/10 text-left transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kraft"
            >
              {/* Visual backdrop */}
              <div className="absolute inset-0">
                <PlaceholderVisual
                  silhouette={tile.silhouette}
                  bgFrom={tile.bgFrom}
                  bgTo={tile.bgTo}
                  ink="#142d1b"
                  imageUrl={tile.imageUrl}
                  className="transition-transform duration-500 group-hover:scale-105"
                />
                {/* Subtle dark scrim for crisp cream text legibility */}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d1f12]/90 via-[#0d1f12]/25 to-transparent"
                  aria-hidden="true"
                />
              </div>

              {/* Top count pill */}
              <div className="relative z-10 p-5">
                <span className="inline-flex rounded-full border border-cream/25 bg-forest-deep/75 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-cream backdrop-blur-sm">
                  {tile.countLabel}
                </span>
              </div>

              {/* Bottom caption + arrow */}
              <div className="relative z-10 flex items-end justify-between gap-3 p-5">
                <div>
                  <h3 className="font-display text-2xl font-extrabold leading-tight text-cream">
                    {tile.title}
                  </h3>
                  <p className="mt-1 text-xs text-cream/80">{tile.subtitle}</p>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream text-forest-deep transition-transform duration-300 group-hover:rotate-12 group-hover:scale-105">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
