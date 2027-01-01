import { CalendarDays } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import CinematicHero from "../../../components/shared/CinematicHero";
import type { LegalDoc } from "../../../data/legal.data";

const marqueeItems = [
  "Privacy",
  "Terms",
  "Cookies",
  "Data",
  "Security",
  "Contact",
] as const;

type LegalHeroProps = {
  doc: LegalDoc;
  icon: LucideIcon;
};

/**
 * Legal hero — shared cinematic banner with legal copy.
 */
export default function LegalHero({ doc, icon }: LegalHeroProps) {
  const titleWords = doc.title.toUpperCase().split(" ");

  return (
    <CinematicHero
      titleId="legal-hero-title"
      bgImage="/image/background-image/global-network-wave-background.webp"
      eyebrow={doc.eyebrow}
      eyebrowIcon={icon}
      titleLines={titleWords}
      scriptTagline="the fine print"
      description={doc.description}
      primaryCta={{ label: "Contact Us", href: "/contact" }}
      secondaryCta={{ label: "Back to Home", href: "/" }}
      marqueeItems={marqueeItems}
    >
      {/* Last updated meta */}
      <p className="mt-5 inline-flex items-center gap-2 font-hand text-sm text-white/50">
        <CalendarDays size={15} strokeWidth={1.8} aria-hidden="true" className="text-[#ffc50a]/80" />
        Last updated {doc.updated}
      </p>
    </CinematicHero>
  );
}
