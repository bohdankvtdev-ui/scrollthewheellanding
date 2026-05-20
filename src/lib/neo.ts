/** Tokens mirrored from `spinwheel/theme/neoBrutal.ts` for the marketing site. */
export const Neo = {
  pageBg: "#6D28D9",
  runBg: "#1a1428",
  ink: "#0A0A0A",
  inkMuted: "rgba(10, 10, 10, 0.58)",
  textOnDark: "#FAFAFA",
  textMutedOnDark: "rgba(250, 250, 250, 0.72)",
  accent: "#FF2D55",
  neonYellow: "#FFEB3B",
  neonCyan: "#22D3EE",
  neonMagenta: "#FB7185",
  surfaceGlass: "rgba(255, 255, 255, 0.12)",
  borderBold: 5,
  borderThin: 3,
  radiusCard: 12,
  radiusButton: 14,
  shadowX: 5,
  shadowY: 5,
  segmentColors: [
    "#FFE94D",
    "#38BDF8",
    "#4ADE80",
    "#FF6B9D",
    "#C4B5FD",
    "#FDBA74",
  ] as const,
} as const;

export const CHIP_COLORS = [Neo.neonYellow, Neo.neonCyan, Neo.neonMagenta] as const;
