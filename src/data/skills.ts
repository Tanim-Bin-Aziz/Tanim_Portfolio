import { CodeXml, GitBranch, Palette } from "lucide-react";
import type { Skill } from "@/types";

export const skills: Skill[] = [
  { name: "HTML", color: "#e34f26", icon: CodeXml },
  { name: "CSS", color: "#264de4", icon: Palette },
  { name: "JavaScript", logo: "/logos/javascript.svg" },
  { name: "TypeScript", logo: "/logos/typescript.svg" },
  { name: "Python", logo: "/logos/python.svg" },
  { name: "React", logo: "/logos/react.svg" },
  { name: "Next.js", logo: "/logos/nextjs.svg", mono: true, wide: true },
  { name: "Tailwind CSS", logo: "/logos/tailwindcss.svg" },
  { name: "Node.js", logo: "/logos/nodejs.svg" },
  { name: "Express.js", logo: "/logos/express.svg", mono: true, wide: true },
  { name: "MySQL", logo: "/logos/mysql.svg" },
  { name: "PostgreSQL", logo: "/logos/postgresql.svg" },
  { name: "MongoDB", logo: "/logos/mongodb.svg" },
  { name: "Redis", logo: "/logos/redis.svg" },
  { name: "Prisma", logo: "/logos/prisma.svg", mono: true },
  { name: "Supabase", logo: "/logos/supabase.svg" },
  { name: "Firebase", logo: "/logos/firebase.svg" },
  { name: "Git", color: "#f05032", icon: GitBranch },
  { name: "GitHub", logo: "/logos/github.svg", mono: true },
  { name: "Postman", logo: "/logos/postman.svg" },
  { name: "Figma", logo: "/logos/figma.svg" },
  { name: "VS Code", logo: "/logos/vscode.svg" },
  { name: "Docker", logo: "/logos/docker.svg" },
];
