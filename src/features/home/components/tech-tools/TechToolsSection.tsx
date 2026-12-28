import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Reveal from "../../../../components/shared/Reveal";
import SectionHeader from "../../../../components/shared/SectionHeader";
import { techToolCategories, techToolsCopy } from "../../data/tech-tools.data";
import "./tech-tools.css";

const tools = techToolCategories.flatMap((category, categoryIndex) =>
  category.tools.map((tool) => ({
    ...tool,
    categoryId: category.id,
    categoryTitle: category.title,
    categoryIndex,
  })),
);

const outerTools = tools.slice(0, 14);
const innerTools = tools.slice(14);

const stats = [
  { value: String(tools.length), label: "Tools in the stack" },
  { value: String(techToolCategories.length), label: "Practice areas" },
  { value: "100+", label: "Projects delivered" },
] as const;

type OrbitTool = (typeof tools)[number];

function OrbitRing({
  items,
  radiusPercent,
  ringClass,
  faceClass,
  activeCategoryId,
  onSelectCategory,
  nodeSizeClass,
}: {
  items: OrbitTool[];
  radiusPercent: number;
  ringClass: string;
  faceClass: string;
  activeCategoryId: string;
  onSelectCategory: (index: number) => void;
  nodeSizeClass: string;
}) {
  return (
    <div className={`${ringClass} absolute inset-0`}>
      {items.map((tool, index) => {
        const angle = (index / items.length) * Math.PI * 2;
        const left = 50 + Math.sin(angle) * radiusPercent;
        const top = 50 - Math.cos(angle) * radiusPercent;
        const isHighlighted = tool.categoryId === activeCategoryId;

        return (
          <div
            key={tool.id}
            className={`absolute -translate-x-1/2 -translate-y-1/2 ${nodeSizeClass}`}
            style={{ left: `${left}%`, top: `${top}%` }}
          >
            <div className={`${faceClass} group relative h-full w-full`}>
              <button
                type="button"
                onClick={() => onSelectCategory(tool.categoryIndex)}
                title={`${tool.name} (${tool.categoryTitle})`}
                aria-label={`${tool.name} — ${tool.categoryTitle}`}
                className={[
                  "tech-orbit-tool grid h-full w-full place-items-center rounded-full border bg-[#0d0d0d] p-1.5 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffc50a] sm:p-2",
                  isHighlighted
                    ? "scale-110 border-[#ffc50a] shadow-[0_12px_28px_rgba(255,197,10,0.28)] ring-4 ring-[#ffc50a]/15"
                    : "border-white/10 shadow-[0_8px_22px_rgba(0,0,0,0.3)] hover:scale-105 hover:border-[#ffc50a] hover:shadow-[0_12px_26px_rgba(255,197,10,0.16)]",
                ].join(" ")}
              >
                {tool.image ? (
                  <img
                    src={tool.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-[78%] w-[78%] object-contain"
                  />
                ) : (
                  <span                   className="font-sora text-xs font-bold text-white">
                    {tool.name.slice(0, 2)}
                  </span>
                )}
              </button>
              <span className="pointer-events-none absolute left-1/2 top-full z-20 mt-1 -translate-x-1/2 whitespace-nowrap rounded-md border border-[#ffc50a]/30 bg-[#0d0d0d]/95 px-2 py-0.5 font-oswald text-[8px] font-semibold uppercase tracking-[0.14em] text-[#ffc50a] opacity-0 shadow-[0_8px_20px_rgba(0,0,0,0.5)] transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100 sm:text-[9px]">
                {tool.name}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

const CATEGORY_STEP_MS = 4500;

export default function TechToolsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const active = techToolCategories[activeIndex] ?? techToolCategories[0];
  const ActiveIcon = active.Icon;

  useEffect(() => {
    if (paused || techToolCategories.length <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(
      () =>
        setActiveIndex(
          (current) => (current + 1) % techToolCategories.length,
        ),
      CATEGORY_STEP_MS,
    );
    return () => window.clearInterval(timer);
  }, [paused]);

  const goPrev = () =>
    setActiveIndex(
      (current) => (current - 1 + techToolCategories.length) % techToolCategories.length,
    );
  const goNext = () =>
    setActiveIndex((current) => (current + 1) % techToolCategories.length);

  return (
    <section
      id="tech-tools"
      aria-labelledby="tech-tools-title"
      className="relative isolate scroll-mt-20 overflow-hidden bg-[#1b1b1d] px-4 py-12 min-[480px]:px-5 sm:scroll-mt-24 sm:px-6 sm:py-16 lg:px-8 lg:py-20 xl:px-12 xl:py-24"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="relative z-10 mx-auto grid w-full max-w-[1280px] items-center gap-10 xl:max-w-[1440px] xl:grid-cols-[minmax(0,32rem)_minmax(22rem,1fr)] xl:gap-8 2xl:max-w-[1600px]">
        <Reveal>
        <div className="relative z-10 min-w-0">
          <SectionHeader
            titleId="tech-tools-title"
            eyebrow={techToolsCopy.eyebrow}
            title={techToolsCopy.title}
            description={techToolsCopy.description}
          />
          <Link
            to="/contact"
            className="contact-form-action group mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-[#ffc50a] px-7 font-oswald text-[13px] font-semibold uppercase tracking-[0.04em] text-[#141414] transition duration-200 hover:border-[#ffc50a] hover:bg-[#141414] hover:text-white max-[767px]:w-full"
          >
            Contact us
            <ArrowRight
              size={16}
              className="h-[26px] w-[26px] rounded-full bg-[#141414] p-1.5 text-white transition group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>

          <dl className="mt-8 grid w-full max-w-md grid-cols-3 gap-3 sm:gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="tt-stat rounded-2xl border border-white/10 bg-[#0d0d0d] px-3.5 py-3 text-center"
              >
                <dt className="tt-stat-value font-oswald text-2xl font-bold tracking-tight text-[#ffc50a] sm:text-3xl">
                  {stat.value}
                </dt>
                <dd className="tt-stat-label mt-1 font-oswald text-[10px] font-medium uppercase tracking-[0.14em] text-white/45 sm:text-[11px]">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        </Reveal>

        <Reveal delay={120}>
        <div className="tech-orbit-canvas relative mx-auto aspect-square w-full max-w-[22rem] min-[480px]:max-w-[26rem] sm:max-w-[30rem] lg:max-w-[33rem]">
          {/* Film-frame corner ticks */}
          <i className="tt-tick tt-tick--tl" aria-hidden="true" />
          <i className="tt-tick tt-tick--tr" aria-hidden="true" />
          <i className="tt-tick tt-tick--bl" aria-hidden="true" />
          <i className="tt-tick tt-tick--br" aria-hidden="true" />
          <div
            aria-hidden="true"
            className="tech-orbit-track pointer-events-none absolute inset-[9%] rounded-full border-[12px] border-white/10 shadow-[inset_0_0_40px_rgba(255,197,10,0.08)] sm:border-[16px]"
          />
          <div
            aria-hidden="true"
            className="tech-orbit-divider pointer-events-none absolute inset-[25.5%] rounded-full border border-dashed border-[#ffc50a]"
          />

          <OrbitRing
            items={outerTools}
            radiusPercent={41}
            ringClass="tech-orbit-outer"
            faceClass="tech-orbit-outer-face"
            activeCategoryId={active.id}
            onSelectCategory={setActiveIndex}
            nodeSizeClass="h-[3.25rem] w-[3.25rem] min-[480px]:h-[3.75rem] min-[480px]:w-[3.75rem] sm:h-[4.5rem] sm:w-[4.5rem]"
          />

          <OrbitRing
            items={innerTools}
            radiusPercent={24.5}
            ringClass="tech-orbit-inner"
            faceClass="tech-orbit-inner-face"
            activeCategoryId={active.id}
            onSelectCategory={setActiveIndex}
            nodeSizeClass="h-12 w-12 min-[480px]:h-[3.5rem] min-[480px]:w-[3.5rem] sm:h-16 sm:w-16"
          />

          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous technology category"
            className="tech-orbit-arrow absolute -left-14 top-1/2 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-[#ffc50a] bg-[#ffc50a] text-[#141414] transition-colors hover:bg-[#ffc50a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffc50a] sm:-left-16"
          >
            <ArrowLeft size={17} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next technology category"
            className="tech-orbit-arrow absolute -right-14 top-1/2 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-[#ffc50a] bg-[#ffc50a] text-[#141414] transition-colors hover:bg-[#ffc50a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffc50a] sm:-right-16"
          >
            <ArrowRight size={17} aria-hidden="true" />
          </button>

          <div className="pointer-events-none absolute inset-0 grid place-items-center">
            <div aria-live="polite" className="tech-orbit-center flex h-24 w-24 flex-col items-center justify-center rounded-full border border-[#ffc50a]/25 bg-[#0d0d0d]/95 px-2 text-center shadow-[0_16px_40px_rgba(0,0,0,0.45),0_0_34px_rgba(255,197,10,0.08)] backdrop-blur-md sm:h-28 sm:w-28">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#ffc50a] text-[#141414]">
                <ActiveIcon size={16} strokeWidth={2} aria-hidden="true" />
              </span>
              <span className="mt-1.5 line-clamp-2 font-oswald text-[10px] font-bold uppercase leading-tight tracking-wide text-[#f5f2ea] sm:text-[11px]">
                {active.title}
              </span>
              <span className="font-oswald text-[9px] font-medium uppercase tracking-[0.18em] text-[#ffc50a]/80 sm:text-[10px]">
                {active.tools.length} Tools
              </span>
            </div>
          </div>
        </div>

        {/* Active category counter */}
        <p className="tt-cat-counter mt-5 flex items-center justify-center gap-3 font-oswald text-[11px] font-semibold uppercase tracking-[0.25em]">
          <span className="text-[#ffc50a]">
            {String(activeIndex + 1).padStart(2, "0")}
            <span aria-hidden="true" className="mx-1.5 text-[#f5f2ea]/30">—</span>
            {String(techToolCategories.length).padStart(2, "0")}
          </span>
          <span aria-hidden="true" className="h-px w-8 bg-[#ffc50a]/40" />
          <span className="text-[#f5f2ea]/50">{active.title}</span>
        </p>

        {/* Category dots + autoplay progress */}
        <div className="mt-4 flex flex-col items-center gap-3">
          <div className="flex items-center gap-2">
            {techToolCategories.map((category, index) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show ${category.title}`}
                aria-current={index === activeIndex}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === activeIndex
                    ? "w-6 bg-[#ffc50a]"
                    : "w-1.5 bg-white/20 hover:bg-[#ffc50a]/60"
                }`}
              />
            ))}
          </div>
          <div
            className={`tt-cat-progress h-[2px] w-full max-w-[300px] overflow-hidden rounded-full bg-white/10 ${paused ? "tt-cat-progress--paused" : ""}`}
            aria-hidden="true"
          >
            <span
              key={activeIndex}
              className="tt-cat-progress-fill block h-full w-full origin-left bg-gradient-to-r from-[#b8860b] via-[#ffc50a] to-[#ffe08a]"
            />
          </div>
        </div>
        </Reveal>

      </div>
    </section>
  );
}
