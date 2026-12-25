import {
  CheckCircle2,
  Layers,
  Quote,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { BRAND_CONFIG_EXTENDED } from "@/config/brandConfig";
import { CRAFTSMANSHIP_PILLARS } from "@/data/brand";
import { UI_COPY } from "@/data/i18n";
import { useStore } from "@/context/StoreContext";

function PillarIcon({
  icon,
}: {
  icon: (typeof CRAFTSMANSHIP_PILLARS)[number]["icon"];
}) {
  switch (icon) {
    case "sparkles":
      return <Sparkles className="h-5 w-5" aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className="h-5 w-5" aria-hidden="true" />;
    case "layers":
      return <Layers className="h-5 w-5" aria-hidden="true" />;
    case "check":
      return <CheckCircle2 className="h-5 w-5" aria-hidden="true" />;
  }
}

export function CraftsmanshipSection() {
  const { language } = useStore();
  const copy = UI_COPY[language].craft;

  const qcQuote =
    language === "id"
      ? "Setiap potong produk yang keluar ke pelanggan selalu melewati pengecekan tim quality control kami — mulai dari kerapian jahitan, pembersihan sisa benang, hingga memastikan produk bebas cacat sebelum dirilis."
      : "Every piece reaching our customers goes through our quality control team — checking stitch neatness, trimming excess threads, and ensuring each garment is defect-free before release.";

  const qcBadgeLabel =
    language === "id"
      ? "Standar Quality Control"
      : "Quality Control Standard";

  return (
    <section
      id="craft"
      className="bg-cream py-20 lg:py-24"
      aria-labelledby="craft-heading"
    >
      <div className="container">
        <div className="flex flex-col justify-between gap-4 border-b border-border pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-terracotta">
              {copy.eyebrow}
            </p>
            <h2
              id="craft-heading"
              className="mt-2 font-display text-3xl font-extrabold uppercase tracking-[-0.025em] text-foreground sm:text-4xl"
            >
              {copy.title}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            {copy.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CRAFTSMANSHIP_PILLARS.map((pillar, index) => {
            const title = language === "id" ? pillar.titleId : pillar.titleEn;
            const body = language === "id" ? pillar.bodyId : pillar.bodyEn;
            return (
              <article
                key={pillar.titleId}
                className="group flex flex-col justify-between border border-border bg-card p-6 transition-colors hover:border-foreground"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center border border-border bg-sand text-foreground transition-colors group-hover:border-terracotta group-hover:bg-terracotta group-hover:text-cream">
                      <PillarIcon icon={pillar.icon} />
                    </div>
                    <span className="font-mono text-xs font-bold tabular-nums text-muted-foreground">
                      {`0${index + 1}`}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-lg font-extrabold leading-snug text-foreground">
                    {title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {body}
                  </p>
                </div>

                <div
                  className="mt-6 h-[2px] w-10 bg-border transition-all duration-300 group-hover:w-full group-hover:bg-terracotta"
                  aria-hidden="true"
                />
              </article>
            );
          })}
        </div>

        {/* Editorial QC Pull-Quote — Kuncoro, Wakil Manager Inspired27 */}
        <figure className="mt-10 border border-foreground bg-forest-deep p-6 text-cream sm:p-10">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 border border-cream/20 bg-forest px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-terracotta">
                <Quote className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{qcBadgeLabel}</span>
              </div>
              <blockquote className="mt-4 font-display text-lg font-bold leading-relaxed text-cream sm:text-2xl sm:leading-snug">
                “{qcQuote}”
              </blockquote>
            </div>

            <figcaption className="border-t border-cream/15 pt-5 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <p className="font-display text-lg font-extrabold uppercase tracking-wide text-cream">
                {BRAND_CONFIG_EXTENDED.spokespersonName}
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-terracotta">
                {BRAND_CONFIG_EXTENDED.spokespersonRole}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-cream/70">
                {language === "id"
                  ? "Setiap rilisan melalui inspeksi jahitan, sisa benang, dan kelayakan fisik sebelum sampai ke toko maupun tangan pelanggan."
                  : "Every release passes stitch, thread-finish, and physical inspection before reaching our stores and customers."}
              </p>
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}
