// Things built outside the day job: own apps, plus merged open source work.

export interface Project {
  title: string;
  summary: string;
  /** Short factual line, e.g. stack or release state. */
  meta: string;
  image?: { src: string; alt: string; width: number; height: number };
  href?: string;
  linkLabel?: string;
}

/** Shown large, with a screenshot, on the homepage and /projects. */
export const featuredProjects: Project[] = [
  {
    title: "Eventide",
    summary:
      "Tides, marine weather and buoy conditions on a map, for people heading out on the water. It pulls NOAA, National Weather Service and buoy data into one Android app, with a trip planner, tide alerts, a home screen widget and saved predictions for when you lose signal.",
    meta: "Android · Kotlin, Compose, SQLDelight · v2.07",
    image: {
      src: "/images/side/eventide.webp",
      alt: "Eventide map showing NOAA tide stations around Mystic, Connecticut",
      width: 720,
      height: 1280,
    },
    href: "https://github.com/JJSwigut/Eventide",
    linkLabel: "Source on GitHub",
  },
  {
    title: "Oops All PRs",
    summary:
      "A strength-training log for Android and iOS. No account and no subscription, and your data stays on your phone. Nearly all of it, UI included, is shared Kotlin; Swift is there for the iOS-only parts like the Live Activity rest timer.",
    meta: "Android + iOS · Kotlin Multiplatform · Pre-release",
    image: {
      src: "/images/side/oops-all-prs.webp",
      alt: "Oops All PRs logging a set of ab wheel rollouts",
      width: 720,
      height: 1600,
    },
    href: "https://github.com/JJSwigut/OopsAllPRs",
    linkLabel: "Source on GitHub",
  },
];

export const moreProjects: Project[] = [
  {
    title: "Seed Atlas",
    summary:
      "An unofficial Minecraft seed explorer. Enter a seed or scan one from a photo, then browse biomes, caves and predicted structures, and pin the places you want to find again.",
    meta: "Free · No accounts or ads",
    href: "/seed-atlas/support/",
    linkLabel: "How it works",
  },
  {
    title: "KlippaKlip",
    summary:
      "A desktop clipboard manager for the snippets, commands and prompts you use all the time. Opens from a global hotkey.",
    meta: "Desktop · Compose Multiplatform",
    href: "https://github.com/JJSwigut/KlippaKlip",
    linkLabel: "Source on GitHub",
  },
  {
    title: "x402 endpoints",
    summary: "Pay-per-call APIs that software agents can pay for themselves, one request at a time.",
    meta: "APIs · Railway",
  },
];

export interface Contribution {
  project: string;
  about: string;
  items: { label: string; href: string }[];
}

/** Merged pull requests only. */
export const contributions: Contribution[] = [
  {
    project: "Goose",
    about: "The open source AI agent that started at Block.",
    items: [
      {
        label: "Built search for the desktop chat view",
        href: "https://github.com/aaif-goose/goose/pull/1790",
      },
      {
        label: "Rewrote its highlighter as an overlay",
        href: "https://github.com/aaif-goose/goose/pull/2035",
      },
      {
        label: "Fixed recipes breaking on special characters",
        href: "https://github.com/aaif-goose/goose/pull/5796",
      },
      {
        label: "Fixed voice dictation provider selection",
        href: "https://github.com/aaif-goose/goose/pull/3862",
      },
      {
        label: "Fixed a window-focus shortcut conflict",
        href: "https://github.com/aaif-goose/goose/pull/5809",
      },
    ],
  },
  {
    project: "Compose Guard",
    about: "A Gradle plugin that catches Jetpack Compose performance regressions.",
    items: [
      {
        label: "Added the check for new unstable parameters",
        href: "https://github.com/j-roskopf/ComposeGuard/pull/9",
      },
    ],
  },
  {
    project: "Module Maker",
    about: "An IntelliJ and Android Studio plugin for generating Gradle modules.",
    items: [
      {
        label: "Added support for modules with custom file paths",
        href: "https://github.com/j-roskopf/ModuleMakerPlugin/pull/29",
      },
    ],
  },
];
