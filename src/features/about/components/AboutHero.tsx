import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { aboutHero } from "../data/about-page.data";

const stats = [
  { value: "5+", label: "Years Experience" },
  { value: "100+", label: "Projects Built" },
  { value: "10+", label: "Global Markets" },
  { value: "6", label: "Core Services" },
] as const;

/**
 * About hero v2 — editorial split layout: serif intro, 3-line mixed-type
 * heading, U-shaped portrait panel, right-aligned stats.
 */
export default function AboutHero() {
  return (
    <section
      aria-labelledby="about-hero-title"
      data-no-reveal
      className="about-hero-v2 relative isolate overflow-hidden bg-[#141414] lg:-mt-[92px] lg:pt-[116px] xl:pt-[116px] min-[1920px]:-mt-[100px] min-[1920px]:pt-[124px] min-[2560px]:-mt-[108px] min-[2560px]:pt-[132px]"
    >
      {/* Soft warm glow at the top right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(255,197,10,0.12)_0%,rgba(255,197,10,0.04)_40%,transparent_70%)]"
      />
      {/* Ghost watermark behind the portrait */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-6 hidden -translate-x-1/2 select-none font-oswald text-[clamp(120px,22vw,300px)] font-bold uppercase leading-none tracking-tight text-transparent lg:block"
        style={{ WebkitTextStroke: "1px rgba(255,197,10,0.07)" }}
      >
        About
      </span>
      {/* Faint blueprint dot texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.5] [background-image:radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]"
      />
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-4 pb-10 pt-0 min-[480px]:px-5 sm:px-6 sm:pb-12 sm:pt-0 lg:px-10 lg:pb-14 lg:pt-20">
        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-[1.02fr_minmax(280px,500px)_0.98fr] lg:items-start lg:gap-2">
          {/* Intro + heading — top-left */}
          <div className="about-hero-in relative z-20 lg:row-start-1 lg:col-start-1 lg:pr-12" style={{ animationDelay: "80ms" }}>
            {/* Same eyebrow pattern as home page sections */}
            <div className="about-hero-eyebrow mb-4 flex items-center justify-center gap-2.5 font-oswald text-[clamp(14px,3.5vw,18px)] font-medium uppercase tracking-[0.3em] text-[#ffc50a] lg:justify-start lg:text-[11px] lg:tracking-[0.28em]">
              <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-[#ffc50a] max-lg:translate-y-2" />
              <span className="inline-block max-lg:translate-y-2">About Us</span>
              <span aria-hidden="true" className="h-px w-10 bg-white/15" />
            </div>

            <h1
              id="about-hero-title"
              className="text-center font-oswald text-[clamp(48px,13vw,88px)] font-bold uppercase leading-[0.95] tracking-[-0.01em] text-white lg:text-left lg:text-[clamp(40px,4.4vw,64px)] lg:leading-[0.98]"
            >
              <span className="outline-title block" data-text="BUILDING">
                BUILDING
              </span>
              <span className="outline-title outline-title-gold relative" data-text="digital">
                digital
              </span>
              <span className="outline-title block" data-text="PRODUCTS">
                PRODUCTS
              </span>
              <span className="about-hero-title-echo" aria-hidden="true">
                <span className="about-hero-echo-word">BUILDING</span>
                <span className="about-hero-echo-word">digital</span>
                <span className="about-hero-echo-word">PRODUCTS</span>
              </span>
            </h1>
          </div>

          {/* U-shaped portrait panel — overlaps the heading slightly */}
          <div className="about-hero-in relative z-10 lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:-ml-10 lg:-mt-8" style={{ animationDelay: "200ms" }}>
            {/* Ambient glow behind the panel */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-8 rounded-full bg-[radial-gradient(ellipse,rgba(255,197,10,0.1),transparent_65%)]"
            />
            <div className="about-hero-panel group relative mx-auto aspect-[3/3.5] w-full max-w-[340px] overflow-hidden rounded-b-[999px] rounded-t-[2rem] bg-[#1a1a1a] sm:max-w-[400px] lg:max-w-none">
              {/* Soft inner glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,197,10,0.08),transparent_55%)]"
              />
              {/* Gold hairline at the panel top */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#ffc50a]/60 to-transparent"
              />
              <img
                loading="eager"
                fetchPriority="high"
                decoding="async"
                src={aboutHero.image}
                alt="Mir Talal, freelance web and AI developer"
                className="absolute inset-0 h-full w-full object-cover object-[50%_14%] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              {/* Cinematic light sweep */}
              <span
                aria-hidden="true"
                className="about-hero-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/[0.09] to-transparent"
              />
              {/* Bottom scrim for the caption */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#0d0d0d]/90 via-[#0d0d0d]/40 to-transparent"
              />
              {/* Name caption */}
              <div className="pointer-events-none absolute inset-x-0 bottom-9 flex flex-col items-center text-center">
                <p className="about-hero-name font-oswald text-base font-bold uppercase tracking-[0.14em] text-white">
                  Mir Talal
                </p>
                <p className="about-hero-name-sub mt-1 font-oswald text-[12px] font-medium uppercase tracking-[0.24em] text-[#ffc50a]/90">
                  Founder &amp; Lead Developer
                </p>
              </div>
              {/* Inner hairline frame */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 overflow-hidden rounded-b-[999px] rounded-t-[1.5rem] border border-white/[0.06]"
              />
              {/* Gold ticks at the panel base */}
              <i className="pointer-events-none absolute bottom-14 left-4 h-4 w-4 border-b border-l border-[#ffc50a]/50" aria-hidden="true" />
              <i className="pointer-events-none absolute bottom-14 right-4 h-4 w-4 border-b border-r border-[#ffc50a]/50" aria-hidden="true" />
              {/* Gold ticks at the panel top */}
              <i className="pointer-events-none absolute left-4 top-14 h-4 w-4 border-l border-t border-[#ffc50a]/50" aria-hidden="true" />
              <i className="pointer-events-none absolute right-4 top-14 h-4 w-4 border-r border-t border-[#ffc50a]/50" aria-hidden="true" />
            </div>
            {/* Rotating seal badge */}
            <div className="about-hero-badge pointer-events-none absolute -right-6 top-6 z-10 hidden h-24 w-24 sm:block" aria-hidden="true">
              <svg viewBox="0 0 100 100" className="h-full w-full">
                <defs>
                  <path
                    id="about-badge-circle"
                    d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0"
                    fill="none"
                  />
                </defs>
                <circle cx="50" cy="50" r="49" fill="#0d0d0d" stroke="#ffc50a" strokeOpacity="0.35" />
                <circle
                  cx="50"
                  cy="50"
                  r="27"
                  fill="none"
                  stroke="#ffc50a"
                  strokeOpacity="0.25"
                  strokeDasharray="2 4"
                />
                <text
                  fontSize="8"
                  fontWeight="600"
                  letterSpacing="2.6"
                  fill="#ffc50a"
                  style={{ fontFamily: "Oswald, sans-serif" }}
                >
                  <textPath href="#about-badge-circle">
                    OPEN FOR PROJECTS • LET&apos;S TALK •
                  </textPath>
                </text>
              </svg>
              <span className="absolute inset-0 m-auto h-2.5 w-2.5 rotate-45 bg-[#ffc50a]" />
            </div>
          </div>

          {/* Description + CTA — below heading, same left column */}
          <div className="about-hero-in relative z-20 lg:col-start-1 lg:row-start-2 lg:-mt-20 lg:pr-12" style={{ animationDelay: "320ms" }}>
            <p className="hero-description max-w-md font-hand text-[17px] leading-[1.7] text-white/55">
              {aboutHero.description}
            </p>

            <Link
              to="/contact"
              className="about-hero-quote-cta group mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-[#ffc50a] px-7 font-oswald text-[13px] font-semibold uppercase tracking-[0.04em] text-[#141414] transition duration-200 hover:border-[#ffc50a] hover:bg-[#141414] hover:text-white"
            >
              Get a Free Quote
              <ArrowRight
                size={16}
                className="h-[26px] w-[26px] rounded-full bg-[#141414] p-1.5 text-white transition group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Stats — right column, right-aligned */}
          <div className="about-hero-stats about-hero-in relative z-10 flex w-full flex-col gap-5 lg:col-start-3 lg:row-start-1 lg:row-span-2 lg:items-end lg:justify-start lg:pt-4" style={{ animationDelay: "240ms" }}>
            <p className="mb-1 flex items-center justify-center gap-2.5 font-oswald text-[10px] font-medium uppercase tracking-[0.28em] text-[#ffc50a]/80 lg:justify-end">
              <span aria-hidden="true" className="h-px w-8 bg-white/15" />
              Track Record
            </p>
            <div className="about-hero-stat-grid grid w-full grid-cols-4 gap-x-2 gap-y-5 sm:gap-x-6 lg:flex lg:w-full lg:flex-col lg:items-end lg:gap-5">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={`about-stat group/stat text-center lg:text-right ${index > 0 ? "lg:border-t lg:border-white/[0.08] lg:pt-4" : ""}`}
                >
                  <p className="font-oswald text-[clamp(26px,7vw,44px)] font-bold leading-none tracking-tight text-[#ffc50a] transition-colors duration-300 group-hover/stat:text-white lg:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 font-oswald text-[clamp(9px,2.4vw,13px)] font-medium uppercase leading-[1.3] tracking-[0.05em] text-white/45 lg:text-[10px] lg:leading-normal lg:tracking-[0.24em]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-1 flex items-center justify-center gap-2 font-oswald text-[10px] font-medium uppercase tracking-[0.22em] text-white/35 lg:justify-end">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              Remote · Worldwide
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
