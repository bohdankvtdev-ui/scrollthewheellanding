import { NeoBulbRingTheme, NeoWheel } from "@/lib/wheel/neoBrutal";
import type { BulbRingLayout } from "@/lib/wheel/wheelFrame";
import { roundSvg } from "@/lib/wheel/round";

const BULB_COUNT = 20;

function bulbAngle(index: number): number {
  return ((index + 0.5) / BULB_COUNT) * Math.PI * 2 - Math.PI / 2;
}

/** Static bulb ring — same layout math as in-game `NeoBulbRing` (idle look). */
export function WheelBulbRing({ layout }: { layout: BulbRingLayout }) {
  const d = layout.outerDiameter;
  const hubX = roundSvg(d / 2);
  const hubY = roundSvg(d / 2);
  const orbit = layout.bulbOrbit;
  const bulbR = layout.bulbDiameter / 2;
  const gradId = "stw-bulb-ring-grad";

  return (
    <div
      className="pointer-events-none relative overflow-hidden rounded-full"
      style={{
        width: d,
        height: d,
        backgroundColor: NeoBulbRingTheme.ringFillShadow,
      }}
      aria-hidden
    >
      <svg width={d} height={d} viewBox={`0 0 ${d} ${d}`}>
        <defs>
          <radialGradient id={gradId} cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor={NeoBulbRingTheme.ringFillHighlight} />
            <stop offset="52%" stopColor={NeoBulbRingTheme.ringFill} />
            <stop offset="100%" stopColor={NeoBulbRingTheme.ringFillShadow} />
          </radialGradient>
        </defs>
        <circle cx={hubX} cy={hubY} r={d / 2} fill={`url(#${gradId})`} />
        {Array.from({ length: BULB_COUNT }, (_, i) => {
          const a = bulbAngle(i);
          const cx = roundSvg(hubX + Math.cos(a) * orbit);
          const cy = roundSvg(hubY + Math.sin(a) * orbit);
          const warm = roundSvg(0.42 + 0.28 * Math.sin(i * 0.71 + 1.2), 3);
          const haloOp = roundSvg(0.35 + warm * 0.45, 3);
          const bodyFill =
            warm > 0.55 ? NeoBulbRingTheme.bulbHot : warm > 0.38 ? NeoBulbRingTheme.bulbMid : NeoBulbRingTheme.bulbDim;
          const dx = hubX - cx;
          const dy = hubY - cy;
          const len = Math.sqrt(dx * dx + dy * dy) || 1;
          const gx = roundSvg(cx + (dx / len) * bulbR * 0.36);
          const gy = roundSvg(cy + (dy / len) * bulbR * 0.36);
          const shadowR = roundSvg(bulbR * 1.1);
          const haloOuterR = roundSvg(bulbR * 1.86);
          const haloInnerR = roundSvg(bulbR * 1.34);
          const glintR = roundSvg(bulbR * 0.19);

          return (
            <g key={i}>
              <circle
                cx={roundSvg(cx + 1.85)}
                cy={roundSvg(cy + 2.45)}
                r={shadowR}
                fill={NeoBulbRingTheme.bulbShadowCast}
                opacity={roundSvg(0.5 + warm * 0.3, 3)}
              />
              <circle
                cx={cx}
                cy={cy}
                r={haloOuterR}
                fill={NeoBulbRingTheme.bulbLightningHalo}
                opacity={roundSvg(haloOp * 0.55, 3)}
              />
              <circle
                cx={cx}
                cy={cy}
                r={haloInnerR}
                fill={NeoBulbRingTheme.bulbLightningHaloCore}
                opacity={roundSvg(haloOp * 0.4, 3)}
              />
              <circle
                cx={cx}
                cy={cy}
                r={roundSvg(bulbR)}
                fill={bodyFill}
                stroke="rgba(10,10,10,0.35)"
                strokeWidth={0.6}
              />
              <circle
                cx={gx}
                cy={gy}
                r={glintR}
                fill={NeoBulbRingTheme.bulbGlassSpecular}
                opacity={roundSvg(0.35 + warm * 0.45, 3)}
              />
            </g>
          );
        })}
      </svg>
      <div
        className="pointer-events-none absolute inset-0 rounded-full box-border border-stw-ink"
        style={{
          borderWidth: NeoWheel.segmentStrokeWidth,
          borderStyle: "solid",
        }}
      />
    </div>
  );
}
