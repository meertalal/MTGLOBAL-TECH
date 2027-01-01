import type { LucideIcon } from "lucide-react";
import CinematicHero, {
  type CinematicHeroCta,
  type CinematicHeroHighlight,
} from "../../../components/shared/CinematicHero";

type CaseStudyHeroHighlight = CinematicHeroHighlight;

type CaseStudyHeroProps = {
  eyebrow: string;
  icon: LucideIcon;
  title: string;
  description: string;
  highlights: readonly CaseStudyHeroHighlight[];
  marqueeItems: readonly string[];
  primaryCta?: CinematicHeroCta;
  secondaryCta?: CinematicHeroCta;
};

/**
 * Case study hero — shared cinematic banner with case study copy.
 */
export default function CaseStudyHero({
  eyebrow,
  icon,
  title,
  description,
  highlights,
  marqueeItems,
  primaryCta = { label: "Start a Similar Project", href: "/contact" },
  secondaryCta = { label: "All Projects", href: "/portfolio" },
}: CaseStudyHeroProps) {
  const titleWords = title.toUpperCase().split(" ");

  return (
    <CinematicHero
      titleId="case-study-hero-title"
      bgImage="/image/background-image/global-network-wave-background.webp"
      eyebrow={eyebrow}
      eyebrowIcon={icon}
      titleLines={titleWords}
      scriptTagline="the work behind the results"
      description={description}
      primaryCta={primaryCta}
      secondaryCta={secondaryCta}
      highlights={highlights}
      marqueeItems={marqueeItems}
    />
  );
}
