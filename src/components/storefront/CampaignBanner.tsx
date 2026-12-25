import { ArrowRight, CheckCircle2, CloudRain } from "lucide-react";
import { getProductById } from "@/data/products";
import { UI_COPY } from "@/data/i18n";
import { useStore } from "@/context/StoreContext";
import { Button } from "@/components/ui/button";
import { PlaceholderVisual } from "@/components/storefront/PlaceholderVisual";
import { formatIdr } from "@/lib/utils";

const CAPSULE_HIGHLIGHTS_ID = [
  "Potongan santai untuk layering dengan kaos atau kemeja",
  "Warna netral & gelap yang mudah dipadukan setiap hari",
  "Detail jahitan rapi & saku fungsional untuk aktivitas kota",
];

const CAPSULE_HIGHLIGHTS_EN = [
  "Relaxed cut built for layering over tees or shirts",
  "Neutral dark tones that pair easily with daily staples",
  "Neat stitching and functional pockets for city routines",
];

export function CampaignBanner() {
  const { language, openQuickView, setActiveCategory } = useStore();
  const copy = UI_COPY[language];
  const highlights = language === "id" ? CAPSULE_HIGHLIGHTS_ID : CAPSULE_HIGHLIGHTS_EN;

  const flagshipJacket = getProductById("ins-jk-01");
  const flagshipColorway = flagshipJacket?.colorways[0];

  const handleExploreCapsule = () => {
    if (flagshipJacket) {
      openQuickView(flagshipJacket);
    } else {
      setActiveCategory("outer");
      document.getElementById("new-in")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="bg-forest py-16 text-cream lg:py-24">
      <div className="container">
        <div className="overflow-hidden border border-cream/15 bg-forest-deep p-6 shadow-lg sm:p-10 lg:p-14">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Editorial narrative */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 border border-cream/20 bg-forest px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-kraft">
                <CloudRain className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.campaign.eyebrow}</span>
              </div>

              <h2 className="mt-5 font-display text-3xl font-extrabold uppercase leading-[1.02] tracking-tight text-cream sm:text-5xl">
                {copy.campaign.title}
              </h2>

              <svg
                viewBox="0 0 220 14"
                fill="none"
                className="mt-3 h-3 w-44 text-terracotta"
                aria-hidden="true"
              >
                <path
                  d="M2 8.5C24 2.5 46 12.5 68 7C90 1.5 112 12 134 6.5C156 1 178 11.5 200 6C207 4.5 213 5.5 218 7"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-cream/80 sm:text-base">
                {copy.campaign.body}
              </p>

              <ul className="mt-6 space-y-2.5">
                {highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-cream/90">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-kraft"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button
                  type="button"
                  variant="terracotta"
                  size="lg"
                  onClick={handleExploreCapsule}
                >
                  <span>{copy.campaign.primaryCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button
                  type="button"
                  variant="outlineLight"
                  size="lg"
                  onClick={() => {
                    setActiveCategory("outer");
                    document
                      .getElementById("new-in")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  {copy.campaign.secondaryCta}
                </Button>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-cream/15 pt-6">
                {copy.campaign.stats.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-xl font-extrabold text-cream sm:text-2xl">
                      {stat.value}
                    </p>
                    <p className="mt-0.5 text-[11px] text-cream/70 sm:text-xs">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right spotlight visual */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden border border-cream/15">
                <div className="aspect-[4/5] w-full">
                  <PlaceholderVisual
                    silhouette={flagshipJacket?.silhouette ?? "jacket"}
                    bgFrom={flagshipColorway?.bgFrom ?? "#242424"}
                    bgTo={flagshipColorway?.bgTo ?? "#101010"}
                    ink={flagshipColorway?.ink ?? "#101010"}
                    imageUrl="https://inspired27.com/cdn/shop/files/RAIN_JACKET.jpg?v=1778427218&width=900"
                    label="RAIN JACKET"
                  />
                </div>

                {flagshipJacket ? (
                  <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 border border-border/60 bg-cream/95 px-4 py-3 text-foreground shadow-md backdrop-blur-sm">
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-bold">
                        {flagshipJacket.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {flagshipJacket.subtitle}
                      </p>
                    </div>
                    <span className="shrink-0 font-display text-sm font-extrabold tabular-nums text-forest-deep">
                      {formatIdr(flagshipJacket.priceIdr)}
                    </span>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
