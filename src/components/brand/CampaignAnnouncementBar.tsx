import { useState } from "react";
import { ArrowRight, Sparkles, X } from "lucide-react";
import { BRAND_CONFIG_EXTENDED } from "@/config/brandConfig";
import { useStore } from "@/context/StoreContext";

export function CampaignAnnouncementBar() {
  const { language } = useStore();
  const [dismissed, setDismissed] = useState(false);

  const bar = BRAND_CONFIG_EXTENDED.campaignBar;
  if (!bar.enabled || dismissed) return null;

  const headline = language === "id" ? bar.headlineId : bar.headlineEn;
  const ctaLabel = language === "id" ? bar.ctaLabelId : bar.ctaLabelEn;

  const handleCtaClick = () => {
    const target = document.getElementById(bar.targetSectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div
      className="relative w-full border-b border-terracotta/45 bg-forest-deep text-cream"
      role="region"
      aria-label={language === "id" ? "Pengumuman promo aktif" : "Active campaign announcement"}
    >
      <div className="container flex items-center justify-between gap-3 py-2">
        <div className="flex min-w-0 flex-1 flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-[11px] font-medium leading-snug sm:text-xs">
          <span className="inline-flex shrink-0 items-center gap-1.5 font-bold uppercase tracking-[0.12em] text-terracotta">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{bar.periodLabel}</span>
          </span>
          <span className="hidden text-cream/35 sm:inline" aria-hidden="true">
            |
          </span>
          <span className="text-cream/90">{headline}</span>
          <button
            type="button"
            onClick={handleCtaClick}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1 border-b border-terracotta pb-0.5 text-[11px] font-bold uppercase tracking-[0.1em] text-terracotta transition-colors hover:border-cream hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label={
            language === "id" ? "Tutup pengumuman" : "Dismiss announcement"
          }
          className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center border border-cream/20 text-cream/75 transition-colors hover:border-terracotta hover:bg-terracotta hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
