import { githubSnapshot } from "@/data/github";
import type { SocialLink } from "@/types";

const { profile } = githubSnapshot;

export const site = {
  name: profile.name,
  role: "Software Engineer",
  location: "Dhaka, Bangladesh",
  avatar: "/images/tanim-bin-aziz-avatar.webp",
  website: profile.blog,
};

export const socials: SocialLink[] = [
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: "https://linkedin.com/in/tanimbinaziz" },
  { label: "Email", href: "mailto:tanimbinaziz145@gmail.com" },
];
