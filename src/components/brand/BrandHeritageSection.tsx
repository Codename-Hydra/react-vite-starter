import { HERITAGE_MILESTONES } from "@/data/brand";
import { BRAND_CONFIG_EXTENDED } from "@/config/brandConfig";
import { UI_COPY } from "@/data/i18n";
import { useStore } from "@/context/StoreContext";

export function BrandHeritageSection() {
  const { language } = useStore();
  const copy = UI_COPY[language].heritage;

  return (
    <section
      id="brand-story"
      className="relative overflow-hidden bg-forest-deep py-20 text-cream lg:py-28"
      aria-labelledby="heritage-heading"
    >
      <div className="container">
        <div className="flex flex-col justify-between gap-6 border-b border-cream/15 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-terracotta">
              {copy.eyebrow}
            </p>
            <h2
              id="heritage-heading"
              className="mt-2 font-display text-3xl font-extrabold uppercase leading-[1.02] tracking-[-0.025em] text-cream sm:text-4xl lg:text-5xl"
            >
              {copy.title}
            </h2>
          </div>

          <div className="max-w-md space-y-3">
            <p className="text-sm leading-relaxed text-cream/75 sm:text-base">
              {copy.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-bold uppercase tracking-[0.14em] text-cream/60">
              <span>{BRAND_CONFIG_EXTENDED.originCity}</span>
              <span className="text-terracotta" aria-hidden="true">
                ·
              </span>
              <span>{BRAND_CONFIG_EXTENDED.teamSizeLabel}</span>
            </div>
          </div>
        </div>

        {/* Clean 4-column desktop / vertical mobile editorial timeline */}
        <ol className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {HERITAGE_MILESTONES.map((milestone, index) => {
            const title =
              language === "id" ? milestone.titleId : milestone.titleEn;
            const body =
              language === "id" ? milestone.bodyId : milestone.bodyEn;

            return (
              <li
                key={milestone.year}
                className="relative flex flex-col border-l border-cream/20 pl-5 lg:border-l-0 lg:border-t lg:pl-0 lg:pt-6"
              >
                <span
                  className="absolute -left-[5px] top-0 h-2.5 w-2.5 bg-terracotta lg:-top-[5px] lg:left-0"
                  aria-hidden="true"
                />

                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-2xl font-extrabold uppercase tracking-[-0.02em] text-terracotta tabular-nums sm:text-3xl">
                    {milestone.year}
                  </span>
                  <span className="font-mono text-[11px] font-bold tabular-nums text-cream/45">
                    {`0${index + 1}`}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-lg font-extrabold leading-snug text-cream">
                  {title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-cream/70">
                  {body}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
