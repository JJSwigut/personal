export interface Social {
  label: string;
  href: string;
  /** Icon key resolved in SocialLinks.astro */
  icon: "x" | "linkedin" | "github" | "soundcloud" | "playstore" | "discord";
}

export const socials: Social[] = [
  { label: "X", href: "https://www.x.com/jjswigut", icon: "x" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/joshua-swigut-a91014158/",
    icon: "linkedin",
  },
  { label: "GitHub", href: "https://www.github.com/jjswigut", icon: "github" },
  { label: "SoundCloud", href: "https://www.soundcloud.com/swigut", icon: "soundcloud" },
  {
    label: "Play Store",
    href: "https://play.google.com/store/apps/developer?id=JJSwigut",
    icon: "playstore",
  },
  { label: "Discord", href: "https://discordapp.com/users/531452495738699786", icon: "discord" },
];
