import { useRef } from "react";
import { purposePillars } from "../data/about-page.data";
import Reveal from "../../../components/shared/Reveal";
import SectionHeader from "../../../components/shared/SectionHeader";
import { useReveal } from "../../../hooks/useReveal";
import {
  innerContainerClass,
  innerSectionClass,
} from "../../../components/shared/section.styles";

type Pillar = (typeof purposePillars)[number];

function PillarCard({ pillar, index }: { pillar: Pillar; index: number }) {
  const { Icon, title, description } = pillar;
  const ref = useRef<HTMLDivElement>(null);
  const reveal = useReveal(ref, index * 110);

  return (
    <div
      ref={ref}
      style={reveal.style}
      className={`${reveal.className} group relative`}
    >
      {/* Dashed connector to previous card (desktop) */}
      {index > 0 && (
        <span
          aria-hidden="true"
          className="absolute -left-6 top-[68px] hidden h-px w-6 border-t border-dashed border-[#ffc50a]/30 md:block"
        />
      )}
      <article className="relative flex h-full flex-col items-center overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.03] to-white/[0.01] px-6 pb-8 pt-9 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-[#ffc50a]/40 hover:shadow-[0_24px_50px_-20px_rgba(255,197,10,0.28)]">
        {/* Gold top edge on hover */}
        <span
          aria-hidden="true"
          className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#ffc50a] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        {/* Soft gold bloom */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 left-1/2 h-28 w-40 -translate-x-1/2 rounded-full bg-[#ffc50a]/[0.08] blur-2xl transition-opacity duration-300 group-hover:bg-[#ffc50a]/[0.16]"
        />
        {/* Bottom progress line fills on hover */}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#ffc50a]/60 via-[#ffc50a] to-[#ffc50a]/60 transition-transform duration-500 ease-out group-hover:scale-x-100"
        />

        {/* Ghost index number */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-3 select-none font-oswald text-4xl font-bold leading-none text-transparent transition-all duration-300 group-hover:text-[#ffc50a]/10"
          style={{ WebkitTextStroke: "1px rgba(255,197,10,0.25)" }}
        >
          0{index + 1}
        </span>

        <span className="relative inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-[#ffc50a]/40 bg-[#141414] text-[#ffc50a] transition-all duration-300 group-hover:-translate-y-1 group-hover:rotate-3 group-hover:border-[#ffc50a] group-hover:bg-[#ffc50a] group-hover:text-[#141414] group-hover:shadow-[0_0_28px_rgba(255,197,10,0.35)] motion-reduce:transition-none">
          <Icon size={28} strokeWidth={1.7} aria-hidden="true" />
        </span>
        <h3 className="relative mt-5 font-oswald text-lg font-bold uppercase tracking-[0.05em] text-white transition-all duration-300 group-hover:tracking-[0.09em] group-hover:text-[#ffc50a]">
          {title}
        </h3>
        <p className="about-story-description relative mt-2.5 max-w-xs font-inter text-sm leading-relaxed text-white/55 transition-colors duration-300 group-hover:text-white/70">
          {description}
        </p>
      </article>
    </div>
  );
}

export default function MissionVisionValues() {
  return (
    <section id="purpose" aria-labelledby="purpose-heading" className={`${innerSectionClass} bg-[#0d0d0d]`}>
      {/* Ambient gold glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[24rem] bg-[radial-gradient(55%_100%_at_50%_0%,rgba(255,197,10,0.06),transparent_70%)]"
      />
      {/* Faint blueprint dot texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(255,255,255,0.045)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_20%,black,transparent)]"
      />

      <div className={`${innerContainerClass} relative`}>
        <Reveal>
          <SectionHeader
            titleId="purpose-heading"
            eyebrow="Our Purpose"
            title="Building a Better Digital Future"
            description="We create digital products that connect people, solve real problems, and help businesses grow with confidence."
          />
        </Reveal>

        <div className="relative mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
          {purposePillars.map((pillar, index) => (
            <PillarCard key={pillar.id} pillar={pillar} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
