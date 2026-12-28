export interface Job {
  company: string;
  role: string;
  dates: string;
  summary: string;
}

export const career: Job[] = [
  {
    company: "Cash App",
    role: "Software Engineer, L6",
    dates: "2024 to now",
    summary:
      "Families: onboarding, parental controls, funding and managed accounts for kids. Joined as an L4 and now build growth experiments across backend, iOS and Android.",
  },
  {
    company: "Branch",
    role: "Android Engineer 3",
    dates: "2021 to 2024",
    summary:
      "Helped create the white-label system behind the Uber Pro Card and Nursa Direct, led the main app's move to Jetpack Compose, and built cashback rewards.",
  },
  {
    company: "Red Robin",
    role: "Assistant General Manager",
    dates: "2018 to 2021",
    summary: "Helped run a restaurant with a staff of 75, right up until my first engineering job.",
  },
  {
    company: "Chipotle",
    role: "General Manager",
    dates: "2015 to 2018",
    summary: "Ran a restaurant and its team of 35.",
  },
];
