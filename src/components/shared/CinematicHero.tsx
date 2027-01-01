import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import type { LucideIcon } from "lucide-react";
import CtaButton from "../layout/navbar/CtaButton";
import { pageHeroDirectTopClass } from "./section.styles";
import "../../features/services/services-hero.css";

export type CinematicHeroHighlight = {
  label: string;
  Icon: LucideIcon;
};

export type CinematicHeroCta = {
  label: string;
  href: string;
};

type CinematicHeroProps = {
  /** id used by aria-labelledby on the h1 — keep it unique per page. */
  titleId: string;
  bgImage: string;
  eyebrow: ReactNode;
  eyebrowIcon?: LucideIcon;
  /** Outline title words rendered one per line (already uppercase). */
  titleLines: readonly string[];
  /** Handwritten gold tagline under the title. */
  scriptTagline: string;
  description: string;
  marqueeItems: readonly string[];
  primaryCta?: CinematicHeroCta;
  secondaryCta?: CinematicHeroCta;
  highlights?: readonly CinematicHeroHighlight[];
  /** Extra content between the description and the CTAs (e.g. meta info). */
  children?: ReactNode;
};

/**
 * Shared cinematic page hero — full-bleed background, dark overlays, gold
 * glow, outline title, handwritten copy, CTAs, highlights and the bottom
 * keyword marquee. Used by the services-style page heroes.
 */
export default function CinematicHero({
  titleId,
  bgImage,
  eyebrow,
  eyebrowIcon: EyebrowIcon,
  titleLines,
  scriptTagline,
  description,
  marqueeItems,
  primaryCta,
  secondaryCta,
  highlights,
  children,
}: CinematicHeroProps) {
  return (
    <section
      aria-labelledby={titleId}
      data-no-reveal
      className={`${pageHeroDirectTopClass} services-hero relative isolate flex min-h-[92svh] flex-col overflow-hidden bg-[#0d0d0d] lg:min-h-[88svh]`}
    >
      {/* Full-bleed background image */}
      <img
        src={bgImage}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        loading="eager"
        decoding="async"
        className="services-hero-bg pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-40"
      />
      {/* Cinematic overlays: top for navbar, left for text, bottom fade into marquee */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0d0d0d] via-[#0d0d0d]/82 to-[#0d0d0d]/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-transparent to-[#0d0d0d]/70"
      />
      {/* Warm gold glow top-right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-8%] h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(255,197,10,0.14),transparent_65%)] blur-2xl"
      />
      {/* Faint dot texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_70%_60%_at_30%_35%,black,transparent)]"
      />

      {/* Content */}
      <div className="services-hero-content relative z-10 mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-center px-4 pb-16 pt-10 min-[480px]:px-5 sm:px-6 sm:pb-20 sm:pt-16 lg:px-10 lg:pt-20 xl:px-14 xl:pt-24">
        {/* Eyebrow */}
        <p className="services-hero-eyebrow flex items-center gap-3 font-oswald text-[11px] font-semibold uppercase tracking-[0.32em] text-[#ffc50a] sm:text-xs">
          <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-[#ffc50a]" />
          {EyebrowIcon ? (
            <EyebrowIcon size={14} strokeWidth={1.8} aria-hidden="true" className="shrink-0" />
          ) : null}
          {eyebrow}
          <span
            aria-hidden="true"
            className="h-px w-10 bg-gradient-to-r from-[#ffc50a]/60 to-transparent sm:w-14"
          />
        </p>

        {/* Display heading */}
        <h1
          id={titleId}
          className="mt-5 font-oswald font-bold uppercase leading-[0.95] tracking-[-0.01em] text-white"
        >
          {titleLines.map((word) => (
            <span key={word} className="outline-title block" data-text={word}>
              {word}
            </span>
          ))}
          <span className="services-hero-script mt-3 block font-hand text-[clamp(22px,5vw,48px)] font-normal normal-case leading-[1.1] tracking-normal text-[#ffc50a]/90">
            {scriptTagline}
          </span>
        </h1>

        {/* Description */}
        <p className="services-hero-desc mt-6 max-w-[560px] font-hand text-[17px] leading-[1.7] text-white/60 sm:text-lg">
          {description}
        </p>

        {children}

        {/* CTAs */}
        {primaryCta || secondaryCta ? (
          <div className="services-hero-cta mt-8 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:items-center">
            {primaryCta ? (
              <CtaButton label={primaryCta.label} href={primaryCta.href} className="max-lg:self-start" />
            ) : null}
            {secondaryCta ? (
              <Link
                to={secondaryCta.href}
                className="inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-full border border-white/15 px-7 font-oswald text-[13px] font-semibold uppercase tracking-[0.04em] text-white/85 transition duration-200 hover:border-[#ffc50a] hover:text-[#ffc50a] min-[480px]:min-h-12"
              >
                {secondaryCta.label}
              </Link>
            ) : null}
          </div>
        ) : null}

        {/* Highlights */}
        {highlights && highlights.length > 0 ? (
          <ul className="services-hero-features mt-8 flex flex-wrap items-center gap-y-3 font-hand text-sm text-white/60 sm:text-base">
            {highlights.map(({ label, Icon }, index) => (
              <li key={label} className="flex items-center">
                <span className="inline-flex items-center gap-2 pr-4 sm:pr-5">
                  <Icon
                    size={16}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className="shrink-0 text-[#ffc50a]"
                  />
                  {label}
                </span>
                {index < highlights.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="mr-4 hidden h-4 w-px bg-white/15 sm:mr-5 sm:block"
                  />
                )}
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      {/* Bottom keyword marquee */}
      <div className="services-hero-marquee relative z-10 border-t border-white/[0.08] bg-[#0d0d0d]/70 backdrop-blur-sm">
        <div className="services-hero-marquee-viewport flex overflow-hidden py-3.5">
          <div className="services-hero-marquee-track flex shrink-0 items-center gap-8 pr-8">
            {[...marqueeItems, ...marqueeItems].map((item, index) => (
              <span
                key={`${item}-${index}`}
                className="flex items-center gap-8 whitespace-nowrap font-oswald text-[11px] font-medium uppercase tracking-[0.3em] text-white/40"
              >
                {item}
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rotate-45 bg-[#ffc50a]/60"
                />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
