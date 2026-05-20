"use client";

import * as d3Shape from "d3-shape";
import Image from "next/image";
import {
  Banknote,
  CircleDollarSign,
  Gem,
  Sparkles,
  Star,
  TrendingDown,
  type LucideIcon,
} from "lucide-react";
import { useMemo } from "react";
import { APP_NAME } from "@/lib/site";
import { Neo, NeoBulbRingLayoutChrome, NeoWheel } from "@/lib/wheel/neoBrutal";
import {
  SPIN_WHEEL_PRIZE_RING_OUTER_INSET,
  computeBulbRingLayout,
  computeBulbRingTopOffset,
  computeStageClipPadding,
  computeStageMinWidth,
} from "@/lib/wheel/wheelFrame";
import { roundSvg, stableSvgPath } from "@/lib/wheel/round";
import { WheelBulbRing } from "@/components/wheel-bulb-ring";
import { WheelPointer } from "@/components/wheel-pointer";

type WheelSlice = {
  id: string;
  fill: string;
  icon: LucideIcon;
  iconColor: string;
};

const DEMO_SLICES: WheelSlice[] = [
  { id: "cash", fill: Neo.segmentColors[0], icon: CircleDollarSign, iconColor: "#0f172a" },
  { id: "perk", fill: Neo.segmentColors[1], icon: Sparkles, iconColor: "#0f172a" },
  { id: "mult", fill: Neo.segmentColors[2], icon: Star, iconColor: "#0f172a" },
  { id: "loss", fill: Neo.segmentColors[3], icon: TrendingDown, iconColor: "#0f172a" },
  { id: "relic", fill: Neo.segmentColors[4], icon: Gem, iconColor: "#0f172a" },
  { id: "chips", fill: Neo.segmentColors[5], icon: Banknote, iconColor: "#0f172a" },
];

const BULB_COUNT = 20;
const WHEEL_SIZE = 340;

function iconSizeForWheel(wheelSize: number): number {
  return Math.round(Math.min(52, Math.max(32, wheelSize * 0.105)));
}

export function MarketingSpinWheel() {
  const size = WHEEL_SIZE;
  const sliceCount = DEMO_SLICES.length;
  const angleOffset = 360 / sliceCount / 2;
  const innerRadius = Math.max(32, Math.round(size * 0.118));
  const hubDiameter = Math.round(innerRadius * 2 + 22);
  const knobW = 36;
  const knobH = 46;
  const discTopY = Math.round(size / 2 - (size / 2 - SPIN_WHEEL_PRIZE_RING_OUTER_INSET));
  const pointerTop = discTopY - Math.round(12 + size * 0.014);

  const bulbLayout = useMemo(
    () =>
      computeBulbRingLayout({
        wheelInnerSize: size,
        bulbCount: BULB_COUNT,
        ...NeoBulbRingLayoutChrome,
      }),
    [size]
  );

  const ringTop = computeBulbRingTopOffset(size, bulbLayout.outerDiameter);
  const stageWidth = computeStageMinWidth(size, bulbLayout.outerDiameter);
  const ringLeft = (stageWidth - bulbLayout.outerDiameter) / 2;
  const clipPad = computeStageClipPadding(size, bulbLayout.outerDiameter);

  const arcs = useMemo(() => d3Shape.pie<WheelSlice>().value(() => 1)(DEMO_SLICES), []);

  const arcGenerator = useMemo(
    () =>
      d3Shape
        .arc<d3Shape.PieArcDatum<WheelSlice>>()
        .outerRadius(size / 2 - SPIN_WHEEL_PRIZE_RING_OUTER_INSET)
        .innerRadius(innerRadius)
        .cornerRadius(NeoWheel.segmentCornerRadius)
        .padAngle(NeoWheel.segmentPadAngle),
    [innerRadius, size]
  );

  const iconPlacements = useMemo(() => {
    const pull = 1.14;
    const rad = (-angleOffset * Math.PI) / 180;
    const half = size / 2;
    return arcs.map((arc) => {
      const [cx, cy] = arcGenerator.centroid(arc);
      const lx = cx * pull;
      const ly = cy * pull;
      const rx = lx * Math.cos(rad) - ly * Math.sin(rad);
      const ry = lx * Math.sin(rad) + ly * Math.cos(rad);
      return { x: roundSvg(half + rx), y: roundSvg(half + ry) };
    });
  }, [angleOffset, arcGenerator, arcs, size]);

  const iconPx = iconSizeForWheel(size);

  return (
    <div
      className="stw-wheel-stage mx-auto w-full max-w-[420px]"
      style={{
        paddingTop: clipPad.paddingTop,
        paddingBottom: clipPad.paddingBottom,
      }}
      role="img"
      aria-label={`${APP_NAME} prize wheel with bulb ring`}
    >
      <div
        className="relative mx-auto"
        style={{ width: stageWidth, height: size }}
      >
        {/* Bulb ring — offset so its center aligns with the prize disc (matches in-game stage). */}
        <div
          className="absolute z-0"
          style={{
            left: ringLeft,
            top: ringTop,
            width: bulbLayout.outerDiameter,
            height: bulbLayout.outerDiameter,
          }}
        >
          <WheelBulbRing layout={bulbLayout} />
        </div>

        {/* Prize disc + hub + pointer — centered in stage (top: 0), not ringTop. */}
        <div
          className="relative z-10 mx-auto"
          style={{ width: size, height: size }}
        >
          <div className="absolute inset-0 stw-wheel-idle-spin origin-center">
            <svg width={size} height={size} className="block overflow-visible">
              <g transform={`translate(${size / 2}, ${size / 2}) rotate(${-angleOffset})`}>
                {arcs.map((arc, index) => {
                  const d = stableSvgPath(arcGenerator(arc));
                  if (!d) return null;
                  return (
                    <path
                      key={DEMO_SLICES[index]!.id}
                      d={d}
                      fill={DEMO_SLICES[index]!.fill}
                      stroke={NeoWheel.segmentStroke}
                      strokeWidth={NeoWheel.segmentStrokeWidth}
                      strokeLinejoin="miter"
                    />
                  );
                })}
              </g>
            </svg>

            <div className="pointer-events-none absolute inset-0" aria-hidden>
              {DEMO_SLICES.map((slice, i) => {
                const pt = iconPlacements[i];
                if (!pt) return null;
                const Icon = slice.icon;
                return (
                  <div
                    key={slice.id}
                    className="absolute flex items-center justify-center"
                    style={{
                      width: iconPx + 8,
                      height: iconPx + 8,
                      left: pt.x - (iconPx + 8) / 2,
                      top: pt.y - (iconPx + 8) / 2,
                    }}
                  >
                    <Icon size={iconPx} strokeWidth={2.35} color={slice.iconColor} aria-hidden />
                  </div>
                );
              })}
            </div>

            <div
              className="pointer-events-none absolute inset-0 rounded-full box-border"
              style={{
                borderWidth: NeoWheel.segmentStrokeWidth,
                borderColor: NeoWheel.segmentStroke,
                borderStyle: "solid",
              }}
            />
          </div>

          <div
            className="pointer-events-none absolute z-20 overflow-hidden rounded-full "
            style={{
              left: (size - hubDiameter) / 2,
              top: (size - hubDiameter) / 2,
              width: hubDiameter,
              height: hubDiameter,
            }}
          >
            <Image
              src="/spin-hub.png"
              alt=""
              width={hubDiameter}
              height={hubDiameter}
              className="h-full w-full object-cover"
              priority
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/10">
              <span
                className="font-display text-[28px] tracking-[0.08em] text-[#FFFBEB] drop-shadow-[0_2px_0_#0a0a0a]"
              >
                Spin
              </span>
            </div>
          </div>

          <div
            className="pointer-events-none absolute z-30 flex items-start justify-center"
            style={{
              left: (size - knobW) / 2,
              top: pointerTop,
              width: knobW,
              height: knobH,
            }}
          >
            <WheelPointer width={knobW} height={knobH} />
          </div>
        </div>
      </div>
    </div>
  );
}
