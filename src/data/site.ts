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
  headline: ["I build ", "money apps", " for Android."],
  body: "I lead Android for Cash App's kids' accounts. Before that I worked on the wallets that pay nurses, Uber drivers and gig workers. On my own time I make apps for tides and lifting.",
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
      label: "Android lead",
      body: "Sprout, plus the wider Families account and safety systems.",
    },
    {
      label: "Beyond Android",
      body: "I ship features across server, iOS, web and protos too, when that's what it takes to get them out.",
    },
    {
      label: "Tooling",
      body: "Internal talks and AI-assisted developer tools that other engineers on the team use.",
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
