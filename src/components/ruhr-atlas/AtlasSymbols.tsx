import type { SymbolKey } from "@/lib/ruhr-atlas/data";

type Props = { symbol: SymbolKey; size?: number; color?: string; className?: string };

export function AtlasSymbol({ symbol, size = 18, color = "currentColor", className }: Props) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    className,
  };
  switch (symbol) {
    case "mining":
      return (
        <svg {...common}>
          <path d="M6 4l4 4" />
          <path d="M4 6l4-2 2 2-2 4z" fill={color} stroke="none" />
          <path d="M14 4l-4 4" />
          <path d="M20 6l-4-2-2 2 2 4z" fill={color} stroke="none" />
          <path d="M8 10l4 3 4-3" />
          <path d="M12 13v7" />
          <path d="M8 20h8" />
        </svg>
      );
    case "steel":
      return (
        <svg {...common}>
          <path d="M7 3h10l-2 5v5l3 6H6l3-6V8L7 3z" />
          <path d="M9 8h6" />
          <path d="M8 14h8" />
          <path d="M16 6h3M16 9h3" />
          <path d="M19 4v7" />
          <path d="M5 10c-1.5-1-1.5-2.5 0-3.5" />
          <path d="M3.5 11c-2-1.5-2-4 0-5.5" />
        </svg>
      );
    case "chemistry":
      return (
        <svg {...common}>
          <path d="M9 3h6" />
          <path d="M10 3v5l-4.5 7.5A2 2 0 007.2 19h9.6a2 2 0 001.7-3.5L14 8V3" />
          <path d="M8.5 14h7" />
          <circle cx="10" cy="16" r="0.8" fill={color} stroke="none" />
          <circle cx="13.5" cy="16.5" r="0.8" fill={color} stroke="none" />
          <circle cx="12" cy="12" r="0.7" fill={color} stroke="none" />
        </svg>
      );
    case "armament":
      return (
        <svg {...common}>
          <path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />
          <path d="M12 8v5" />
          <path d="M9.5 10.5h5" />
        </svg>
      );
    case "machines":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="2.5" />
          <path d="M12 5V3M12 21v-2M5 12H3M21 12h-2M7.1 7.1 5.7 5.7M18.3 18.3l-1.4-1.4M16.9 7.1l1.4-1.4M5.7 18.3l1.4-1.4" />
        </svg>
      );
    case "harbor":
      return (
        <svg {...common}>
          <path d="M3 18h18" />
          <path d="M5 18l2-7h4" />
          <path d="M12 6v12" />
          <path d="M9 6h6" />
          <path d="M12 6l5 2-1 5" />
          <path d="M7 14c1.5 1.5 3.5 1.5 5 0s3.5-1.5 5 0" />
          <circle cx="12" cy="4" r="1" fill={color} stroke="none" />
        </svg>
      );
    case "agriculture":
      return (
        <svg {...common}>
          <path d="M12 20V9" />
          <path d="M12 11c-3 0-5-2-5-5 3 0 5 2 5 5z" />
          <path d="M12 14c3 0 5-2 5-5-3 0-5 2-5 5z" />
          <path d="M12 9c0-3 1.5-5 4-6 0 3-1.5 5-4 6z" />
          <path d="M7 20h10" />
        </svg>
      );
    case "trade":
      return (
        <svg {...common}>
          <path d="M8 7V6a4 4 0 018 0v1" />
          <path d="M4 7h16l-1 13H5L4 7z" />
          <path d="M9 11a3 3 0 006 0" />
        </svg>
      );
    case "university":
      return (
        <svg {...common}>
          <path d="M3 9l9-5 9 5-9 5-9-5z" />
          <path d="M7 11.5V15c0 1.7 2.2 3 5 3s5-1.3 5-3v-3.5" />
          <path d="M21 9v5" />
          <circle cx="21" cy="15" r="1" fill={color} stroke="none" />
        </svg>
      );
    case "culture":
      return (
        <svg {...common}>
          <path d="M4 8h16v2H4z" />
          <path d="M6 10v7M10 10v7M14 10v7M18 10v7" />
          <path d="M3 17h18v2H3z" />
          <path d="M5 8l7-4 7 4" />
        </svg>
      );
    case "technology":
      return (
        <svg {...common}>
          <rect x="7" y="7" width="10" height="10" rx="1.5" />
          <rect x="10" y="10" width="4" height="4" rx="0.5" />
          <path d="M10 4v3M14 4v3M10 17v3M14 17v3M4 10h3M4 14h3M17 10h3M17 14h3" />
        </svg>
      );
    case "war-destruction":
      return (
        <svg {...common}>
          <path d="M5 20h14" />
          <path d="M7 20v-6l3-2 2 2 3-3 2 2v7" />
          <path d="M6 10l2-4 2 2M14 7l2-3 2 2" />
          <path d="M4 6l2 2M19 5l-1 2" />
          <path d="M9 20v-3h2v3" />
        </svg>
      );
  }
}
