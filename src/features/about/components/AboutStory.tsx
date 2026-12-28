import { useEffect, useRef, useState, type RefObject } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { timeline } from "../data/about-page.data";
import Reveal from "../../../components/shared/Reveal";
import SectionHeader from "../../../components/shared/SectionHeader";
import {
  innerContainerClass,
  innerSectionClass,
} from "../../../components/shared/section.styles";

type TimelineItem = (typeof timeline)[number];

const milestoneTags = [
  ["Web Freelancing", "Client Work"],
  ["SaaS Products", "Mobile Apps"],
  ["AI Agents", "Cloud Scale"],
  ["USA", "UK", "UAE", "AU"],
] as const;

/** Opacity-only reveal — keeps node positions stable so the zigzag spine stays aligned. */
function useFadeReveal<T extends HTMLElement>(
  ref: RefObject<T | null>,
  delay = 0,
) {
  const [visible, setVisible] = useState(
    () => typeof IntersectionObserver === "undefined",
  );

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setVisible(entry.isIntersecting);
      },
      { threshold: 0.12, rootMargin: "0px 0px -5% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [ref]);

  return {
    style: { transitionDelay: `${delay}ms` },
    className: `transition-opacity duration-700 ease-out motion-reduce:transition-none ${
      visible ? "opacity-100" : "opacity-0"
    }`,
  };
}

function TimelineRow({
  item,
  index,
}: {
  item: TimelineItem;
  index: number;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const reveal = useFadeReveal(ref, index * 100);
  const { Icon } = item;
  const isToday = item.id === "today";

  return (
    <li ref={ref} style={reveal.style} className={reveal.className}>
      <article className="group relative grid grid-cols-[auto_1fr] items-start gap-x-5 gap-y-2 border-t border-white/[0.08] py-7 transition-colors duration-300 first:border-t-0 hover:border-[#ffc50a]/25 sm:grid-cols-[190px_auto_1fr] sm:gap-x-8 lg:py-9">
        {/* Gold accent bar — grows on hover */}
        <span
          aria-hidden="true"
          className="absolute bottom-6 left-0 top-6 w-px origin-top scale-y-0 bg-gradient-to-b from-[#ffc50a] to-[#ffc50a]/20 opacity-0 transition-all duration-500 group-hover:scale-y-100 group-hover:opacity-100"
        />

        {/* Number + year on one line — outline year fills on hover */}
        <div className="col-span-2 -mb-1 flex items-center gap-3 sm:col-span-1 sm:row-span-2 sm:mb-0 sm:self-center">
          <span className="shrink-0 font-oswald text-sm font-semibold tracking-[0.22em] text-[#ffc50a]/70 sm:text-base">
            0{index + 1}
          </span>
          <span
            aria-hidden="true"
            className="h-6 w-px shrink-0 bg-[#ffc50a]/25 sm:h-9"
          />
          <p
            className="about-story-year font-oswald text-[44px] font-bold leading-none tracking-tight text-transparent transition-all duration-500 group-hover:text-[#ffc50a] group-hover:drop-shadow-[0_0_18px_rgba(255,197,10,0.35)] sm:text-[64px] lg:text-[68px]"
            style={{ WebkitTextStroke: "1.5px rgba(255,197,10,0.4)" }}
          >
            {item.year}
          </p>
        </div>

        {/* Icon node — alternates left/right for staggered rhythm */}
        <span
          aria-hidden="true"
          className={`relative z-10 mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-full border transition duration-300 group-hover:rotate-12 sm:mt-0 ${
            index % 2 === 0 ? "sm:-translate-x-5" : "sm:translate-x-5"
          } ${
            isToday
              ? "border-[#ffc50a] bg-[#ffc50a] text-[#141414] shadow-[0_0_22px_rgba(255,197,10,0.45)]"
              : "border-[#ffc50a]/40 bg-[#141414] text-[#ffc50a] group-hover:border-[#ffc50a] group-hover:bg-[#ffc50a] group-hover:text-[#141414] group-hover:shadow-[0_0_20px_rgba(255,197,10,0.35)]"
          }`}
        >
          <Icon size={17} strokeWidth={1.9} />
        </span>

        <div className="min-w-0">
          <h3 className="font-oswald text-lg font-bold uppercase tracking-[0.05em] text-white transition-colors duration-300 group-hover:text-[#ffc50a] sm:text-xl">
            {item.title}
          </h3>
          <p className="about-story-item-desc mt-1.5 max-w-xl font-inter text-sm leading-relaxed text-white/50">
            {item.description}
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {milestoneTags[index].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/[0.1] bg-white/[0.03] px-2.5 py-1 font-oswald text-[9px] font-medium uppercase tracking-[0.18em] text-white/45 transition-colors duration-300 group-hover:border-[#ffc50a]/30 group-hover:text-[#ffc50a]/80"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </article>
    </li>
  );
}

export default function AboutStory() {
  return (
    <section id="our-story" aria-labelledby="our-story-heading" className={`${innerSectionClass} bg-[#0d0d0d]`}>
      <div className={`${innerContainerClass} relative`}>
        <Reveal>
          <SectionHeader
            titleId="our-story-heading"
            eyebrow="Our Story"
            title="A Journey Built on Craft and Trust"
            description="From early freelance projects to international product work, the focus has stayed the same: clear communication, strong engineering, and outcomes that matter."
          />
        </Reveal>

        <Reveal delay={100}>
          <ol className="relative mx-auto max-w-4xl">
            {timeline.map((item, index) => (
              <TimelineRow key={item.id} item={item} index={index} />
            ))}
          </ol>
        </Reveal>

        <Reveal delay={160}>
          <div className="mt-10 flex justify-center lg:justify-start">
            <Link
              to="/contact"
              className="about-hero-quote-cta group inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-[#ffc50a] px-7 font-oswald text-[13px] font-semibold uppercase tracking-[0.04em] text-[#141414] transition duration-200 hover:border-[#ffc50a] hover:bg-[#141414] hover:text-white"
            >
              Learn More About Our Journey
              <ArrowRight
                size={16}
                className="h-[26px] w-[26px] rounded-full bg-[#141414] p-1.5 text-white transition group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
