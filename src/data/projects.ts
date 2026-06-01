export interface Project {
  title: string;
  summary: string;
  tags: string[];
  href: string;
}

export const projects: Project[] = [
  {
    title: "ShiftKey Wallet",
    summary:
      "A consumer wallet built for trust and everyday utility — earned-wage access with the polish of a flagship fintech app.",
    tags: ["Android", "Fintech"],
    href: "https://play.google.com/store/apps/details?id=com.branchapp.shiftkeywallet",
  },
  {
    title: "Paymint",
    summary:
      "Instant payouts and banking for the gig economy, designed to make money movement feel immediate and certain.",
    tags: ["Android", "Payments"],
    href: "https://play.google.com/store/apps/details?id=com.branchapp.paymint",
  },
  {
    title: "Uber Pro Card",
    summary:
      "A co-branded debit experience for Uber drivers — rewards, cashback, and banking woven into one daily-driver card.",
    tags: ["Android", "Banking"],
    href: "https://play.google.com/store/apps/details?id=com.branchapp.uberprocard",
  },
  {
    title: "Nursa Direct",
    summary:
      "Same-day pay for healthcare professionals, getting nurses paid the moment a shift ends.",
    tags: ["Android", "Healthcare"],
    href: "https://play.google.com/store/apps/details?id=com.branchapp.nursacard",
  },
  {
    title: "Branch",
    summary:
      "The workforce platform underneath it all — faster payments and financial tools for hourly teams at scale.",
    tags: ["Android", "Platform"],
    href: "https://play.google.com/store/apps/details?hl=en_US&id=com.branchmessenger",
  },
];
