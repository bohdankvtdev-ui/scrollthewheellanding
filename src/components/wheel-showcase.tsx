import { MarketingSpinWheel } from "@/components/marketing-spin-wheel";
import { NeoDecoShapes } from "@/components/neo-brutal";

/** Hero wheel — glass panel + hard shadow like in-game cards. */
export function WheelShowcase() {
  return (
    <div className="relative flex items-center justify-center py-2 sm:py-4">
      <NeoDecoShapes />
      <div className="neo-card relative border-[5px] border-stw-ink bg-stw-glass px-4 py-6 shadow-stw-hard-lg sm:px-6 sm:py-8">
        <MarketingSpinWheel />
      </div>
    </div>
  );
}
