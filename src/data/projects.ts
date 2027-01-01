import type { Project } from "@/components/Gallery";
import { hopin, hobbymate } from "./career";

export const websites: Project[] = [
  {
    kind: "Website",
    title: hopin.company,
    stack: hopin.stack,
    cover: "/images/hopin-cover.webp",
    description: "A weekly coffee club for meeting people in Sydney.",
    href: "/showcase/websites/hopin",
    image: "/images/hopin.webp",
  },
  {
    kind: "Website",
    title: hobbymate.company,
    stack: hobbymate.stack,
    description: "Find people nearby to learn from and share your skills with.",
    href: "https://www.heyhobbymate.com",
    image: "/images/hobbymate.webp",
    icon: true,
  },
];

export const games: Project[] = [
  {
    kind: "Game",
    title: "Evolution · The First Drop",
    shortTitle: "Evolution",
    stack: ["TypeScript", "React", "Three.js", "WebGL 2"],
    description: "Explore an underwater world with a keyboard and WebGL 2.",
    href: "/evolution.html",
    image: "/images/evolution.webp",
  },
];
