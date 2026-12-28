import { useRef } from "react";
import { useReveal } from "../../../hooks/useReveal";
import ProcessSectionHeader from "./ProcessSectionHeader";
import {
  innerContainerClass,
  innerSectionClass,
} from "../../../components/shared/section.styles";
import {
  processChangeCopy,
  processChangePoints,
} from "../data/process-page.data";

function TrackStep({
  point,
  index,
}: {
  point: (typeof processChangePoints)[number];
  index: number;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const reveal = useReveal(ref, index * 130);
  const Icon = point.Icon;

  return (
    <li
      ref={ref}
      style={reveal.style}
      className={`${reveal.className} group relative flex items-start gap-5 md:flex-col md:items-center md:gap-0 md:text-center`}
    >
      <div className="relative z-10 flex shrink-0 flex-col items-center md:mb-7">
        <span className="font-oswald text-[11px] font-semibold uppercase tracking-[0.28em] text-[#ffc50a]">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="relative mt-2 grid h-14 w-14 place-items-center">
          <span aria-hidden="true" className="pc-node-ring" />
          <span className="grid h-14 w-14 place-items-center rounded-full border border-[#ffc50a]/40 bg-[#101014] text-[#ffc50a] shadow-[0_0_0_6px_#0d0d0d] transition-all duration-300 group-hover:scale-110 group-hover:border-[#ffc50a] group-hover:bg-[#ffc50a] group-hover:text-[#141414] group-hover:shadow-[0_0_0_6px_rgba(255,197,10,0.15),0_0_28px_rgba(255,197,10,0.35)]">
            <Icon size={22} strokeWidth={1.9} aria-hidden="true" />
          </span>
        </span>
      </div>
      <div className="min-w-0 pt-1 md:pt-0">
        <h3 className="font-oswald text-lg font-semibold uppercase tracking-[0.04em] text-white transition-colors duration-300 group-hover:text-[#ffc50a] md:text-xl">
          {point.title}
        </h3>
        <p className="mt-1.5 max-w-xs font-hand text-[15px] leading-relaxed text-white/55 transition-colors duration-300 group-hover:text-white/75 md:mx-auto md:text-[16px]">
          {point.description}
        </p>
      </div>
    </li>
  );
}

export default function ProcessChangeControl({
  sectionHeaderStyle = false,
}: {
  sectionHeaderStyle?: boolean;
}) {
  return (
    <section
      id="change-control"
      aria-labelledby="process-change-title"
      className={`${innerSectionClass} relative isolate scroll-mt-24 overflow-hidden bg-[#0d0d0d] sm:scroll-mt-24`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-[#ffc50a]/[0.05] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-white/[0.03] blur-3xl"
      />

      <div className={`relative z-10 ${innerContainerClass}`}>
        <ProcessSectionHeader
          titleId="process-change-title"
          eyebrow={processChangeCopy.eyebrow}
          title={processChangeCopy.title}
          description={processChangeCopy.description}
          sectionHeaderStyle={sectionHeaderStyle}
        />

        <div className="relative">
          {/* Track line — vertical on mobile, horizontal on desktop */}
          <span
            aria-hidden="true"
            className="absolute bottom-4 left-[27px] top-4 w-px bg-gradient-to-b from-[#ffc50a]/10 via-white/15 to-[#ffc50a]/10 md:hidden"
          />
          <span
            aria-hidden="true"
            className="absolute left-0 right-0 top-[50px] hidden h-px md:block"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-[#ffc50a]/40 to-transparent" />
            <span className="pc-track-dash absolute inset-0" />
          </span>

          <ol className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-6">
            {processChangePoints.map((point, index) => (
              <TrackStep key={point.id} point={point} index={index} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
