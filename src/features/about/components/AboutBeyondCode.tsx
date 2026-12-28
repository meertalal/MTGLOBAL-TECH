import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "../../../components/shared/Reveal";
import SectionHeader from "../../../components/shared/SectionHeader";
import {
  innerContainerClass,
  innerSectionClass,
} from "../../../components/shared/section.styles";
import { aboutBeyondCopy } from "../data/about-page.data";

export default function AboutBeyondCode() {
  return (
    <section
      id="beyond-code"
      aria-labelledby="about-beyond-title"
      className={`${innerSectionClass} relative isolate w-full overflow-hidden bg-[#0d0d0d]`}
    >
      {/* Blueprint corner plus marks */}
      {[
        "left-4 top-4",
        "right-4 top-4",
        "bottom-4 left-4",
        "bottom-4 right-4",
      ].map((pos, i) => (
        <svg
          key={pos}
          aria-hidden="true"
          viewBox="0 0 12 12"
          className={`bc-plus pointer-events-none absolute hidden h-3 w-3 text-[#ffc50a]/30 md:block ${pos}`}
          style={{ animationDelay: `${i * 0.6}s` }}
        >
          <path
            d="M6 0v12M0 6h12"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
      ))}
      {/* Giant outline watermark */}
      <div
        aria-hidden="true"
        className="bc-watermark pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none overflow-hidden"
      >
        <p className="whitespace-nowrap text-center font-oswald text-[8vw] font-bold uppercase leading-none tracking-tight text-transparent opacity-[0.07] [-webkit-text-stroke:1px_rgba(255,197,10,0.55)]">
          Full Stack Developer
        </p>
      </div>

      {/* Blueprint dot texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.05] [background-image:radial-gradient(rgba(255,197,10,0.8)_1px,transparent_1px)] [background-size:22px_22px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-[44rem] -translate-x-1/2 rounded-full bg-[#ffc50a]/[0.06] blur-3xl"
      />
      <div className={`${innerContainerClass} relative`}>
        {/* Cinematic side labels */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-2 top-1/2 hidden -translate-y-1/2 -rotate-90 font-oswald text-[10px] font-semibold uppercase tracking-[0.5em] text-white/15 lg:block xl:-left-6"
        >
          Mir Talal
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-2 top-1/2 hidden -translate-y-1/2 rotate-90 font-oswald text-[10px] font-semibold uppercase tracking-[0.5em] text-white/15 lg:block xl:-right-6"
        >
          Freelance Developer
        </span>

        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <SectionHeader
              titleId="about-beyond-title"
              eyebrow={aboutBeyondCopy.eyebrow}
              title={aboutBeyondCopy.title}
              description={aboutBeyondCopy.description}
            />

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to={aboutBeyondCopy.cta.href}
                className="about-hero-quote-cta group inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-[#ffc50a] px-7 font-oswald text-[13px] font-semibold uppercase tracking-[0.04em] text-[#141414] transition duration-200 hover:border-[#ffc50a] hover:bg-[#141414] hover:text-white"
              >
                {aboutBeyondCopy.cta.label}
                <ArrowRight
                  size={16}
                  className="h-[26px] w-[26px] rounded-full bg-[#141414] p-1.5 text-white transition group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <span className="group inline-flex items-center gap-2.5">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
                </span>
                <span className="hand-note text-sm text-white/80 transition-colors duration-300 group-hover:text-white">
                  {aboutBeyondCopy.availability}
                </span>
                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-gradient-to-r from-emerald-400/60 to-transparent transition-all duration-300 group-hover:w-12"
                />
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
