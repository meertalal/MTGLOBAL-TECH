import { BriefcaseBusiness, Cpu, Layers3 } from "lucide-react";
import CinematicHero, {
  type CinematicHeroHighlight,
} from "../../../components/shared/CinematicHero";

const portfolioHighlights: readonly CinematicHeroHighlight[] = [
  { label: "Live Client Products", Icon: BriefcaseBusiness },
  { label: "Web, Mobile & AI", Icon: Layers3 },
  { label: "Modern Tech Stacks", Icon: Cpu },
];

const marqueeItems = [
  "Web Applications",
  "Mobile Apps",
  "AI Platforms",
  "SaaS Products",
  "Dashboards",
  "E-Commerce",
  "API Development",
  "Cloud Systems",
] as const;

/**
 * Portfolio hero — identical cinematic banner treatment to the services
 * hero, with portfolio copy.
 */
export default function PortfolioHero() {
  return (
    <CinematicHero
      titleId="portfolio-hero-title"
      bgImage="/image/portfolio-page/herosection-background.webp"
      eyebrow="Portfolio & Case Studies"
      titleLines={["INNOVATIVE", "PROJECTS"]}
      scriptTagline="that create real impact"
      description="Selected work across web applications, mobile apps, AI platforms, and SaaS products for clients worldwide."
      primaryCta={{ label: "Start Your Project", href: "/contact" }}
      secondaryCta={{ label: "Explore Projects", href: "#featured-projects" }}
      highlights={portfolioHighlights}
      marqueeItems={marqueeItems}
    />
  );
}
