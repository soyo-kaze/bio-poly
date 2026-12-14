import type { BagSilhouette } from "@/data/products";

interface ProductVisualSvgProps {
  silhouette: BagSilhouette;
  name: string;
}

export function ProductVisualSvg({ silhouette, name }: ProductVisualSvgProps) {
  return (
    <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-[4px] border border-fiber bg-starch p-4">
      <svg
        viewBox="0 0 220 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={`${name} illustration`}
        className="h-full w-full max-w-[210px]"
      >
        {/* Subtle technical datum baseline */}
        <line
          x1="22"
          y1="124"
          x2="198"
          y2="124"
          stroke="#D6CEBE"
          strokeWidth="1"
        />

        {silhouette === "w-cut" ? (
          <g>
            {/* W-cut gusseted carry bag */}
            <path
              d="M66 20H86V42C86 50.8 93.2 58 102 58H118C126.8 58 134 50.8 134 42V20H154L162 118H58L66 20Z"
              fill="#EBE4D6"
              fillOpacity="0.65"
              stroke="#255238"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M74 20V118M146 20V118"
              stroke="#5A6157"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <rect
              x="92"
              y="76"
              width="36"
              height="20"
              rx="2"
              fill="#F6F3EC"
              stroke="#255238"
              strokeWidth="1.1"
            />
            <path
              d="M98 84H122M98 89H115"
              stroke="#255238"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </g>
        ) : null}

        {silhouette === "d-cut" ? (
          <g>
            {/* D-cut boutique die-cut handle bag */}
            <rect
              x="60"
              y="22"
              width="100"
              height="96"
              rx="3"
              fill="#EBE4D6"
              fillOpacity="0.68"
              stroke="#255238"
              strokeWidth="1.6"
            />
            {/* Die-cut handle */}
            <path
              d="M92 34H128C131.3 34 134 36.7 134 40C134 43.3 131.3 46 128 46H92C88.7 46 86 43.3 86 40C86 36.7 88.7 34 92 34Z"
              fill="#F6F3EC"
              stroke="#255238"
              strokeWidth="1.4"
            />
            {/* Bottom gusset crease */}
            <path
              d="M60 104H160"
              stroke="#5A6157"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <rect
              x="86"
              y="64"
              width="48"
              height="26"
              rx="2"
              fill="#F6F3EC"
              stroke="#C25E32"
              strokeWidth="1.2"
            />
            <path
              d="M94 74H126M94 81H118"
              stroke="#1B211A"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </g>
        ) : null}

        {silhouette === "pouch" ? (
          <g>
            {/* Flat kirana & sabzi open pouch */}
            <path
              d="M68 24H152L156 116H64L68 24Z"
              fill="#EBE4D6"
              fillOpacity="0.6"
              stroke="#255238"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M68 32C88 36 132 36 152 32"
              stroke="#5A6157"
              strokeWidth="1.2"
            />
            <path
              d="M72 108H148"
              stroke="#5A6157"
              strokeWidth="1"
            />
            <rect
              x="92"
              y="58"
              width="36"
              height="28"
              rx="2"
              fill="#F6F3EC"
              stroke="#D6CEBE"
              strokeWidth="1.2"
            />
            <circle cx="110" cy="72" r="5" stroke="#255238" strokeWidth="1.3" />
          </g>
        ) : null}

        {silhouette === "roll" ? (
          <g>
            {/* Perforated produce roll */}
            <rect
              x="44"
              y="36"
              width="58"
              height="74"
              rx="10"
              fill="#EBE4D6"
              stroke="#255238"
              strokeWidth="1.6"
            />
            <ellipse
              cx="56"
              cy="73"
              rx="9"
              ry="34"
              fill="#F6F3EC"
              stroke="#255238"
              strokeWidth="1.4"
            />
            <ellipse cx="56" cy="73" rx="3.5" ry="12" fill="#D6CEBE" />
            <path
              d="M96 42H172L166 108H96"
              fill="#EBE4D6"
              fillOpacity="0.55"
              stroke="#255238"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <line
              x1="132"
              y1="42"
              x2="128"
              y2="108"
              stroke="#C25E32"
              strokeWidth="1.3"
              strokeDasharray="3 3"
            />
          </g>
        ) : null}

        {silhouette === "garbage" ? (
          <g>
            {/* Star-seal garbage bag + roll */}
            <path
              d="M78 24H142L148 106L110 118L72 106L78 24Z"
              fill="#1B211A"
              fillOpacity="0.16"
              stroke="#1B211A"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M110 118V96M94 112L110 96L126 112"
              stroke="#255238"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <rect
              x="148"
              y="72"
              width="28"
              height="44"
              rx="5"
              fill="#255238"
              fillOpacity="0.2"
              stroke="#255238"
              strokeWidth="1.4"
            />
            <line
              x1="78"
              y1="38"
              x2="142"
              y2="38"
              stroke="#5A6157"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
          </g>
        ) : null}

        {silhouette === "mailer" ? (
          <g>
            {/* Tamper-proof e-commerce courier mailer */}
            <path
              d="M58 40H162V116H58V40Z"
              fill="#EBE4D6"
              stroke="#255238"
              strokeWidth="1.6"
            />
            <path
              d="M58 40L72 22H148L162 40"
              fill="#F6F3EC"
              stroke="#255238"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            {/* Peel-and-seal adhesive strip */}
            <line
              x1="70"
              y1="32"
              x2="150"
              y2="32"
              stroke="#C25E32"
              strokeWidth="2"
            />
            {/* POD pocket */}
            <rect
              x="76"
              y="56"
              width="68"
              height="42"
              rx="2"
              fill="#F6F3EC"
              stroke="#5A6157"
              strokeWidth="1.1"
            />
            <path
              d="M86 68H130M86 76H122M86 84H112"
              stroke="#5A6157"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </g>
        ) : null}

        {silhouette === "garment" ? (
          <g>
            {/* Breathable frosted garment bag */}
            <rect
              x="64"
              y="22"
              width="92"
              height="94"
              rx="3"
              fill="#F6F3EC"
              stroke="#5A6157"
              strokeWidth="1.5"
            />
            <path
              d="M64 96H156"
              stroke="#255238"
              strokeWidth="1.3"
              strokeDasharray="4 2"
            />
            {/* Air vent hole */}
            <circle
              cx="140"
              cy="38"
              r="4.5"
              fill="#EBE4D6"
              stroke="#255238"
              strokeWidth="1.2"
            />
            {/* Folded shirt silhouette outline */}
            <rect
              x="82"
              y="40"
              width="56"
              height="44"
              rx="2"
              fill="#EBE4D6"
              fillOpacity="0.65"
              stroke="#D6CEBE"
              strokeWidth="1.1"
            />
            <path
              d="M100 40L110 50L120 40"
              stroke="#5A6157"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </g>
        ) : null}

        {silhouette === "biomedical" ? (
          <g>
            {/* Color-coded biomedical segregation bag */}
            <path
              d="M64 24H132L136 116H60L64 24Z"
              fill="#EBE4D6"
              stroke="#1B211A"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <circle cx="98" cy="68" r="14" stroke="#C25E32" strokeWidth="1.5" />
            <circle cx="98" cy="63" r="4" stroke="#C25E32" strokeWidth="1.2" />
            <circle cx="93" cy="71" r="4" stroke="#C25E32" strokeWidth="1.2" />
            <circle cx="103" cy="71" r="4" stroke="#C25E32" strokeWidth="1.2" />
            {/* 4-color compliance key */}
            <rect x="148" y="34" width="16" height="16" rx="2" fill="#D4A024" stroke="#1B211A" strokeWidth="1" />
            <rect x="148" y="55" width="16" height="16" rx="2" fill="#C25E32" stroke="#1B211A" strokeWidth="1" />
            <rect x="148" y="76" width="16" height="16" rx="2" fill="#1B211A" stroke="#1B211A" strokeWidth="1" />
            <rect x="148" y="97" width="16" height="16" rx="2" fill="#2E5E8C" stroke="#1B211A" strokeWidth="1" />
          </g>
        ) : null}

        {silhouette === "nursery" ? (
          <g>
            {/* Soil-direct nursery sapling grow sleeve */}
            <path
              d="M72 44H148L154 116H66L72 44Z"
              fill="#1B211A"
              fillOpacity="0.18"
              stroke="#255238"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            {/* Sapling stem */}
            <path
              d="M110 44V20M110 32C102 28 96 24 94 18M110 28C118 24 124 20 126 15"
              stroke="#255238"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            {/* Drainage holes */}
            <circle cx="86" cy="96" r="2.5" fill="#F6F3EC" stroke="#255238" strokeWidth="1" />
            <circle cx="110" cy="96" r="2.5" fill="#F6F3EC" stroke="#255238" strokeWidth="1" />
            <circle cx="134" cy="96" r="2.5" fill="#F6F3EC" stroke="#255238" strokeWidth="1" />
            <path
              d="M72 54H148"
              stroke="#5A6157"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
          </g>
        ) : null}
      </svg>
    </div>
  );
}
