// Site-wide metadata and homepage copy.

export const site = {
  name: "Joshua Swigut",
  shortName: "Joshua Swigut",
  role: "Android Engineer",
  location: "Buffalo, NY",
  email: "jjswigut@gmail.com",
  url: "https://jjswigut.com",
  description:
    "Joshua Swigut is an Android engineer at Cash App, where he leads Android for kids' accounts. He also builds his own apps in Kotlin.",
} as const;

export const hero = {
  eyebrow: "Android at Cash App",
  headline: ["I build ", "money apps,", " Android first."],
  body: "I lead Android for Cash App's kids' accounts, and work on the iOS and backend sides too. Before that I built the wallets that pay nurses, Uber drivers and gig workers. Before that I ran restaurants.",
  primaryCta: { label: "See my projects", href: "#projects" },
} as const;

export const now = {
  eyebrow: "Now",
  company: "Cash App",
  parent: "Block, Inc.",
  role: "Software Engineer",
  headline: ["Cash App accounts for ", "kids 6 to 12", "."],
  body: "I work on Cash App Families and lead Android for Sprout, our parent-managed accounts for kids. It launched in April 2026: parents open and run the account, and kids get a debit card and savings that earn interest.",
  link: {
    label: "Read the launch announcement",
    href: "https://cash.app/press/managed-accounts-families",
  },
  highlights: [
    {
      label: "Parental controls",
      body: "Led the Android work on approved contacts and spending limits, the controls parents use to decide who can pay their kid and how much gets spent.",
    },
    {
      label: "Growth",
      body: "I build Families experiments across backend, iOS and Android, often going from idea to working code in a week or less. One onboarding change increased sponsors by 5.6%.",
    },
    {
      label: "Tooling",
      body: "Built the first version of Android bug reporting that starts from a screenshot, and taught Git worktrees to 56 engineers at our Mobile Developer Productivity Day.",
    },
  ],
} as const;

export const closing = {
  eyebrow: "Contact",
  headline: ["Want to talk?", "Email me."],
} as const;

export const nav = [
  { label: "Work", href: "/work" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Writings", href: "/writings" },
  { label: "Reading", href: "/reading" },
] as const;
