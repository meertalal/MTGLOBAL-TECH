import { BadgeHelp, CheckCircle2, HeartHandshake } from "lucide-react";
import CinematicHero, {
  type CinematicHeroHighlight,
} from "../../../components/shared/CinematicHero";

const faqHighlights: readonly CinematicHeroHighlight[] = [
  { label: "Quick Answers", Icon: BadgeHelp },
  { label: "Transparent Process", Icon: CheckCircle2 },
  { label: "Friendly Support", Icon: HeartHandshake },
];

const marqueeItems = [
  "Services",
  "Pricing",
  "Process",
  "Timeline",
  "Revisions",
  "Payments",
  "Support",
  "Launch",
] as const;

/**
 * FAQ hero — identical cinematic banner treatment to the services hero,
 * with FAQ copy.
 */
export default function FaqHero() {
  return (
    <CinematicHero
      titleId="faq-hero-title"
      bgImage="/image/background-image/global-network-wave-background.webp"
      eyebrow="Frequently Asked Questions"
      titleLines={["QUESTIONS?", "ANSWERED"]}
      scriptTagline="we're here to help"
      description="Find quick answers about our services, processes, pricing, and project delivery. If you still need help, feel free to reach out to us anytime."
      primaryCta={{ label: "Contact Us", href: "/contact" }}
      secondaryCta={{ label: "Ask a Question", href: "/contact#book-a-call" }}
      highlights={faqHighlights}
      marqueeItems={marqueeItems}
    />
  );
}
