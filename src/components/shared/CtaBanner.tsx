import { useId } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import "./cta-banner.css";

type CtaBannerProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  supportNote?: string;
  sectionHeaderStyle?: boolean;
};

/**
 * Dark cinematic "Ready to Start?" CTA banner shared by all pages.
 */
export default function CtaBanner({
  eyebrow = "Ready to Start?",
  title = "Let's Build Something Amazing Together",
  description = "From idea to global success: websites, apps, AI and automation built for real business impact.",
  supportNote = "Clients across multiple countries and time zones.",
  sectionHeaderStyle = false,
}: CtaBannerProps) {
  const titleId = useId();
  return (
    <section aria-labelledby={sectionHeaderStyle ? titleId : undefined} className="cta-banner relative isolate w-full overflow-hidden bg-[#0d0d0d] px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
      {/* Background image — dimmed landmarks */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src="/image/background-image/around-the-world-landmarks-dark.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full animate-slow-zoom object-cover object-right opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d0d] via-[#0d0d0d]/70 to-[#0d0d0d]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-transparent to-[#0d0d0d]/50" />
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
          className={`cta-banner-plus pointer-events-none absolute hidden h-3 w-3 text-[#ffc50a]/30 md:block ${pos}`}
          style={{ animationDelay: `${i * 0.6}s` }}
        >
          <path
            d="M6 0v12M0 6h12"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
      ))}

      <div className="relative w-full">
        <Reveal>
          <div className="max-w-3xl">
            {/* Copy column */}
            <div>
              {sectionHeaderStyle ? (
                <SectionHeader
                  titleId={titleId}
                  eyebrow={eyebrow}
                  title={title}
                  description={description}
                  className="mb-0"
                />
              ) : (
                <>
                  <div className="mb-3 flex items-center gap-2.5 font-oswald text-[11px] font-medium uppercase tracking-[0.28em] text-[#ffc50a]">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-[#ffc50a]" />
                    {eyebrow}
                    <span aria-hidden="true" className="h-px w-10 bg-white/15" />
                  </div>
                  <h2 data-text={title} className="outline-title">
                    {title}
                  </h2>
                  <p className="mt-4 max-w-xl font-hand text-[14px] leading-[1.7] text-white/55 sm:text-[15px]">
                    {description}
                  </p>
                </>
              )}

              <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                <Link
                  to="/contact"
                  className="about-hero-quote-cta group inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-[#ffc50a] px-7 font-oswald text-[13px] font-semibold uppercase tracking-[0.04em] text-[#141414] transition duration-200 hover:border-[#ffc50a] hover:bg-[#141414] hover:text-white"
                >
                  Schedule a Call
                  <ArrowRight
                    size={16}
                    className="h-[26px] w-[26px] rounded-full bg-[#141414] p-1.5 text-white transition group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              <p className="mt-6 flex items-center gap-2 font-hand text-[11px] font-medium text-white/40 sm:text-xs">
                <span
                  aria-hidden="true"
                  className="h-1 w-1 rotate-45 bg-[#ffc50a]/70"
                />
                {supportNote}
                <span
                  aria-hidden="true"
                  className="h-1 w-1 rotate-45 bg-[#ffc50a]/70"
                />
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
