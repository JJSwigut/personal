export type ExperimentStatus = "live" | "prototype";

export interface Experiment {
  title: string;
  summary: string;
  status: ExperimentStatus;
  /** Grid span (out of 12 columns) on wide screens. */
  span: 7 | 5 | 4;
  icon: "code" | "spark" | "music" | "grid" | "book";
  href?: string;
}

export const experiments: Experiment[] = [
  {
    title: "x402 Endpoints",
    summary:
      "Pay-per-call APIs running on Railway — micropayment-gated services exploring what an agent-native web can pay for.",
    status: "live",
    span: 7,
    icon: "code",
  },
  {
    title: "Personal Tools",
    summary: "Small utilities I build for myself and ship when they're good enough to share.",
    status: "prototype",
    span: 5,
    icon: "spark",
  },
  {
    title: "Music",
    summary: "Tracks and mixes on SoundCloud — the other thing I make.",
    status: "live",
    span: 4,
    icon: "music",
    href: "https://www.soundcloud.com/swigut",
  },
  {
    title: "dApps",
    summary: "On-chain experiments and contracts — learning by shipping.",
    status: "prototype",
    span: 4,
    icon: "grid",
  },
  {
    title: "Writings",
    summary: "Notes on Android, product craft, and building in public. Just getting started.",
    status: "live",
    span: 4,
    icon: "book",
  },
];
