import { githubSnapshot } from "@/data/github";
import type { SocialLink } from "@/types";

const { profile } = githubSnapshot;

export const site = {
  name: profile.name,
  role: "Software Engineer",
  location: "Dhaka, Bangladesh",
  avatar: "/images/tanim-bin-aziz-avatar.webp",
  avatarFull: { src: "/images/tanim-bin-aziz-full.webp", width: 1165, height: 1350 },
  website: profile.blog,
};

export const socials: SocialLink[] = [
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: "https://linkedin.com/in/tanimbinaziz" },
  { label: "Email", href: "mailto:tanimbinaziz145@gmail.com" },
];
