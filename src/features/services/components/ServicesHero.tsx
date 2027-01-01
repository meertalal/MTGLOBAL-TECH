import { Bot, Code2, TrendingUp } from "lucide-react";
import CinematicHero, {
  type CinematicHeroHighlight,
} from "../../../components/shared/CinematicHero";

const serviceHighlights: readonly CinematicHeroHighlight[] = [
  { label: "Web & Mobile Apps", Icon: Code2 },
  { label: "AI & Automation", Icon: Bot },
  { label: "Growth & Support", Icon: TrendingUp },
];

const marqueeItems = [
  "Websites",
  "Web Apps",
  "Mobile Apps",
  "AI Automation",
  "Chatbots",
  "Cloud Systems",
  "SEO & Marketing",
  "Ongoing Support",
] as const;

/**
 * Services hero — full-bleed cinematic banner: cover background image,
 * oversized stacked display heading, handwritten intro, CTAs and a
 * bottom keyword marquee.
 */
export default function ServicesHero() {
  return (
    <CinematicHero
      titleId="services-hero-title"
      bgImage="/image/service-page/herosection-background.webp"
      eyebrow="Services & Digital Solutions"
      titleLines={["DIGITAL", "SOLUTIONS"]}
      scriptTagline="for business growth"
      description="Complete digital solutions including websites, mobile apps, AI automation, and cloud systems built to help your business grow faster."
      primaryCta={{ label: "Explore Services", href: "#services" }}
      highlights={serviceHighlights}
      marqueeItems={marqueeItems}
    />
  );
}
