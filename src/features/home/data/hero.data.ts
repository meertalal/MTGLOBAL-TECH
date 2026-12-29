// Home hero content — edit text/links here.
import { sharedServices } from "../../../data/site.data";

export const heroData = {
  eyebrow: "I'm a",
  headline: "FULL-STACK DEVELOPER",
  tags: {
    left: "MIR TALAL BALOCH",
    right: "OPEN FOR PROJECTS",
  },
  bio: "I'm Mir Talal, a full-stack developer helping businesses in 8+ countries turn ideas into fast, reliable software. Websites, mobile apps, and AI tools, every pixel intentional, every feature ships.",
  ctas: [
    { label: "View My Work", to: "/portfolio", primary: true },
    { label: "Let's Talk", to: "/contact", primary: true },
  ],
  socials: [
    { label: "LINKEDIN.COM", key: "linkedin" },
    { label: "GITHUB.COM", key: "github" },
    { label: "INSTAGRAM.COM", key: "instagram" },
  ],
  marquee: sharedServices.map((service, index) => ({
    label: service.title,
    outline: index % 2 === 1,
  })),
  visual: {
    // Full portrait photo (shown in arch frame, bottom fades into background)
    photoSrc: "/image/profile.webp",
    photoAlt: "Mir Talal — full-stack developer",
    badge: "Available for projects",
  },
} as const;
