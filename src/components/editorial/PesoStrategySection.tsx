import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Award, Layers, Megaphone, Share2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { cn } from "@/lib/utils";

type PesoPillarId = "paid" | "earned" | "shared" | "owned";
type PesoFilter = "all" | PesoPillarId;

interface PesoRow {
  id: PesoPillarId;
  code: string;
  label: string;
  tagColorClass: string;
  platform: string;
  aktivitas: string;
  kpi: string;
}

interface ContentMixItem {
  id: string;
  label: string;
  percentage: number;
  barClass: string;
  swatchClass: string;
  segmentTextClass: string;
}

const PESO_ROWS: readonly PesoRow[] = [
  {
    id: "paid",
    code: "P",
    label: "Paid",
    tagColorClass: "bg-terracotta text-cream",
    platform: "Spark Ads TikTok, iklan Instagram, iklan marketplace, endorsement micro-influencer",
    aktivitas: "Mempromosikan video OOTD terbaik dan peluncuran produk",
    kpi: "Reach, view, CTR, biaya per view",
  },
  {
    id: "earned",
    code: "E",
    label: "Earned",
    tagColorClass: "bg-forest-deep text-cream",
    platform: "Media lokal, kampus, komunitas, UGC pelanggan",
    aktivitas: "Kolaborasi ilustrator, siaran pers, repost UGC, hashtag brand",
    kpi: "Jumlah mention, UGC, publikasi",
  },
  {
    id: "shared",
    code: "S",
    label: "Shared",
    tagColorClass: "bg-forest text-cream",
    platform: "Reels, Story, FYP TikTok, live streaming",
    aktivitas: "Tantangan OOTD, live shopping, kolaborasi konten",
    kpi: "Engagement rate, share, save",
  },
  {
    id: "owned",
    code: "O",
    label: "Owned",
    tagColorClass: "bg-olive text-cream",
    platform: "Instagram, TikTok, toko marketplace resmi, website, toko fisik, WhatsApp admin",
    aktivitas: "Katalog dan size chart jelas, konten edukasi bahan, cerita desain",
    kpi: "Follower, traffic, konversi, respons admin",
  },
];

const CONTENT_MIX: readonly ContentMixItem[] = [
  {
    id: "ootd-lookbook",
    label: "OOTD dan lookbook",
    percentage: 40,
    barClass: "bg-terracotta",
    swatchClass: "bg-terracotta",
    segmentTextClass: "text-cream",
  },
  {
    id: "edukasi-produk",
    label: "Edukasi produk",
    percentage: 20,
    barClass: "bg-forest-deep",
    swatchClass: "bg-forest-deep",
    segmentTextClass: "text-cream",
  },
  {
    id: "ugc-ulasan",
    label: "UGC dan ulasan",
    percentage: 20,
    barClass: "bg-foreground/75",
    swatchClass: "bg-foreground/75",
    segmentTextClass: "text-cream",
  },
  {
    id: "cerita-desain",
    label: "Cerita desain",
    percentage: 10,
    barClass: "bg-foreground/50",
    swatchClass: "bg-foreground/50",
    segmentTextClass: "text-cream",
  },
  {
    id: "promo",
    label: "Promo",
    percentage: 10,
    barClass: "bg-olive",
    swatchClass: "bg-olive",
    segmentTextClass: "text-cream",
  },
];

const CONTENT_MIX_TOTAL = CONTENT_MIX.reduce((sum, item) => sum + item.percentage, 0);

const MOBILE_FILTERS: readonly { id: PesoFilter; label: string }[] = [
  { id: "all", label: "Semua" },
  { id: "paid", label: "Paid" },
  { id: "earned", label: "Earned" },
  { id: "shared", label: "Shared" },
  { id: "owned", label: "Owned" },
];

function PillarIcon({ id }: { id: PesoPillarId }) {
  switch (id) {
    case "paid":
      return <Megaphone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case "earned":
      return <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case "shared":
      return <Share2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    case "owned":
      return <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
  }
}

export function PesoStrategySection() {
  const { language } = useStore();
  const [mobileFilter, setMobileFilter] = useState<PesoFilter>("all");
  const [activeDesktopId, setActiveDesktopId] = useState<PesoPillarId>("paid");
  const [hoveredMixId, setHoveredMixId] = useState<string | null>(null);
  const [barsVisible, setBarsVisible] = useState<boolean>(false);
  const chartRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      setBarsVisible(true);
      return;
    }

    const target = chartRef.current;
    if (!target) {
      setBarsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          setBarsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(target);

    return () => {
      observer.disconnect();
    };
  }, []);

  const filteredMobileRows =
    mobileFilter === "all" ? PESO_ROWS : PESO_ROWS.filter((row) => row.id === mobileFilter);

  const activeDesktopRow = PESO_ROWS.find((row) => row.id === activeDesktopId);

  const handleRowKeyDown = (event: KeyboardEvent<HTMLTableRowElement>, id: PesoPillarId) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setActiveDesktopId(id);
    }
  };

  const subtitleText =
    language === "id"
      ? 'Ekosistem komunikasi digital terintegrasi dan peta konten untuk mendukung kampanye "Dari Malang, Untuk Stylemu" di seluruh kanal Paid, Earned, Shared, dan Owned.'
      : 'Integrated digital communication ecosystem and content roadmap supporting the "Dari Malang, Untuk Stylemu" campaign across Paid, Earned, Shared, and Owned channels.';

  const matrixLabel = language === "id" ? "Matriks Ekosistem Media" : "Media Ecosystem Matrix";

  const interactionHint =
    language === "id" ? "Pilih baris untuk menyorot pilar" : "Select a row to highlight a pillar";

  const colPillar = language === "id" ? "Pilar" : "Pillar";
  const colPlatform = "Platform";
  const colActivity = language === "id" ? "Aktivitas Utama" : "Key Activities";
  const colKpi = "KPI";

  return (
    <section
      id="strategi-peso"
      className="overflow-x-clip border-t border-border bg-sand py-20 lg:py-28"
      aria-labelledby="peso-strategy-heading"
    >
      <div className="container">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-border pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-terracotta">
              STRATEGI KOMUNIKASI &amp; KAMPANYE
            </p>
            <h2
              id="peso-strategy-heading"
              className="mt-2 font-display text-3xl font-extrabold uppercase leading-[1.02] tracking-[-0.025em] text-foreground sm:text-4xl lg:text-5xl"
            >
              Strategi Media PESO
            </h2>
          </div>

          <p className="max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
            {subtitleText}
          </p>
        </div>

        {/* Part 1 — Interactive PESO Matrix */}
        <div className="mt-10 lg:mt-12">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-6 items-center bg-forest-deep px-2 font-mono text-[11px] font-bold tabular-nums text-cream">
                01
              </span>
              <h3 className="font-display text-base font-extrabold uppercase tracking-[0.06em] text-foreground sm:text-lg">
                {matrixLabel}
              </h3>
            </div>

            {activeDesktopRow ? (
              <div className="hidden items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground md:flex">
                <span>{interactionHint}</span>
                <span aria-hidden="true" className="text-border">
                  |
                </span>
                <span className="text-foreground">{activeDesktopRow.label}</span>
              </div>
            ) : null}
          </div>

          {/* Mobile Filter Pills */}
          <div
            className="mb-4 flex flex-wrap gap-2 md:hidden"
            role="tablist"
            aria-label={language === "id" ? "Filter pilar PESO" : "Filter PESO pillars"}
          >
            {MOBILE_FILTERS.map((filter) => {
              const isSelected = mobileFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setMobileFilter(filter.id)}
                  className={cn(
                    "border px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta",
                    isSelected
                      ? "border-forest-deep bg-forest-deep text-cream"
                      : "border-border bg-card text-foreground hover:border-foreground",
                  )}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          {/* Desktop Interactive 4-Row Table */}
          <div className="hidden border border-border bg-card md:block">
            <table className="w-full table-fixed border-collapse text-left">
              <thead>
                <tr className="border-b border-forest-deep bg-forest-deep text-cream">
                  <th
                    scope="col"
                    className="w-[16%] px-5 py-3.5 text-[11px] font-bold uppercase tracking-[0.14em]"
                  >
                    {colPillar}
                  </th>
                  <th
                    scope="col"
                    className="w-[31%] px-5 py-3.5 text-[11px] font-bold uppercase tracking-[0.14em]"
                  >
                    {colPlatform}
                  </th>
                  <th
                    scope="col"
                    className="w-[30%] px-5 py-3.5 text-[11px] font-bold uppercase tracking-[0.14em]"
                  >
                    {colActivity}
                  </th>
                  <th
                    scope="col"
                    className="w-[23%] px-5 py-3.5 text-[11px] font-bold uppercase tracking-[0.14em]"
                  >
                    {colKpi}
                  </th>
                </tr>
              </thead>
              <tbody>
                {PESO_ROWS.map((row) => {
                  const isActive = activeDesktopId === row.id;
                  return (
                    <tr
                      key={row.id}
                      tabIndex={0}
                      data-active={isActive}
                      onClick={() => setActiveDesktopId(row.id)}
                      onMouseEnter={() => setActiveDesktopId(row.id)}
                      onKeyDown={(event) => handleRowKeyDown(event, row.id)}
                      className={cn(
                        "cursor-pointer border-b border-border last:border-b-0 transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-terracotta",
                        isActive
                          ? "bg-sand/75 shadow-[inset_4px_0_0_0_var(--terracotta)]"
                          : "bg-card hover:bg-sand/40",
                      )}
                    >
                      <th scope="row" className="px-5 py-5 align-top">
                        <div className="flex items-center gap-3">
                          <span
                            className={cn(
                              "inline-flex h-8 w-8 shrink-0 items-center justify-center font-display text-sm font-extrabold uppercase",
                              row.tagColorClass,
                            )}
                            aria-hidden="true"
                          >
                            {row.code}
                          </span>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 font-display text-sm font-extrabold uppercase tracking-[0.04em] text-foreground">
                              <span>{row.label}</span>
                            </div>
                            <div
                              className={cn(
                                "mt-0.5 flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.12em]",
                                isActive ? "text-terracotta" : "text-muted-foreground",
                              )}
                            >
                              <PillarIcon id={row.id} />
                              <span>{isActive ? "Aktif" : "PESO"}</span>
                            </div>
                          </div>
                        </div>
                      </th>
                      <td className="px-5 py-5 align-top text-sm leading-relaxed text-foreground">
                        {row.platform}
                      </td>
                      <td className="px-5 py-5 align-top text-sm leading-relaxed text-muted-foreground">
                        {row.aktivitas}
                      </td>
                      <td className="px-5 py-5 align-top text-sm font-semibold leading-relaxed text-foreground">
                        {row.kpi}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Filterable Stacked Cards */}
          <div className="grid grid-cols-1 gap-3 md:hidden">
            {filteredMobileRows.map((row) => (
              <article key={row.id} className="min-w-0 border border-border bg-card p-5">
                <div className="flex items-center justify-between gap-3 border-b border-border pb-3.5">
                  <div className="flex items-center gap-3">
                    <span
                      className={cn(
                        "inline-flex h-8 w-8 shrink-0 items-center justify-center font-display text-sm font-extrabold uppercase",
                        row.tagColorClass,
                      )}
                      aria-hidden="true"
                    >
                      {row.code}
                    </span>
                    <h4 className="font-display text-base font-extrabold uppercase tracking-[0.04em] text-foreground">
                      {row.label}
                    </h4>
                  </div>
                  <span className="inline-flex items-center gap-1.5 border border-border bg-sand px-2 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-foreground">
                    <PillarIcon id={row.id} />
                    <span>PESO</span>
                  </span>
                </div>

                <dl className="mt-4 space-y-3.5 text-sm">
                  <div>
                    <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                      {colPlatform}
                    </dt>
                    <dd className="mt-1 leading-relaxed text-foreground">{row.platform}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                      {colActivity}
                    </dt>
                    <dd className="mt-1 leading-relaxed text-muted-foreground">{row.aktivitas}</dd>
                  </div>
                  <div className="border-t border-border/70 pt-3">
                    <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-terracotta">
                      {colKpi}
                    </dt>
                    <dd className="mt-1 font-semibold leading-relaxed text-foreground">
                      {row.kpi}
                    </dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>

        {/* Part 2 — Komposisi Konten (Usulan) Visual Breakdown */}
        <div
          ref={chartRef}
          className="mt-12 border border-border bg-card p-5 sm:p-8 lg:mt-16 lg:p-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-6 items-center bg-forest-deep px-2 font-mono text-[11px] font-bold tabular-nums text-cream">
                02
              </span>
              <h3 className="font-display text-xl font-extrabold uppercase tracking-[-0.015em] text-foreground sm:text-2xl">
                Komposisi Konten (Usulan)
              </h3>
            </div>

            <span className="inline-flex items-center border border-forest-deep bg-forest-deep px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.14em] tabular-nums text-cream">
              {`Total: ${CONTENT_MIX_TOTAL}%`}
            </span>
          </div>

          {/* Stacked 100% Proportional Summary Bar */}
          <div className="mt-7">
            <div
              className="flex h-6 w-full overflow-hidden border border-border bg-sand sm:h-7"
              role="img"
              aria-label={`Distribusi komposisi konten total ${CONTENT_MIX_TOTAL}%: ${CONTENT_MIX.map(
                (item) => `${item.label} ${item.percentage}%`,
              ).join(", ")}`}
            >
              {CONTENT_MIX.map((item, idx) => {
                const isDimmed = hoveredMixId !== null && hoveredMixId !== item.id;
                return (
                  <div
                    key={item.id}
                    title={`${item.label}: ${item.percentage}%`}
                    onMouseEnter={() => setHoveredMixId(item.id)}
                    onMouseLeave={() => setHoveredMixId(null)}
                    style={{
                      width: barsVisible ? `${item.percentage}%` : "0%",
                      transitionDelay: `${idx * 60}ms`,
                    }}
                    className={cn(
                      "flex h-full min-w-0 items-center justify-center overflow-hidden transition-[width,opacity] duration-700 ease-out motion-reduce:transition-none",
                      idx > 0 ? "border-l border-card/80" : "",
                      item.barClass,
                      isDimmed ? "opacity-35" : "opacity-100",
                    )}
                  >
                    <span
                      className={cn(
                        "truncate px-1 font-mono text-[10px] font-bold tabular-nums",
                        item.segmentTextClass,
                        item.percentage < 15 ? "hidden sm:inline" : "",
                      )}
                    >
                      {`${item.percentage}%`}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 5 Horizontal Animated Progress Bars */}
          <ul className="mt-8 space-y-5">
            {CONTENT_MIX.map((item, idx) => {
              const isHighlighted = hoveredMixId === item.id;
              return (
                <li
                  key={item.id}
                  onMouseEnter={() => setHoveredMixId(item.id)}
                  onMouseLeave={() => setHoveredMixId(null)}
                  className={cn(
                    "transition-opacity",
                    hoveredMixId !== null && !isHighlighted ? "opacity-60" : "opacity-100",
                  )}
                >
                  <div className="mb-2 flex items-center justify-between gap-4">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        className={cn("h-3 w-3 shrink-0", item.swatchClass)}
                        aria-hidden="true"
                      />
                      <span className="text-sm font-bold text-foreground sm:text-[15px]">
                        {item.label}
                      </span>
                    </div>
                    <span className="shrink-0 font-mono text-sm font-bold tabular-nums text-foreground">
                      {`${item.percentage}%`}
                    </span>
                  </div>

                  <div
                    className="h-3 w-full overflow-hidden border border-border/70 bg-sand"
                    role="progressbar"
                    aria-label={item.label}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={item.percentage}
                  >
                    <div
                      style={{
                        width: barsVisible ? `${item.percentage}%` : "0%",
                        transitionDelay: `${idx * 80}ms`,
                      }}
                      className={cn(
                        "h-full transition-[width] duration-700 ease-out motion-reduce:transition-none",
                        item.barClass,
                      )}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
