import { CREDIBILITY_METRICS } from "@/data/brand";
import { useStore } from "@/context/StoreContext";
import { cn } from "@/lib/utils";

export function CredibilityStrip() {
  const { language } = useStore();

  return (
    <section
      className="border-y border-border bg-sand"
      aria-label={
        language === "id" ? "Kredibilitas brand" : "Brand credibility metrics"
      }
    >
      <div className="container py-6 lg:py-7">
        <div className="grid grid-cols-2 gap-y-5 sm:grid-cols-3 lg:grid-cols-5 lg:gap-y-0">
          {CREDIBILITY_METRICS.map((metric, idx) => {
            const label = language === "id" ? metric.labelId : metric.labelEn;
            const isLast = idx === CREDIBILITY_METRICS.length - 1;
            return (
              <div
                key={metric.value}
                className={cn(
                  "flex flex-col items-start px-3 sm:items-center sm:text-center lg:px-5",
                  idx % 2 === 1 && "border-l border-border sm:border-l-0",
                  idx > 0 && "lg:border-l lg:border-border",
                  isLast && "col-span-2 sm:col-span-1"
                )}
              >
                <span className="font-display text-xl font-extrabold uppercase tracking-[-0.02em] text-foreground tabular-nums sm:text-2xl">
                  {metric.value}
                </span>
                <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground sm:text-[11px]">
                  {label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
