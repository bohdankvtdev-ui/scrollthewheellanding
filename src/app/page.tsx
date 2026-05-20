import Link from "next/link";
import {
  ArrowRight,
  CircleDollarSign,
  Layers,
  Shield,
  Sparkles,
  Target,
  Trophy,
  Wallet,
  Zap,
} from "lucide-react";
import { WheelShowcase } from "@/components/wheel-showcase";
import {
  NeoBtn,
  NeoCard,
  NeoDecoShapes,
  NeoFeatureChip,
  NeoKicker,
  NeoSectionTitle,
  NeoStatPill,
} from "@/components/neo-brutal";
import {
  CYCLE_ROUTE,
  DEEP_DIVES,
  FEATURES,
  GDD_LOOP,
  HERO_HIGHLIGHTS,
  LANDING,
  SITE,
} from "@/lib/site";
import { CHIP_COLORS, Neo } from "@/lib/neo";
import { cn } from "@/lib/utils";

const LOOP_STEPS = [
  { step: "01", title: "Spin the route", text: GDD_LOOP.hook, icon: Zap, chip: "bg-stw-yellow" },
  { step: "02", title: "Spend chips wisely", text: GDD_LOOP.spend, icon: Sparkles, chip: "bg-stw-cyan" },
  { step: "03", title: "Clear or bust", text: `${GDD_LOOP.lose} ${GDD_LOOP.climb}`, icon: Target, chip: "bg-stw-magenta" },
] as const;

const FEATURE_ICONS = [Layers, CircleDollarSign, Trophy, Shield] as const;
const TAGS = ["9 wheels", "Chip shop", "One life"] as const;

export default function HomePage() {
  return (
    <>
      {/* Hero — in-game home purple field */}
      <section className="stw-hero relative overflow-hidden border-b-[5px] border-stw-ink">
        <NeoDecoShapes />

        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.05fr_minmax(300px,400px)] lg:items-center lg:gap-14 lg:py-20">
          <div className="space-y-5 lg:max-w-xl">
            <NeoKicker>Roguelike wheel run</NeoKicker>
            <h1 className="font-display text-[clamp(2.85rem,9vw,4.75rem)] leading-[0.92] tracking-wide text-stw-text">
              {SITE.name.toUpperCase()}
            </h1>
            <p className="font-display text-xl tracking-wide text-stw-muted sm:text-2xl">{SITE.tagline}</p>
            <p className="text-base leading-relaxed text-stw-muted sm:text-lg">{LANDING.heroLead}</p>

            <div className="flex flex-wrap gap-2 pt-1">
              {TAGS.map((tag, i) => (
                <NeoFeatureChip key={tag} colorClass={i === 0 ? "bg-stw-yellow" : i === 1 ? "bg-stw-cyan" : "bg-stw-magenta"}>
                  {tag}
                </NeoFeatureChip>
              ))}
            </div>

            <ul className="flex flex-wrap gap-3 pt-2">
              {HERO_HIGHLIGHTS.map((stat) => (
                <NeoStatPill key={stat.label} label={stat.label} value={stat.value} />
              ))}
            </ul>

            <div className="flex flex-wrap gap-4 pt-2">
              <NeoBtn variant="yellow">Coming to stores</NeoBtn>
              <NeoBtn href="/support#how-it-works" variant="outline">
                How it works
                <ArrowRight className="h-4 w-4" aria-hidden />
              </NeoBtn>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <WheelShowcase />
          </div>
        </div>
      </section>

      {/* The game */}
      <section className="stw-section-run border-b-[5px] border-stw-ink py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-start lg:gap-14">
          <NeoSectionTitle
            kicker="The game"
            title="A run is a story told in spins"
            description={`${SITE.description} You scroll a vertical reel of wheels, land slices, and react in real time — no menu maze.`}
          />
          <ul className="flex flex-col gap-4">
            {[
              { icon: Wallet, title: "Bankroll is everything", text: "Cash slices move you toward safety or ruin. Multipliers and perks change how those slices scale.", tint: "yellow" as const },
              { icon: Sparkles, title: "Build between wheels", text: "Shop stops are where skill shows up — perks early, forge mid-run, tactics for boss setups.", tint: "cyan" as const },
              { icon: Trophy, title: "Cycles stack pressure", text: "Each boss clear resets the route but not your knowledge. Later cycles hit harder.", tint: "glass" as const },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.title}>
                  <NeoCard tint={item.tint} className="flex gap-4 p-5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[10px] border-[3px] border-stw-ink bg-stw-run shadow-stw-hard-sm">
                      <Icon className="h-6 w-6 text-stw-yellow" strokeWidth={2.25} aria-hidden />
                    </span>
                    <div>
                      <h3 className="font-display text-xl tracking-wide">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed opacity-90">{item.text}</p>
                    </div>
                  </NeoCard>
                </li>
              );
            })}
          </ul>
        </div>
        <p className="mx-auto mt-10 max-w-3xl px-4 text-center text-sm leading-relaxed text-stw-muted sm:px-6">
          {LANDING.loseCondition} {LANDING.climb}
        </p>
      </section>

      {/* Cycle route */}
      <section className="stw-section-purple border-b-[5px] border-stw-ink py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <NeoSectionTitle
            onDark
            kicker="One cycle"
            title="Nine wheels, one boss, then repeat"
            description="Scroll wheel 1 → 9 in order. Wheel 9 is always the boss — clear it for cycle rewards and a pit stop before the next lap."
            className="max-w-3xl"
          />

          <ol className="mt-12 grid gap-3 sm:grid-cols-3 lg:grid-cols-9">
            {CYCLE_ROUTE.map((w, i) => {
              const seg = Neo.segmentColors[i % Neo.segmentColors.length];
              return (
                <li
                  key={w.n}
                  className={cn(
                    "stw-cycle-pip stw-card-hover flex flex-col border-[3px] border-stw-ink px-2 py-4 text-center shadow-stw-hard",
                    w.n === 9 ? "bg-stw-magenta text-stw-ink" : "text-stw-ink"
                  )}
                  style={w.n !== 9 ? { backgroundColor: seg } : undefined}
                >
                  <span className="font-display text-3xl leading-none">{w.n}</span>
                  <span className="mt-2 font-display text-sm tracking-wide">{w.label}</span>
                  <span className="mt-2 text-[10px] leading-snug opacity-80">{w.hint}</span>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Core loop */}
      <section id="how-it-works" className="stw-section-run py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <NeoSectionTitle
            kicker="Core loop"
            title="How a run works"
            description="Three beats repeat until you go broke or call it a session."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {LOOP_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <NeoCard key={item.step} tint="dark" className="stw-card-hover p-6">
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-display text-5xl leading-none text-stw-yellow">{item.step}</span>
                    <span
                      className={cn(
                        "flex h-11 w-11 items-center justify-center rounded-[10px] border-[3px] border-stw-ink shadow-stw-hard-sm",
                        item.chip
                      )}
                    >
                      <Icon className="h-5 w-5 text-stw-ink" strokeWidth={2.5} aria-hidden />
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl tracking-wide text-stw-text">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-stw-muted sm:text-base">{item.text}</p>
                </NeoCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Deep dives */}
      <section className="stw-section-purple border-y-[5px] border-stw-ink py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <NeoSectionTitle
            onDark
            kicker="Go deeper"
            title="Systems that reward planning"
            description="Luck lands slices; decisions turn slices into a run."
          />

          <div className="mt-12 space-y-10">
            {DEEP_DIVES.map((block, i) => (
              <article
                key={block.title}
                className={cn(
                  "grid gap-6 lg:grid-cols-2 lg:items-center lg:gap-10",
                  i % 2 === 1 && "lg:[&>div:first-child]:order-2"
                )}
              >
                <NeoCard tint={i === 0 ? "yellow" : i === 1 ? "cyan" : "glass"} className="p-6 lg:p-8">
                  <h3 className="font-display text-3xl tracking-wide text-stw-ink sm:text-4xl">{block.title}</h3>
                  <p className="mt-4 text-base leading-relaxed text-stw-ink/80">{block.body}</p>
                  <ul className="mt-5 space-y-2">
                    {block.bullets.map((b) => (
                      <li key={b} className="flex gap-2 font-display text-sm tracking-wide text-stw-ink">
                        <span aria-hidden>◆</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </NeoCard>
                <div className="flex items-center justify-center p-4">
                  <p className="font-display text-[clamp(4rem,12vw,7rem)] leading-none text-stw-text/20">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="stw-section-run border-b-[5px] border-stw-ink py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <NeoSectionTitle kicker="Why play" title="Built for one-more-spin runs" />

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {FEATURES.map((f, i) => {
              const Icon = FEATURE_ICONS[i] ?? Sparkles;
              const chipColor = CHIP_COLORS[i % CHIP_COLORS.length];
              return (
                <NeoCard key={f.title} tint="dark" className="stw-card-hover flex gap-5 p-6">
                  <span
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[10px] border-[3px] border-stw-ink shadow-stw-hard-sm"
                    style={{ backgroundColor: chipColor }}
                  >
                    <Icon className="h-6 w-6 text-stw-ink" strokeWidth={2.25} aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-display text-xl tracking-wide text-stw-cyan">{f.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-stw-muted sm:text-base">{f.body}</p>
                  </div>
                </NeoCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="stw-section-run py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <NeoCard tint="cyan" className="mx-auto max-w-2xl p-8 text-center sm:p-12">
            <h2 className="font-display text-3xl tracking-wide text-stw-ink sm:text-4xl">
              Ready when the app drops
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-stw-ink/75">
              Questions about runs, purchases, or your data? Support and legal pages have the details.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <NeoBtn href="/support" variant="accent">
                Open support
              </NeoBtn>
              <Link
                href="/privacy"
                className="font-display text-sm tracking-wide text-stw-ink/70 underline-offset-4 hover:text-stw-ink hover:underline"
              >
                Privacy
              </Link>
              <Link
                href="/terms"
                className="font-display text-sm tracking-wide text-stw-ink/70 underline-offset-4 hover:text-stw-ink hover:underline"
              >
                Terms
              </Link>
            </div>
          </NeoCard>
        </div>
      </section>
    </>
  );
}
