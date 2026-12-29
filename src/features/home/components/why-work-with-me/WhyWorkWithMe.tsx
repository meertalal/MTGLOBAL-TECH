import { useState } from "react";
import Reveal from "../../../../components/shared/Reveal";
import SectionHeader from "../../../../components/shared/SectionHeader";
import { innerContainerClass } from "../../../../components/shared/section.styles";
import { workFeatures, whyWorkCopy } from "../../data/why-work.data";
import type { FeatureIcon } from "../../types/why-work.types";

const iconPaths: Record<FeatureIcon, string> = {
  communication:
    "M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-5 3v-3H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z",
  delivery:
    "M12 3v2m0 14v2m9-9h-2M5 12H3m15.36-6.36-1.42 1.42M7.06 16.94l-1.42 1.42m12.72 0-1.42-1.42M7.06 7.06 5.64 5.64M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
  technology:
    "M9 3H5a2 2 0 0 0-2 2v4h6V3Zm10 0h-4v6h6V5a2 2 0 0 0-2-2ZM3 15v4a2 2 0 0 0 2 2h4v-6H3Zm12 0v6h4a2 2 0 0 0 2-2v-4h-6Z",
  support:
    "M4 13v-2a8 8 0 0 1 16 0v2m-16-1H3v5h4v-5H4Zm16 0h1v5h-4v-5h3Zm-4 7a4 4 0 0 1-4 2h-1",
};

function MarqueeRow({
  reverse = false,
  hidden = false,
  paused = false,
}: {
  reverse?: boolean;
  hidden?: boolean;
  paused?: boolean;
}) {
  const items = reverse ? [...workFeatures].reverse() : workFeatures;
  return (
    <div
      className={`ww-marquee overflow-hidden ${reverse ? "ww-marquee-secondary border-t border-[#ffc50a]/15" : ""} ${hidden ? "hidden lg:block" : ""} ${paused ? "ww-marquee--paused" : ""}`}
      aria-hidden="true"
    >
      <div
        className={`ww-marquee-track flex w-max items-center gap-12 py-5 pr-12 ${
          reverse ? "ww-marquee-track--reverse" : ""
        }`}
      >
        {[...items, ...items].map((feature, index) => {
          const realIndex = workFeatures.findIndex((f) => f.id === feature.id);
          return (
            <span
              key={`${feature.id}-${index}`}
              className="flex shrink-0 items-center gap-4"
            >
              <span className="font-oswald text-[10px] font-semibold tracking-[0.24em] text-[#ffc50a]/60">
                {String(realIndex + 1).padStart(2, "0")}
              </span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5 text-[#ffc50a]"
                aria-hidden="true"
              >
                <path d={iconPaths[feature.icon]} />
              </svg>
              <span className="font-oswald text-sm font-semibold uppercase tracking-[0.14em] text-[#f5f2ea]">
                {feature.title}
              </span>
              <span className="hidden font-hand text-[13px] text-white/40 min-[480px]:inline">
                {feature.description}
              </span>
              <span
                aria-hidden="true"
                className="ml-6 h-1.5 w-1.5 rotate-45 bg-[#ffc50a]"
              />
            </span>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Reliable Technology Partner — cinematic film-credits marquee.
 */
export default function WhyWorkWithMe() {
  const [marqueePaused, setMarqueePaused] = useState(false);

  return (
    <section
      id="why-work-with-me"
      aria-labelledby="why-work-title"
      className="relative isolate scroll-mt-20 overflow-hidden bg-[#141414] px-4 py-12 min-[480px]:px-5 sm:scroll-mt-24 sm:px-6 sm:py-16 lg:px-8 lg:py-20 xl:px-12 xl:py-24"
    >
      <div className={`relative z-10 ${innerContainerClass}`}>
        <Reveal>
          <SectionHeader
            titleId="why-work-title"
            eyebrow={whyWorkCopy.eyebrow}
            title={whyWorkCopy.title}
            description={whyWorkCopy.description}
          />
        </Reveal>

        <Reveal delay={120}>
          <div className="ww-marquee-band relative mt-12 overflow-hidden rounded-2xl border border-[#ffc50a]/20 bg-[#0d0d0d] shadow-[0_0_80px_rgba(255,197,10,0.06)] lg:mt-14">
            <span aria-hidden="true" className="cine-tick cine-tick--tl" />
            <span aria-hidden="true" className="cine-tick cine-tick--tr" />
            <span aria-hidden="true" className="cine-tick cine-tick--bl" />
            <span aria-hidden="true" className="cine-tick cine-tick--br" />
            {/* Slate label */}
            <div className="flex items-center justify-between border-b border-[#ffc50a]/15 px-6 py-3">
              <span className="font-oswald text-[10px] font-semibold uppercase tracking-[0.3em] text-[#ffc50a]">
                Our Promise
              </span>
              <span className="flex items-center gap-4">
                <span className="font-oswald text-[10px] font-semibold uppercase tracking-[0.3em] text-white/40">
                  {String(workFeatures.length).padStart(2, "0")} Pillars
                </span>
                <button
                  type="button"
                  onClick={() => setMarqueePaused((paused) => !paused)}
                  aria-pressed={marqueePaused}
                  className="font-oswald text-[10px] font-semibold uppercase tracking-[0.3em] text-[#ffc50a]/70 transition-colors hover:text-[#ffc50a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffc50a]"
                >
                  {marqueePaused ? "Play" : "Pause"}
                </button>
              </span>
            </div>

            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0d0d0d] to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0d0d0d] to-transparent"
              />
              <MarqueeRow paused={marqueePaused} />
              <MarqueeRow reverse hidden paused={marqueePaused} />

              {/* Center emblem on the row divider (desktop, both rows) */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 z-20 hidden h-4 w-4 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-[#ffc50a] bg-[#141414] lg:block"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 z-20 hidden h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[#ffc50a] lg:block"
              />
            </div>
          </div>
        </Reveal>

        {/* The decorative marquee above is aria-hidden; keep an accessible
            list of the pillars for screen readers. */}
        <ul className="sr-only">
          {workFeatures.map((feature) => (
            <li key={feature.id}>
              <strong>{feature.title}</strong> — {feature.description}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
