import { useEffect, useMemo, useRef, useState, type TouchEvent } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { projects } from "../../data/works.data";
import { innerContainerClass } from "../../../../components/shared/section.styles";
import { siteUrl } from "../../../../data/seo.data";
import Reveal from "../../../../components/shared/Reveal";
import SectionHeader from "../../../../components/shared/SectionHeader";
import { getCountryMarketFlag } from "../../../countries/countryMarketImages";
import { useCountryMarkets } from "../../../countries/useCountryMarkets";
import type { Project } from "../../types/works.types";
import { resolveImageUrl } from "../../../../utils/resolveImageUrl";

const CASE_EYEBROW = "SELECTED WORK";
const CASE_TITLE = "Where Ideas Take Shape";
const CASE_DESCRIPTION =
  "Bringing bold ideas to life through thoughtful design and innovative digital solutions.";
const AUTO_PLAY_MS = 5000;
const FALLBACK_FLAGS: Record<string, string> = {
  Bahrain: "🇧🇭",
  Canada: "🇨🇦",
  Australia: "🇦🇺",
  USA: "🇺🇸",
  UK: "🇬🇧",
  UAE: "🇦🇪",
  Oman: "🇴🇲",
};

const pad = (n: number) => String(n).padStart(2, "0");

export default function FeaturedWork() {
  const slides = useMemo(() => projects, []);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartXRef = useRef<number | null>(null);

  const goToSlide = (index: number) => {
    setActiveIndex(((index % slides.length) + slides.length) % slides.length);
  };

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActiveIndex((i) => (i + 1) % slides.length), AUTO_PLAY_MS);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    setPaused(true);
    touchStartXRef.current = event.touches[0]?.clientX ?? null;
  };
  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStartXRef.current;
    const end = event.changedTouches[0]?.clientX ?? null;
    touchStartXRef.current = null;
    if (start === null || end === null || Math.abs(start - end) < 40) return;
    goToSlide(activeIndex + (start > end ? 1 : -1));
  };

  const activeProject = slides[activeIndex];

  return (
    <section
      id="featured-work"
      aria-labelledby="featured-work-title"
      className="relative isolate overflow-hidden bg-[#1b1b1d] px-4 py-14 min-[480px]:px-5 sm:px-6 sm:py-20 lg:px-8 xl:px-12 lg:py-24"
    >

      <div className={`relative z-10 ${innerContainerClass}`}>
        <Reveal>
          <SectionHeader
            titleId="featured-work-title"
            eyebrow={CASE_EYEBROW}
            title={CASE_TITLE}
            description={CASE_DESCRIPTION}
          />
        </Reveal>

        <Reveal delay={120}>
          <div
            className="relative mx-auto mt-12 max-w-[1100px] min-[1400px]:max-w-[1240px] lg:mt-16"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {/* Film-slate stage frame */}
            <div className="fw-stage relative rounded-[2rem] border border-white/10 bg-[#0d0d0d] p-2.5 sm:p-3.5">
              {/* Slate header strip */}
              <div className="fw-slate">
                <span>MIR TALAL — FEATURED WORK</span>
                <span className="fw-slate-accent">
                  CASE {pad(activeIndex + 1)} / {pad(slides.length)}
                </span>
              </div>

              <Link
                key={activeIndex}
                to={activeProject.href}
                aria-label={`View ${activeProject.title} case study`}
                className="fw-frame relative grid overflow-hidden rounded-[1.4rem] border border-white/10 bg-[#0d0d0d] lg:grid-cols-[1.02fr_1fr]"
              >
                {/* Image panel */}
                <div className="fw-media relative min-h-[240px] overflow-hidden border-b border-white/10 sm:min-h-[300px] lg:min-h-[500px] lg:border-b-0 lg:border-r">
                  <img
                    src={activeProject.image}
                    alt={activeProject.imageAlt}
                    width={1200}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className="fw-bg absolute inset-0 h-full w-full object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d]/60 via-transparent to-[#0d0d0d]/30"
                    aria-hidden="true"
                  />
                  <span className="fw-media-tag" aria-hidden="true">
                    ◆ PROJECT VISUAL
                  </span>

                  {/* Giant outline index echo */}
                  <span className="fw-index" aria-hidden="true">
                    {pad(activeIndex + 1)}
                  </span>
                </div>

                {/* Content panel */}
                <div className="fw-content relative z-10 flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                  <div className="fw-meta flex flex-wrap items-center gap-3">
                    <span className="fw-no">N°{pad(activeIndex + 1)}</span>
                    <CountryBadge project={activeProject} />
                    <span className="fw-divider" aria-hidden="true" />
                    <span className="fw-field">
                      {activeProject.tags.slice(0, 2).join(" · ")}
                    </span>
                  </div>

                  <h3 className="fw-project-title mt-5 max-w-xl text-[clamp(1.8rem,3.6vw,3rem)] font-bold uppercase leading-[1.06] text-[#f5f2ea]">
                    {activeProject.title}
                  </h3>

                  <p className="fw-project-desc mt-4 max-w-lg text-[15px] leading-relaxed sm:text-base">
                    {(activeProject.longDescription ?? activeProject.description)
                      .split("\n")[0]}
                  </p>

                  {activeProject.tags.length > 2 && (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {activeProject.tags.slice(2, 5).map((tag) => (
                        <span key={tag} className="fw-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <span className="fw-cta mt-8 inline-flex w-fit items-center justify-center gap-3 max-[767px]:w-full">
                    VIEW CASE STUDY
                    <span className="fw-cta-arrow" aria-hidden="true">
                      <ArrowRight size={15} strokeWidth={2.4} />
                    </span>
                  </span>
                </div>

                {/* Autoplay progress hairline */}
                {slides.length > 1 && (
                  <span
                    key={`progress-${activeIndex}`}
                    className="fw-progress"
                    style={{
                      animationDuration: `${AUTO_PLAY_MS}ms`,
                      animationPlayState: paused ? "paused" : "running",
                    }}
                    aria-hidden="true"
                  />
                )}
              </Link>

              {/* Slate footer strip */}
              <div className="fw-slate fw-slate--bottom">
                <span className="fw-counter">
                  {pad(activeIndex + 1)}
                  <span className="fw-counter-sep" aria-hidden="true" />
                  {pad(slides.length)}
                </span>
                <span className="fw-counter-hint">SWIPE OR USE ARROWS</span>
              </div>

              {/* Film-frame corner ticks */}
              <i className="fw-tick fw-tick--tl" aria-hidden="true" />
              <i className="fw-tick fw-tick--tr" aria-hidden="true" />
              <i className="fw-tick fw-tick--bl" aria-hidden="true" />
              <i className="fw-tick fw-tick--br" aria-hidden="true" />
            </div>

            {/* Prev / Next */}
            <button
              type="button"
              aria-label="Previous case study"
              onClick={() => goToSlide(activeIndex - 1)}
              className="fw-nav-btn fw-nav-btn--prev"
            >
              <ArrowRight size={18} className="rotate-180" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next case study"
              onClick={() => goToSlide(activeIndex + 1)}
              className="fw-nav-btn fw-nav-btn--next"
            >
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function CountryBadge({ project }: { project: Project }) {
  const markets = useCountryMarkets();
  const flagPath = getCountryMarketFlag(markets, project.country);
  const flagImage = flagPath ? resolveImageUrl(flagPath, siteUrl) : "";
  const fallbackFlag = FALLBACK_FLAGS[project.country ?? ""] ?? "";
  const [failedFlagImage, setFailedFlagImage] = useState<string | null>(null);
  const flagFailed = failedFlagImage !== null && failedFlagImage === flagImage;

  return (
    <span className="fw-country">
      {flagImage && !flagFailed ? (
        <img
          src={flagImage}
          alt={`${project.country ?? "Country"} flag`}
          width={22}
          height={22}
          loading="lazy"
          decoding="async"
          onError={() => setFailedFlagImage(flagImage)}
          className="h-[22px] w-[22px] rounded-full object-cover"
        />
      ) : (
        <span aria-hidden="true">{fallbackFlag}</span>
      )}
      <span>{project.country}</span>
    </span>
  );
}
