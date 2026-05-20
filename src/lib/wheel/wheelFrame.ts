import { NeoBulbRingLayoutChrome, NeoWheel } from "./neoBrutal";

const MIN_WHEEL = 200;
const MAX_WHEEL = 400;
const MIN_BULBS = 6;
const MAX_BULBS = 32;
const BULB_RING_OUTER_DIAMETER_BOOST = 0;

export const SPIN_WHEEL_PRIZE_RING_OUTER_INSET = 1;

function clamp(n: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, n));
}

function roundEven(n: number): number {
  const r = Math.round(n);
  return r % 2 === 0 ? r : r + 1;
}

export function normalizeWheelInnerSize(raw: number): number {
  return roundEven(clamp(Math.round(raw), MIN_WHEEL, MAX_WHEEL));
}

export type BulbRingLayout = {
  outerDiameter: number;
  bulbOrbit: number;
  bulbDiameter: number;
  bulbs: { left: number; top: number }[];
};

export type BulbRingLayoutInput = {
  wheelInnerSize: number;
  bulbCount: number;
  bulbDiameter?: number;
  rimGap?: number;
  outerPad?: number;
  ringBorderOuterPx?: number;
  ringInnerStrokeMaxPx?: number;
  bulbToStrokeGapPx?: number;
};

export function computeBulbRingLayout(input: BulbRingLayoutInput): BulbRingLayout {
  const wheel = normalizeWheelInnerSize(input.wheelInnerSize);
  const bulbCount = Math.round(clamp(input.bulbCount, MIN_BULBS, MAX_BULBS));
  const bulbDiameter = roundEven(
    clamp(
      input.bulbDiameter ?? Math.round(wheel * 0.022),
      8,
      Math.max(8, Math.floor(wheel * 0.044))
    )
  );
  const rimGap = clamp(input.rimGap ?? Math.round(wheel * 0.01), 2, 10);
  const outerPad = clamp(input.outerPad ?? Math.round(rimGap * 0.38), 2, 5);

  const prizeStrokeHalf = NeoWheel.segmentStrokeWidth / 2;
  const prizeRingVisualOuter = wheel / 2 - SPIN_WHEEL_PRIZE_RING_OUTER_INSET + prizeStrokeHalf;
  const bulbR = bulbDiameter / 2;
  const bulbOuterEff = bulbR * 1.09;

  const bOut = clamp(input.ringBorderOuterPx ?? 3, 0, 12);
  const bIn = clamp(input.ringInnerStrokeMaxPx ?? 5, 0, 16);
  const gStroke = clamp(input.bulbToStrokeGapPx ?? 1, 0, 10);

  const rMin = prizeRingVisualOuter + rimGap + bulbR;
  const padGold = outerPad;
  const bChrome = Math.max(bIn, bOut);

  const bulbOrbitSeed = clamp(
    rMin + (bulbOuterEff - bulbR) + padGold - gStroke,
    rMin,
    rMin + wheel * 0.35
  );

  let outerDiameter = roundEven((bulbOrbitSeed + bulbOuterEff + padGold + bChrome) * 2);
  let bulbOrbit = bulbOrbitSeed;
  const bulbOrbitInwardBlend = 0.8;

  for (let step = 0; step < 20; step += 1) {
    const hf = outerDiameter / 2;
    const rAnnulusOuter = hf - bChrome - bulbOuterEff - gStroke;
    const rBandOuter = Math.max(rMin, rAnnulusOuter);
    const targetOrbit = rMin + (rBandOuter - rMin) * bulbOrbitInwardBlend;
    bulbOrbit = clamp(targetOrbit, rMin, rAnnulusOuter);
    const radialNeed = bulbOrbit + bulbOuterEff + padGold + bChrome;
    if (radialNeed <= hf + 0.02) break;
    outerDiameter = roundEven(outerDiameter + 2);
  }

  outerDiameter = roundEven(outerDiameter + BULB_RING_OUTER_DIAMETER_BOOST);

  const cx = outerDiameter / 2;
  const cy = outerDiameter / 2;
  const bulbs: { left: number; top: number }[] = [];
  for (let i = 0; i < bulbCount; i += 1) {
    const angle = ((i + 0.5) / bulbCount) * Math.PI * 2 - Math.PI / 2;
    const bx = cx + Math.cos(angle) * bulbOrbit - bulbR;
    const by = cy + Math.sin(angle) * bulbOrbit - bulbR;
    bulbs.push({ left: bx, top: by });
  }

  return { outerDiameter, bulbOrbit, bulbDiameter, bulbs };
}

export function computeBulbRingTopOffset(wheelInnerSize: number, outerDiameter: number): number {
  const w = normalizeWheelInnerSize(wheelInnerSize);
  return w / 2 - outerDiameter / 2;
}

export function computeStageMinWidth(wheelInnerSize: number, outerDiameter: number): number {
  return Math.max(outerDiameter, 50, normalizeWheelInnerSize(wheelInnerSize));
}

/** Padding so an absolutely positioned bulb ring (top = `computeBulbRingTopOffset`) is not clipped. */
export function computeStageClipPadding(
  wheelInnerSize: number,
  outerDiameter: number
): { paddingTop: number; paddingBottom: number } {
  const w = normalizeWheelInnerSize(wheelInnerSize);
  const ringTop = computeBulbRingTopOffset(w, outerDiameter);
  return {
    paddingTop: Math.max(0, -ringTop),
    paddingBottom: Math.max(0, ringTop + outerDiameter - w),
  };
}
