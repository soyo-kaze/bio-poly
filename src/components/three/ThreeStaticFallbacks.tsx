"use client";

export type BagFinishKey = "natural-white" | "earth-green" | "charcoal-black";

export interface BagFinishConfig {
  key: BagFinishKey;
  label: string;
  swatchHex: string;
  filmColor: string;
  attenuationColor: string;
  inkColor: string;
  transmission: number;
  roughness: number;
}

export const BAG_FINISHES: Record<BagFinishKey, BagFinishConfig> = {
  "natural-white": {
    key: "natural-white",
    label: "Natural White",
    swatchHex: "#F3EFE6",
    filmColor: "#F2EDE2",
    attenuationColor: "#E8DEC8",
    inkColor: "#255238",
    transmission: 0.35,
    roughness: 0.48,
  },
  "earth-green": {
    key: "earth-green",
    label: "Earth Green",
    swatchHex: "#2F6345",
    filmColor: "#2F6345",
    attenuationColor: "#204731",
    inkColor: "#F6F3EC",
    transmission: 0.24,
    roughness: 0.5,
  },
  "charcoal-black": {
    key: "charcoal-black",
    label: "Charcoal Black",
    swatchHex: "#242823",
    filmColor: "#262B25",
    attenuationColor: "#181C17",
    inkColor: "#EBE4D6",
    transmission: 0.14,
    roughness: 0.52,
  },
};

export const FINISH_ORDER: BagFinishKey[] = [
  "natural-white",
  "earth-green",
  "charcoal-black",
];

export interface CompostMilestone {
  day: number;
  title: string;
  caption: string;
}

export const COMPOST_MILESTONES: CompostMilestone[] = [
  {
    day: 0,
    title: "Day 0: Daily Use",
    caption:
      "Intact cornstarch + PBAT film holds wet vegetables and up to 15 kg loads.",
  },
  {
    day: 60,
    title: "Day 60: Microbial Breakdown",
    caption:
      "Soil microbes metabolize polymer chains into soft bio-flakes with zero microplastics.",
  },
  {
    day: 180,
    title: "Day 180: Fertile Compost",
    caption: "Film returns completely to non-toxic humus, water, and CO₂.",
  },
];

export function HeroBagStaticFallback({
  finishKey = "natural-white",
}: {
  finishKey?: BagFinishKey;
}) {
  const finish = BAG_FINISHES[finishKey];
  const fillOpacity = finishKey === "natural-white" ? 0.75 : 0.92;

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <svg
        viewBox="0 0 260 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={`W-cut cornstarch carry bag in ${finish.label}`}
        className="h-full max-h-[280px] w-full max-w-[260px]"
      >
        <ellipse
          cx="130"
          cy="252"
          rx="78"
          ry="10"
          fill="#D6CEBE"
          opacity="0.65"
        />
        <path
          d="M66 36H94V68C94 82 105 94 120 94H140C155 94 166 82 166 68V36H194L204 238H56L66 36Z"
          fill={finish.filmColor}
          fillOpacity={fillOpacity}
          stroke="#255238"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M78 36V238M182 36V238"
          stroke={finish.inkColor}
          strokeOpacity="0.35"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <rect
          x="88"
          y="122"
          width="84"
          height="78"
          rx="3"
          stroke={finish.inkColor}
          strokeWidth="1.3"
          strokeOpacity="0.8"
        />
        <text
          x="130"
          y="142"
          textAnchor="middle"
          fill={finish.inkColor}
          fontSize="8.5"
          fontWeight="600"
        >
          100% COMPOSTABLE
        </text>
        <text
          x="130"
          y="156"
          textAnchor="middle"
          fill={finish.inkColor}
          fontSize="7"
          fontWeight="500"
        >
          IS/ISO 17088 : 2021
        </text>
        <rect
          x="118"
          y="164"
          width="24"
          height="24"
          rx="2"
          stroke={finish.inkColor}
          strokeWidth="1.2"
          strokeDasharray="3 2"
        />
      </svg>
    </div>
  );
}

/** Matches mounted HeroBioBagCanvas dimensions exactly so dynamic hydration produces zero CLS. */
export function HeroBioBagLoadingShell() {
  return (
    <div className="w-full" aria-hidden="true">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[6px] border border-fiber bg-kraft">
        <HeroBagStaticFallback finishKey="natural-white" />
        <div className="pointer-events-none absolute bottom-3 left-3 rounded-[4px] border border-fiber bg-starch px-2.5 py-1 text-xs font-medium text-soil tabular-nums">
          Natural White · Cornstarch + PBAT Film
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-medium text-husk">Film finish</span>
        <div className="flex flex-wrap gap-2">
          {FINISH_ORDER.map((key) => {
            const option = BAG_FINISHES[key];
            const active = key === "natural-white";
            return (
              <div
                key={key}
                className={`inline-flex min-h-[40px] items-center gap-2 rounded-[4px] border px-3 py-1.5 text-xs font-semibold ${
                  active
                    ? "border-moss bg-moss text-starch"
                    : "border-fiber bg-kraft text-soil"
                }`}
              >
                <span
                  className="h-3.5 w-3.5 rounded-[3px] border border-fiber"
                  style={{ backgroundColor: option.swatchHex }}
                />
                <span>{option.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function CompostLifecycleStaticFallback({ day }: { day: number }) {
  const progress = Math.min(1, Math.max(0, day / 180));

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <svg
        viewBox="0 0 360 210"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={`Composting visualizer at day ${day} of 180`}
        className="h-full max-h-[220px] w-full max-w-[360px]"
      >
        <ellipse
          cx="180"
          cy="166"
          rx="138"
          ry="22"
          fill="#4D4031"
          opacity="0.22"
        />
        <ellipse
          cx="180"
          cy="164"
          rx="124"
          ry="16"
          fill="#3A3128"
          opacity="0.88"
        />

        {progress < 0.85 ? (
          <path
            d={`M ${88 + progress * 24} ${72 + progress * 44} L ${272 - progress * 24} ${72 + progress * 44} L ${258 - progress * 20} ${116 + progress * 34} L ${102 + progress * 20} ${116 + progress * 34} Z`}
            fill="#F6F3EC"
            fillOpacity={Math.max(0.15, 0.9 - progress * 0.8)}
            stroke="#255238"
            strokeWidth="1.6"
            strokeDasharray={progress > 0.2 ? "4 3" : undefined}
          />
        ) : null}

        {progress > 0.15 ? (
          <g fill="#6B5B47" opacity={Math.min(1, progress * 1.1)}>
            <circle cx="132" cy="152" r="4" />
            <circle cx="154" cy="148" r="5" fill="#255238" />
            <circle cx="176" cy="156" r="4.5" />
            <circle cx="198" cy="147" r="5" fill="#3E5438" />
            <circle cx="222" cy="154" r="4" />
            <circle cx="164" cy="162" r="3.5" fill="#8A775C" />
            <circle cx="208" cy="161" r="3.5" fill="#255238" />
          </g>
        ) : null}
      </svg>
    </div>
  );
}

/** Matches mounted CompostLifecycleCanvas dimensions across mobile & desktop breakpoints (zero CLS). */
export function CompostLifecycleLoadingShell() {
  const initialMilestone = COMPOST_MILESTONES[0];

  return (
    <div className="w-full" aria-hidden="true">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px] border border-fiber bg-kraft">
        <CompostLifecycleStaticFallback day={0} />
        <div className="pointer-events-none absolute left-3 top-3 rounded-[4px] border border-fiber bg-starch px-3 py-1.5 text-xs font-semibold text-soil tabular-nums">
          Day 0 of 180
        </div>
      </div>

      <div className="mt-4 rounded-[6px] border border-fiber bg-kraft p-4">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-soil">Composting Timeline</span>
          <span className="font-semibold text-moss tabular-nums">
            {initialMilestone.title}
          </span>
        </div>

        <div className="mt-3 flex h-2 w-full items-center">
          <div className="h-1.5 w-full rounded-full bg-fiber" />
        </div>

        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {COMPOST_MILESTONES.map((milestone, index) => (
            <div
              key={milestone.day}
              className={`flex min-h-[44px] items-center rounded-[4px] border px-3 py-2 text-left text-xs font-semibold tabular-nums ${
                index === 0
                  ? "border-moss bg-moss text-starch"
                  : "border-fiber bg-starch text-soil"
              }`}
            >
              {milestone.title}
            </div>
          ))}
        </div>

        <p className="mt-3 text-xs leading-relaxed text-husk">
          {initialMilestone.caption}
        </p>
      </div>
    </div>
  );
}
