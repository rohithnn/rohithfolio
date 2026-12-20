import type { ProjectItem } from "@/data/portfolio";

export function ProjectBlueprint({ variant }: { variant: ProjectItem["visual"] }) {
  return (
    <div className="relative w-full h-full min-h-[220px] bg-[#EBE6DC] overflow-hidden flex items-center justify-center border-b border-[#DCD6CA] group-hover:bg-[#E6E0D4] transition-colors duration-300">
      {/* Subtle architectural drafting grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(23,22,20,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(23,22,20,0.06) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {variant === "robot" && (
        <svg
          viewBox="0 0 320 200"
          className="relative z-10 w-64 h-44 text-[#171614] transition-transform duration-500 group-hover:scale-[1.03]"
          fill="none"
        >
          <ellipse
            cx="160"
            cy="102"
            rx="116"
            ry="44"
            stroke="#171614"
            strokeOpacity="0.16"
            strokeDasharray="4 4"
          />
          <rect
            x="116"
            y="48"
            width="88"
            height="72"
            rx="10"
            fill="#FBF9F4"
            stroke="#171614"
            strokeWidth="1.5"
          />
          <rect
            x="130"
            y="62"
            width="60"
            height="28"
            rx="4"
            fill="#171614"
          />
          <circle cx="148" cy="76" r="4" fill="#D94E28" />
          <circle cx="172" cy="76" r="4" fill="#FBF9F4" />
          <path d="M160 48V30" stroke="#171614" strokeWidth="1.5" />
          <circle cx="160" cy="27" r="4" fill="#D94E28" />
          <rect
            x="100"
            y="72"
            width="16"
            height="36"
            rx="4"
            fill="#FBF9F4"
            stroke="#171614"
            strokeWidth="1.5"
          />
          <rect
            x="204"
            y="72"
            width="16"
            height="36"
            rx="4"
            fill="#FBF9F4"
            stroke="#171614"
            strokeWidth="1.5"
          />
          <rect x="128" y="120" width="20" height="16" rx="4" fill="#171614" />
          <rect x="172" y="120" width="20" height="16" rx="4" fill="#171614" />
          <path
            d="M44 156H276"
            stroke="#171614"
            strokeOpacity="0.25"
            strokeWidth="1"
          />
        </svg>
      )}

      {variant === "health" && (
        <svg
          viewBox="0 0 320 200"
          className="relative z-10 w-64 h-44 text-[#171614] transition-transform duration-500 group-hover:scale-[1.03]"
          fill="none"
        >
          <circle
            cx="160"
            cy="100"
            r="68"
            stroke="#171614"
            strokeOpacity="0.16"
            strokeDasharray="3 4"
          />
          <circle cx="160" cy="100" r="38" stroke="#1F3B2E" strokeOpacity="0.3" />
          <path
            d="M160 100L160 44M160 100L214 134M160 100L102 128"
            stroke="#171614"
            strokeWidth="1.25"
          />
          <circle
            cx="160"
            cy="100"
            r="22"
            fill="#1F3B2E"
            stroke="#171614"
            strokeWidth="1.5"
          />
          <path
            d="M160 91V109M151 100H169"
            stroke="#FBF9F4"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle
            cx="160"
            cy="44"
            r="14"
            fill="#FBF9F4"
            stroke="#171614"
            strokeWidth="1.5"
          />
          <text
            x="160"
            y="48"
            textAnchor="middle"
            fill="#171614"
            fontSize="9"
            fontFamily="IBM Plex Mono, monospace"
          >
            Rx
          </text>
          <circle
            cx="214"
            cy="134"
            r="14"
            fill="#FBF9F4"
            stroke="#171614"
            strokeWidth="1.5"
          />
          <text
            x="214"
            y="138"
            textAnchor="middle"
            fill="#D94E28"
            fontSize="9"
            fontFamily="IBM Plex Mono, monospace"
          >
            24h
          </text>
          <circle
            cx="102"
            cy="128"
            r="14"
            fill="#FBF9F4"
            stroke="#171614"
            strokeWidth="1.5"
          />
          <text
            x="102"
            y="132"
            textAnchor="middle"
            fill="#171614"
            fontSize="8"
            fontFamily="IBM Plex Mono, monospace"
          >
            PHC
          </text>
        </svg>
      )}

      {variant === "apex" && (
        <svg
          viewBox="0 0 320 200"
          className="relative z-10 w-64 h-44 transition-transform duration-500 group-hover:scale-[1.03]"
          fill="none"
        >
          <rect
            x="64"
            y="44"
            width="136"
            height="86"
            rx="6"
            transform="rotate(-5 64 44)"
            fill="#DFDAD0"
            stroke="#171614"
            strokeOpacity="0.4"
            strokeWidth="1.2"
          />
          <rect
            x="108"
            y="58"
            width="150"
            height="96"
            rx="6"
            fill="#FBF9F4"
            stroke="#171614"
            strokeWidth="1.5"
          />
          <text
            x="122"
            y="78"
            fill="#787268"
            fontSize="8"
            fontFamily="IBM Plex Mono, monospace"
          >
            CATALOG_SCHEMA // OK
          </text>
          <circle cx="242" cy="74" r="5" fill="#1F3B2E" />
          <rect x="122" y="92" width="112" height="6" rx="3" fill="#171614" />
          <rect x="122" y="106" width="84" height="6" rx="3" fill="#DCD6CA" />
          <rect x="122" y="120" width="96" height="6" rx="3" fill="#DCD6CA" />
          <rect x="122" y="136" width="34" height="8" rx="4" fill="#D94E28" />
          <rect x="162" y="136" width="34" height="8" rx="4" fill="#EBE6DC" />
        </svg>
      )}

      {variant === "vision" && (
        <svg
          viewBox="0 0 320 200"
          className="relative z-10 w-64 h-44 transition-transform duration-500 group-hover:scale-[1.03]"
          fill="none"
        >
          <rect
            x="78"
            y="36"
            width="102"
            height="128"
            rx="4"
            fill="#FBF9F4"
            stroke="#171614"
            strokeWidth="1.5"
          />
          <path
            d="M72 46V30H88M186 46V30H170M72 154V170H88M186 154V170H170"
            stroke="#D94E28"
            strokeWidth="2"
          />
          <ellipse
            cx="129"
            cy="98"
            rx="28"
            ry="38"
            stroke="#171614"
            strokeWidth="1.3"
          />
          <circle cx="118" cy="90" r="3" fill="#171614" />
          <circle cx="140" cy="90" r="3" fill="#171614" />
          <path
            d="M117 110C122 117 136 117 141 110"
            stroke="#D94E28"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <text
            x="198"
            y="78"
            fill="#787268"
            fontSize="8"
            fontFamily="IBM Plex Mono, monospace"
          >
            HAPPY 86%
          </text>
          <rect x="198" y="84" width="66" height="4" rx="2" fill="#D94E28" />
          <text
            x="198"
            y="108"
            fill="#787268"
            fontSize="8"
            fontFamily="IBM Plex Mono, monospace"
          >
            NEUTRAL 08%
          </text>
          <rect x="198" y="114" width="24" height="4" rx="2" fill="#171614" />
          <text
            x="198"
            y="138"
            fill="#787268"
            fontSize="8"
            fontFamily="IBM Plex Mono, monospace"
          >
            SAD 06%
          </text>
          <rect x="198" y="144" width="16" height="4" rx="2" fill="#171614" />
        </svg>
      )}

      {variant === "access" && (
        <svg
          viewBox="0 0 320 200"
          className="relative z-10 w-64 h-44 transition-transform duration-500 group-hover:scale-[1.03]"
          fill="none"
        >
          <path
            d="M62 100C88 64 142 64 168 100C142 136 88 136 62 100Z"
            fill="#FBF9F4"
            stroke="#171614"
            strokeWidth="1.5"
          />
          <circle
            cx="115"
            cy="100"
            r="18"
            stroke="#171614"
            strokeWidth="1.5"
          />
          <circle cx="115" cy="100" r="7" fill="#D94E28" />
          <path
            d="M178 100C208 100 220 66 250 66"
            stroke="#171614"
            strokeDasharray="4 4"
            strokeWidth="1.3"
          />
          <path
            d="M244 58L264 66L250 82L244 58Z"
            fill="#171614"
            stroke="#171614"
            strokeLinejoin="round"
          />
          <circle cx="256" cy="126" r="16" stroke="#1F3B2E" strokeOpacity="0.35" />
          <circle cx="256" cy="126" r="4" fill="#1F3B2E" />
        </svg>
      )}

      {/* Corner editorial figure label */}
      <span className="absolute bottom-3 left-4 font-mono-meta text-[10px] tracking-[0.12em] uppercase text-[#787268]">
        FIG // {variant.toUpperCase()}
      </span>
    </div>
  );
}
