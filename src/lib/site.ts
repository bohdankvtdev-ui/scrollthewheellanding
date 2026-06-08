/** Official app name — use everywhere user-facing branding appears. */
export const APP_NAME = "Scroll The Wheel" as const;

export const SITE = {
  name: APP_NAME,
  tagline: "Swipe. Spin. Survive the bank.",
  description:
    "A roguelike money run built around nine wheels per cycle — spin wedges, buy perks, dodge bankruptcy, and push through endless cycles.",
  domain: "scrollthewheel.bohdanium.com",
  websiteUrl: "https://scrollthewheel.bohdanium.com",
  supportEmail: "bohdankvtdev@gmail.com",
  privacyEmail: "bohdankvtdev@gmail.com",
  legalEntity: "Scroll The Wheel",
  lastUpdated: "May 19, 2026",
  app: {
    iosBundle: "com.scrollthewheel.app",
    androidPackage: "com.scrollthewheel.app",
    version: "1.0.0",
  },
} as const;

export const NAV_LINKS = [
  { href: "/", label: APP_NAME },
  { href: "/support", label: "Support" },
] as const;

export const LEGAL_LINKS = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/cookies", label: "Cookie Policy" },
] as const;

export const LANDING = {
  heroLead:
    "You start broke and build a bankroll one spin at a time. Scroll through a line of wheels — cash, perks, risk, and a boss finale — then spend chips between spins to bend the odds before the next cycle gets meaner.",
  pitch:
    "Scroll The Wheel is a mobile roguelike where every wedge matters. There is no safe autopilot: one bad spin can wipe your run, and one clever shop buy can turn a shaky bank into a snowball.",
  loseCondition: "Hit $0 and the run ends immediately — bankruptcy is always one wedge away.",
  climb:
    "Survive boss wheel 9, collect cycle rewards, pick a pit-stop bonus, and roll into the next cycle with higher stakes and stranger slices on the reel.",
} as const;

export const HERO_HIGHLIGHTS = [
  { label: "Starting bank", value: "$0" },
  { label: "Wheels each cycle", value: "9" },
  { label: "Runs", value: "Roguelike" },
] as const;

export const CYCLE_ROUTE = [
  { n: 1, label: "Money", hint: "Build your bank early." },
  { n: 2, label: "Money", hint: "Keep momentum or recover." },
  { n: 3, label: "Perk shop", hint: "Spend chips on passives." },
  { n: 4, label: "Risk", hint: "High upside, sharp downsides." },
  { n: 5, label: "Money", hint: "Stabilize before mid-run." },
  { n: 6, label: "Forge", hint: "Upgrade slices on the wheel." },
  { n: 7, label: "Tactics", hint: "Insure, gamble, laser wedges." },
  { n: 8, label: "Money", hint: "Fund the final push." },
  { n: 9, label: "Boss", hint: "Clear the cycle, claim rewards." },
] as const;

export const DEEP_DIVES = [
  {
    title: "Wedges that tell a story",
    body: "Each wheel is a set of slices — cash gains and losses, perks, relics, multipliers, and special effects. Icons and colors make outcomes readable at a glance so you can plan the next shop stop instead of guessing.",
    bullets: ["Money slices move your bank up or down", "Perks stack for the rest of the run", "Relics and rare wedges can redefine your build"],
  },
  {
    title: "Shop chips between spins",
    body: "Earn chips as you play and spend them on perk wheels and forge wheels. Perks are passive power; forge edits what can land on future money wheels. Timing purchases is the roguelike layer on top of luck.",
    bullets: ["Perk wheels sell run-long upgrades", "Forge wheels sculpt your money slices", "Tactics wheels add one-shot tools like insure or gamble"],
  },
  {
    title: "Boss clears & pit stops",
    body: "Wheel 9 is the boss: beat it and you bank cycle rewards in one flow — boss result, cycle payout, then a pit-stop choice before the next cycle begins. Stakes ramp, but so does your toolkit if you spent wisely.",
    bullets: ["Single reward screen after the boss wedge", "Pick a pit-stop bonus for the next cycle", "Later cycles throw harder slices and bigger swings"],
  },
] as const;

export const FEATURES = [
  {
    title: "Nine wheels per cycle",
    body: "Scroll through a fixed route of money, perks, risk, and boss wheels — each spin changes your bank and your plan for the next wedge.",
  },
  {
    title: "Build your loadout",
    body: "Earn shop chips, buy perks and forge upgrades, and sculpt wedges with tactics like insure, gamble, and wedge laser.",
  },
  {
    title: "Boss clears & pit stops",
    body: "Beat wheel 9 to bank cycle rewards, pick a pit-stop bonus, and roll into the next cycle with tougher odds and bigger stakes.",
  },
  {
    title: "Roguelike pressure",
    body: "Start at $0. Hit $0 bank and the run ends. Every cycle you survive makes the reel stranger and the decisions sharper — push your luck until bankruptcy or bail on a high score.",
  },
] as const;

export const GDD_LOOP = {
  hook: "Start at $0. Each cycle has nine wheels — spin them in order, read the wedge, and move on.",
  spend: "Between wheels, spend shop chips on perks, forge upgrades, and tactics that change how future slices behave.",
  lose: "Bank hits $0 — run over. No continue, no safety net.",
  climb: "Clear the boss on wheel 9, claim cycle rewards, choose a pit stop, and start the next cycle with higher stakes.",
} as const;
