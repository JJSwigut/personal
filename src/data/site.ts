// Site-wide metadata and homepage copy.

export const site = {
  name: "Joshua Swigut",
  shortName: "Joshua Swigut",
  role: "Android Engineer",
  location: "Salt Lake City, UT",
  email: "jjswigut@gmail.com",
  url: "https://jjswigut.com",
  description:
    "Joshua Swigut — Android engineer building mobile products that feel tactile, deliberate, and alive.",
} as const;

export const hero = {
  eyebrow: "Android Engineer · Personal Internet Home",
  headline: ["I build apps that feel ", "tactile,", " deliberate & alive."],
  body: "Android engineer shipping mobile products people actually feel — with a soft spot for developer experience, side experiments, and the odd internet artifact.",
  primaryCta: { label: "View Selected Work", href: "#work" },
} as const;

export const pointOfView = {
  quote: [
    "The best software feels like it was ",
    "made by hand",
    " — fast, honest, and quietly considered down to the last detail.",
  ],
  pillars: [
    {
      title: "Craft over noise",
      body: "I sweat the small interactions — motion, timing, haptics, empty states. The stuff users don't notice until it's missing.",
    },
    {
      title: "Developer experience",
      body: "Good products come from happy teams. I invest in tooling, architecture, and DX so shipping stays fast and fun.",
    },
    {
      title: "Always building",
      body: "Side experiments, dApps, and tiny tools keep my hands dirty and my taste sharp. The web should be a place to tinker.",
    },
  ],
} as const;

export const closing = {
  eyebrow: "Let's connect",
  headline: ["Got something", "worth building?"],
} as const;

export const nav = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Experiments", href: "/experiments" },
  { label: "Writings", href: "/writings" },
] as const;
