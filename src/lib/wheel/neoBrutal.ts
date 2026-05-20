/** Visual tokens aligned with `spinwheel/theme/neoBrutal.ts`. */
export const Neo = {
  ink: "#0A0A0A",
  segmentColors: [
    "#FFE94D",
    "#38BDF8",
    "#4ADE80",
    "#FF6B9D",
    "#C4B5FD",
    "#FDBA74",
  ] as const,
} as const;

export const NeoBulbRingTheme = {
  ringFill: "#D63D6B",
  ringFillHighlight: "#FBCFE8",
  ringFillShadow: "#9D174D",
  bulbDim: "#5A2038",
  bulbMid: "#8B3A4F",
  bulbFilamentAmber: "#EA580C",
  bulbHot: "#FBBF24",
  bulbShine: "#FFF8E8",
  bulbHaloOuterCool: "rgba(96, 38, 58, 0.2)",
  bulbLightningHalo: "rgba(255, 200, 120, 0.52)",
  bulbLightningHaloMid: "rgba(255, 230, 175, 0.38)",
  bulbLightningHaloCore: "rgba(255, 252, 248, 0.42)",
  bulbGlassSpecular: "rgba(255, 255, 255, 0.72)",
  bulbShadowCast: "rgba(28, 8, 48, 0.82)",
} as const;

export const NeoWheel = {
  segmentStroke: Neo.ink,
  segmentStrokeWidth: 2.5,
  segmentPadAngle: 0.0024,
  segmentCornerRadius: 0,
  hubLabel: "#FFFBEB",
} as const;

export const NeoBulbRingLayoutChrome = {
  ringBorderOuterPx: 2,
  ringInnerStrokeMaxPx: 6,
  bulbToStrokeGapPx: 1,
} as const;
