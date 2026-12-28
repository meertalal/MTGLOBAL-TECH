import { Link } from "react-router-dom";
import { BriefcaseBusiness, Cpu, Layers3 } from "lucide-react";
import CtaButton from "../../../components/layout/navbar/CtaButton";
import { pageHeroDirectTopClass } from "../../../components/shared/section.styles";
import "../../services/services-hero.css";

const portfolioHighlights = [
  { label: "Live Client Products", Icon: BriefcaseBusiness },
  { label: "Web, Mobile & AI", Icon: Layers3 },
  { label: "Modern Tech Stacks", Icon: Cpu },
] as const;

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
 * hero (same markup classes + services-hero.css), with portfolio copy.
 */
export default function PortfolioHero() {
  return (
    <section
      aria-labelledby="portfolio-hero-title"
      data-no-reveal
      className={`${pageHeroDirectTopClass} services-hero relative isolate flex min-h-[92svh] flex-col overflow-hidden bg-[#0d0d0d] lg:min-h-[88svh]`}
    >
      {/* Full-bleed background image */}
      <img
        src="/image/portfolio-page/herosection-background.webp"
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
          Portfolio &amp; Case Studies
          <span
            aria-hidden="true"
            className="h-px w-10 bg-gradient-to-r from-[#ffc50a]/60 to-transparent sm:w-14"
          />
        </p>

        {/* Display heading */}
        <h1
          id="portfolio-hero-title"
          className="mt-5 font-oswald font-bold uppercase leading-[0.95] tracking-[-0.01em] text-white"
        >
          <span className="outline-title block" data-text="INNOVATIVE">
            INNOVATIVE
          </span>
          <span className="outline-title block" data-text="PROJECTS">
            PROJECTS
          </span>
          <span className="services-hero-script mt-3 block font-hand text-[clamp(22px,5vw,48px)] font-normal normal-case leading-[1.1] tracking-normal text-[#ffc50a]/90">
            that create real impact
          </span>
        </h1>

        {/* Description */}
        <p className="services-hero-desc mt-6 max-w-[560px] font-hand text-[17px] leading-[1.7] text-white/60 sm:text-lg">
          Selected work across web applications, mobile apps, AI platforms,
          and SaaS products for clients worldwide.
        </p>

        {/* CTAs */}
        <div className="services-hero-cta mt-8 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:items-center">
          <CtaButton label="Start Your Project" href="/contact" className="max-lg:self-start" />
          <Link
            to="#featured-projects"
            className="inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-full border border-white/15 px-7 font-oswald text-[13px] font-semibold uppercase tracking-[0.04em] text-white/85 transition duration-200 hover:border-[#ffc50a] hover:text-[#ffc50a] min-[480px]:min-h-12"
          >
            Explore Projects
          </Link>
        </div>

        {/* Highlights */}
        <ul className="services-hero-features mt-8 flex flex-wrap items-center gap-y-3 font-hand text-sm text-white/60 sm:text-base">
          {portfolioHighlights.map(({ label, Icon }, index) => (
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
              {index < portfolioHighlights.length - 1 && (
                <span
                  aria-hidden="true"
                  className="mr-4 hidden h-4 w-px bg-white/15 sm:mr-5 sm:block"
                />
              )}
            </li>
          ))}
        </ul>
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
