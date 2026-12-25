import type { VisualSilhouette } from "@/types/store";
import { cn } from "@/lib/utils";

export interface PlaceholderVisualProps {
  silhouette: VisualSilhouette;
  bgFrom: string;
  bgTo: string;
  ink?: string | undefined;
  label?: string | undefined;
  imageUrl?: string | undefined;
  className?: string | undefined;
}

function SilhouetteArtwork({
  silhouette,
  ink,
}: {
  silhouette: VisualSilhouette;
  ink: string;
}) {
  const stroke = ink;
  const fillSoft = `color-mix(in srgb, ${ink} 10%, transparent)`;
  const fillMid = `color-mix(in srgb, ${ink} 20%, transparent)`;

  switch (silhouette) {
    case "sneaker":
      return (
        <g stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none">
          {/* Sole */}
          <path
            d="M28 118 C46 122 128 122 162 119 C174 118 179 112 177 104 C175 98 168 96 159 96 L36 96 C27 96 23 102 24 110 C25 114 26 117 28 118 Z"
            fill={fillMid}
          />
          <path d="M29 109 L174 109" strokeOpacity="0.45" strokeWidth="1.4" />
          {/* Upper */}
          <path
            d="M36 96 L44 58 C46 50 54 49 60 56 C67 64 78 67 89 60 L98 48 C102 43 109 44 113 50 L132 76 C140 83 153 86 165 89 C172 91 174 96 171 96 L36 96 Z"
            fill={fillSoft}
          />
          {/* Heel tab & collar */}
          <path d="M44 63 C55 69 70 72 86 66" strokeOpacity="0.55" strokeWidth="1.5" />
          {/* Laces */}
          <path d="M101 58 L112 56" strokeWidth="2" />
          <path d="M108 66 L120 63" strokeWidth="2" />
          <path d="M116 74 L128 70" strokeWidth="2" />
          {/* Toe cap & stitch */}
          <path d="M138 96 C140 88 148 84 157 87" strokeOpacity="0.6" strokeWidth="1.5" />
          <path d="M52 88 L124 88" strokeDasharray="3 4" strokeOpacity="0.45" strokeWidth="1.3" />
          {/* Side stripe */}
          <path d="M54 83 C76 80 100 78 122 86" strokeWidth="2.4" strokeOpacity="0.7" />
        </g>
      );

    case "tshirt":
      return (
        <g stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path
            d="M78 36 C84 44 116 44 122 36 L146 44 L172 68 L151 86 L138 74 L138 134 C138 138 135 141 131 141 L69 141 C65 141 62 138 62 134 L62 74 L49 86 L28 68 L54 44 Z"
            fill={fillSoft}
          />
          {/* Crew neck rib */}
          <path d="M74 39 C82 51 118 51 126 39" fill={fillMid} />
          {/* Minimal chest pocket */}
          <rect x="108" y="72" width="18" height="20" rx="3" fill={fillMid} strokeOpacity="0.65" strokeWidth="1.6" />
          {/* Hem stitches */}
          <path d="M64 132 L136 132" strokeDasharray="3 4" strokeOpacity="0.45" strokeWidth="1.3" />
          <path d="M40 72 L56 54" strokeOpacity="0.4" strokeWidth="1.3" />
          <path d="M160 72 L144 54" strokeOpacity="0.4" strokeWidth="1.3" />
        </g>
      );

    case "hoodie":
      return (
        <g stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none">
          {/* Hood */}
          <path d="M70 46 C70 24 130 24 130 46 C122 58 78 58 70 46 Z" fill={fillMid} />
          <path d="M80 45 C84 32 116 32 120 45" strokeOpacity="0.45" strokeWidth="1.4" />
          {/* Body & sleeves */}
          <path
            d="M70 46 L48 56 L30 116 L50 123 L62 84 L62 134 C62 139 66 142 71 142 L129 142 C134 142 138 139 138 134 L138 84 L150 123 L170 116 L152 56 L130 46"
            fill={fillSoft}
          />
          {/* Drawstrings */}
          <path d="M93 52 L93 78" strokeWidth="1.8" />
          <path d="M107 52 L107 74" strokeWidth="1.8" />
          <circle cx="93" cy="79" r="1.8" fill={stroke} />
          <circle cx="107" cy="75" r="1.8" fill={stroke} />
          {/* Kangaroo pocket */}
          <path
            d="M77 104 L123 104 L128 124 L72 124 Z"
            fill={fillMid}
            strokeOpacity="0.7"
            strokeWidth="1.6"
          />
          {/* Hem & cuffs */}
          <path d="M62 132 L138 132" strokeOpacity="0.55" strokeWidth="1.5" />
          <path d="M33 109 L52 115" strokeOpacity="0.55" strokeWidth="1.5" />
          <path d="M167 109 L148 115" strokeOpacity="0.55" strokeWidth="1.5" />
        </g>
      );

    case "jacket":
      return (
        <g stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none">
          {/* Funnel collar */}
          <path d="M80 34 L120 34 L126 50 L74 50 Z" fill={fillMid} />
          {/* Outer shell body & sleeves */}
          <path
            d="M74 50 L48 58 L28 118 L48 124 L62 84 L62 138 C62 142 65 144 69 144 L131 144 C135 144 138 142 138 138 L138 84 L152 124 L172 118 L152 58 L126 50"
            fill={fillSoft}
          />
          {/* Center storm flap & zipper */}
          <path d="M100 34 L100 144" strokeWidth="2" />
          <path d="M94 50 L94 144" strokeOpacity="0.4" strokeWidth="1.2" />
          {/* Chest zip pocket */}
          <path d="M110 74 L126 74" strokeWidth="2.2" />
          <path d="M110 74 L110 88 L126 88 L126 74" strokeOpacity="0.45" strokeWidth="1.3" fill={fillMid} />
          {/* Side welt pockets */}
          <path d="M72 104 L82 122" strokeWidth="2" strokeOpacity="0.7" />
          <path d="M128 104 L118 122" strokeWidth="2" strokeOpacity="0.7" />
          {/* Sleeve strap details */}
          <path d="M32 108 L49 113" strokeOpacity="0.55" strokeWidth="1.6" />
          <path d="M168 108 L151 113" strokeOpacity="0.55" strokeWidth="1.6" />
          {/* Weatherproof seam yoke */}
          <path d="M58 64 Q100 72 142 64" strokeDasharray="3 3" strokeOpacity="0.5" strokeWidth="1.3" />
        </g>
      );

    case "pants":
      return (
        <g stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none">
          {/* Waistband */}
          <rect x="66" y="28" width="68" height="14" rx="3" fill={fillMid} />
          <path d="M84 28 L84 42 M116 28 L116 42" strokeOpacity="0.5" strokeWidth="1.4" />
          {/* Legs */}
          <path
            d="M66 42 L56 140 L84 142 L98 76 C99 72 101 72 102 76 L116 142 L144 140 L134 42 Z"
            fill={fillSoft}
          />
          {/* Fly */}
          <path d="M100 42 L100 66" strokeOpacity="0.65" strokeWidth="1.6" />
          {/* Cargo pockets */}
          <rect x="59" y="84" width="18" height="24" rx="2.5" fill={fillMid} strokeOpacity="0.7" strokeWidth="1.5" />
          <path d="M59 91 L77 91" strokeOpacity="0.6" strokeWidth="1.3" />
          <rect x="123" y="84" width="18" height="24" rx="2.5" fill={fillMid} strokeOpacity="0.7" strokeWidth="1.5" />
          <path d="M123 91 L141 91" strokeOpacity="0.6" strokeWidth="1.3" />
          {/* Tapered hem cuffs */}
          <path d="M57 132 L85 134" strokeOpacity="0.55" strokeWidth="1.4" />
          <path d="M115 134 L143 132" strokeOpacity="0.55" strokeWidth="1.4" />
        </g>
      );

    case "slingbag":
      return (
        <g stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none">
          {/* Strap */}
          <path d="M46 76 C48 28 152 28 154 76" strokeWidth="7" strokeOpacity="0.18" />
          <path d="M48 76 C50 30 150 30 152 76" strokeWidth="2" />
          {/* Buckle */}
          <rect x="92" y="34" width="16" height="11" rx="2.5" fill={fillMid} />
          {/* Main curved pack body */}
          <path
            d="M36 80 C36 68 48 64 62 66 L138 66 C152 64 164 68 164 80 L160 116 C158 128 148 134 134 134 L66 134 C52 134 42 128 40 116 Z"
            fill={fillSoft}
          />
          {/* Front zip compartment */}
          <path d="M50 86 L150 86" strokeWidth="2.2" />
          <rect x="122" y="83" width="10" height="6" rx="1.5" fill={stroke} />
          <path d="M54 98 L146 98" strokeDasharray="3 4" strokeOpacity="0.45" strokeWidth="1.3" />
          {/* Small woven label */}
          <rect x="58" y="109" width="24" height="12" rx="2" fill={fillMid} strokeOpacity="0.7" strokeWidth="1.4" />
        </g>
      );

    case "totebag":
      return (
        <g stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none">
          {/* Handles */}
          <path d="M74 62 C74 28 126 28 126 62" strokeWidth="2.4" />
          <path d="M82 62 C82 36 118 36 118 62" strokeWidth="1.5" strokeOpacity="0.45" />
          {/* Canvas body */}
          <path
            d="M50 62 L150 62 L144 136 C143 141 139 144 134 144 L66 144 C61 144 57 141 56 136 Z"
            fill={fillSoft}
          />
          {/* Top hem reinforcement */}
          <path d="M51 73 L149 73" strokeOpacity="0.55" strokeWidth="1.5" />
          {/* Front slip pocket */}
          <rect x="76" y="88" width="48" height="36" rx="4" fill={fillMid} strokeOpacity="0.7" strokeWidth="1.6" />
          {/* Gusset corner stitch */}
          <path d="M56 130 L144 130" strokeDasharray="3 4" strokeOpacity="0.4" strokeWidth="1.3" />
        </g>
      );

    case "cap":
      return (
        <g stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none">
          {/* Crown button */}
          <circle cx="94" cy="46" r="4" fill={fillMid} />
          {/* Crown dome */}
          <path
            d="M42 104 C42 64 66 47 94 47 C122 47 146 64 146 104 Z"
            fill={fillSoft}
          />
          {/* Panel seam arcs */}
          <path d="M94 50 C82 66 78 86 78 104" strokeOpacity="0.45" strokeWidth="1.5" />
          <path d="M94 50 C106 66 110 86 110 104" strokeOpacity="0.45" strokeWidth="1.5" />
          {/* Curved brim */}
          <path
            d="M42 104 L146 104 C162 106 176 111 178 117 C179 122 162 124 140 120 C118 116 74 114 44 112 C38 111 38 105 42 104 Z"
            fill={fillMid}
          />
          <path d="M138 112 L171 116" strokeOpacity="0.4" strokeWidth="1.3" />
          {/* Minimal front patch */}
          <rect x="85" y="75" width="18" height="12" rx="2.5" fill={fillMid} strokeOpacity="0.7" strokeWidth="1.4" />
        </g>
      );

    case "wallet":
      return (
        <g stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none">
          {/* Back flap peek */}
          <rect x="52" y="48" width="96" height="58" rx="8" fill={fillMid} strokeOpacity="0.5" />
          {/* Main bifold body */}
          <rect x="40" y="58" width="120" height="72" rx="10" fill={fillSoft} />
          {/* Stitched perimeter */}
          <rect
            x="47"
            y="65"
            width="106"
            height="58"
            rx="6"
            strokeDasharray="3 4"
            strokeOpacity="0.5"
            strokeWidth="1.3"
          />
          {/* Card slot accent */}
          <path d="M58 84 L112 84" strokeWidth="1.8" strokeOpacity="0.65" />
          <path d="M58 98 L102 98" strokeWidth="1.8" strokeOpacity="0.45" />
          {/* Corner snap clasp */}
          <rect x="130" y="84" width="28" height="20" rx="5" fill={fillMid} />
          <circle cx="141" cy="94" r="3.5" fill={stroke} fillOpacity="0.7" />
        </g>
      );
  }
}

export function PlaceholderVisual({
  silhouette,
  bgFrom,
  bgTo,
  ink = "#1f3223",
  label,
  imageUrl,
  className,
}: PlaceholderVisualProps) {
  if (imageUrl) {
    return (
      <div className={cn("relative h-full w-full overflow-hidden", className)}>
        <img
          src={imageUrl}
          alt={label || silhouette}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center overflow-hidden select-none",
        className
      )}
      style={{
        background: `linear-gradient(145deg, ${bgFrom}, ${bgTo})`,
      }}
      role="img"
      aria-label={label || `${silhouette} product visual`}
    >
      {/* Subtle architectural concentric & grid lines */}
      <svg
        viewBox="0 0 200 170"
        className="pointer-events-none h-full w-full max-w-[92%] max-h-[92%]"
        aria-hidden="true"
      >
        <circle
          cx="100"
          cy="86"
          r="66"
          fill="none"
          stroke={ink}
          strokeOpacity="0.08"
          strokeWidth="1"
        />
        <circle
          cx="100"
          cy="86"
          r="46"
          fill="none"
          stroke={ink}
          strokeOpacity="0.09"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <line
          x1="14"
          y1="86"
          x2="186"
          y2="86"
          stroke={ink}
          strokeOpacity="0.06"
          strokeWidth="1"
        />
        <line
          x1="100"
          y1="10"
          x2="100"
          y2="160"
          stroke={ink}
          strokeOpacity="0.06"
          strokeWidth="1"
        />
        <SilhouetteArtwork silhouette={silhouette} ink={ink} />
      </svg>

      {label ? (
        <span
          className="pointer-events-none absolute bottom-3 right-3 text-[10px] font-semibold uppercase tracking-[0.18em] opacity-40"
          style={{ color: ink }}
        >
          {label}
        </span>
      ) : null}
    </div>
  );
}
