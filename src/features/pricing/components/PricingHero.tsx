import { BadgeCheck, Clock3, ShieldCheck } from "lucide-react";
import CinematicHero, {
  type CinematicHeroHighlight,
} from "../../../components/shared/CinematicHero";

const pricingHighlights: readonly CinematicHeroHighlight[] = [
  { label: "Clear & Transparent", Icon: ShieldCheck },
  { label: "Fast Delivery", Icon: Clock3 },
  { label: "Quality Guaranteed", Icon: BadgeCheck },
];

const marqueeItems = [
  "Website Packages",
  "Web Apps",
  "Mobile Apps",
  "AI Automation",
  "Hourly Rate",
  "Custom Quote",
  "Monthly Care",
  "Ongoing Support",
] as const;

/**
 * Pricing hero — identical cinematic banner treatment to the services
 * hero, with pricing copy.
 */
export default function PricingHero() {
  return (
    <CinematicHero
      titleId="pricing-hero-title"
      bgImage="/image/background-image/all-hero-section.webp"
      eyebrow="Pricing & Packages"
      titleLines={["FLEXIBLE", "PRICING"]}
      scriptTagline="for your project"
      description="Transparent, competitive, and tailored to your business needs. Choose a package, request a custom quote, or talk to us for a personalized solution."
      primaryCta={{ label: "Get a Free Quote", href: "/contact" }}
      secondaryCta={{ label: "View Packages", href: "#pricing" }}
      highlights={pricingHighlights}
      marqueeItems={marqueeItems}
    />
  );
}
