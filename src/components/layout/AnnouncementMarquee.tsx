import { MARQUEE_MESSAGES } from "@/data/brand";
import { cn } from "@/lib/utils";

interface AnnouncementMarqueeProps {
  variant?: "top" | "footer";
}

function MarqueeTrack({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      className="flex shrink-0 items-center gap-10 pr-10"
      aria-hidden={hidden || undefined}
    >
      {MARQUEE_MESSAGES.map((message, index) => (
        <span
          key={`${hidden ? "dup" : "primary"}-${index}`}
          className="inline-flex items-center gap-10 text-xs font-medium tracking-wide text-cream"
        >
          <span>{message}</span>
          <span
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta"
            aria-hidden="true"
          />
        </span>
      ))}
    </div>
  );
}

export function AnnouncementMarquee({
  variant = "top",
}: AnnouncementMarqueeProps) {
  return (
    <div
      className={cn(
        "w-full overflow-hidden bg-forest-deep py-2.5 text-cream",
        variant === "footer" && "border-b border-cream/10"
      )}
      role={variant === "top" ? "region" : undefined}
      aria-label={variant === "top" ? "Store announcements" : undefined}
    >
      <div className="flex w-max animate-marquee whitespace-nowrap">
        <MarqueeTrack />
        <MarqueeTrack hidden />
      </div>
    </div>
  );
}
