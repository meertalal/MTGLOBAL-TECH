import { ArrowUpRight } from "lucide-react";
import LinkButton from "../../../components/ui/LinkButton";
import Reveal from "../../../components/shared/Reveal";
import ProcessSectionHeader from "./ProcessSectionHeader";
import {
  innerContainerClass,
  innerSectionClass,
} from "../../../components/shared/section.styles";
import {
  processPaymentMilestones,
  processPaymentsCopy,
} from "../data/process-page.data";

export default function ProcessPaymentMilestones() {
  return (
    <section
      id="payment-structure"
      aria-labelledby="process-payments-title"
      className={`${innerSectionClass} relative isolate scroll-mt-24 overflow-hidden bg-[#141414] sm:scroll-mt-24`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-64 w-64 rounded-full bg-[#ffc50a]/[0.05] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-white/[0.03] blur-3xl"
      />

      <div className={`relative z-10 ${innerContainerClass}`}>
        <ProcessSectionHeader
          titleId="process-payments-title"
          eyebrow={processPaymentsCopy.eyebrow}
          title={processPaymentsCopy.title}
          description={processPaymentsCopy.description}
          sectionHeaderStyle
        />

        <ol className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
          {processPaymentMilestones.map((milestone, index) => (
            <li
              key={milestone.id}
              className={`group relative ${index === 1 ? "md:translate-y-7" : index === 2 ? "md:translate-y-14" : ""}`}
            >
              <Reveal delay={index * 120} className="h-full">
              <article className="relative flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-white/10 bg-gradient-to-b from-[#17171a] via-[#101012] to-[#0a0a0c] p-6 shadow-[0_12px_32px_rgba(0,0,0,0.4)] transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-[#ffc50a]/40 hover:shadow-[0_24px_55px_rgba(0,0,0,0.55)] sm:p-7">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{ background: `rgba(0,0,0,${index * 0.06})` }}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 w-12 origin-left bg-gradient-to-r from-[#ffc50a] to-[#ffd34d] transition-all duration-500 ease-out group-hover:w-full"
                  />
                  <div className="relative flex items-start justify-between gap-3">
                    <span className="font-oswald text-[11px] font-semibold uppercase tracking-[0.24em] text-[#ffc50a]">
                      {milestone.step}
                    </span>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/40 transition-all duration-300 group-hover:border-[#ffc50a] group-hover:bg-[#ffc50a] group-hover:text-[#141414]">
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="relative mt-4 font-oswald text-xl font-semibold uppercase tracking-[0.04em] text-white">
                    {milestone.title}
                  </h3>
                  <p className="relative mt-2 font-hand text-[15px] leading-relaxed text-white/55 transition-colors duration-300 group-hover:text-white/75 sm:text-[16px]">
                    {milestone.description}
                  </p>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-4 -right-2 font-oswald text-[96px] font-bold leading-none tracking-tight text-white/[0.045] transition-all duration-300 group-hover:-translate-y-1 group-hover:text-[#ffc50a]/15"
                  >
                    0{index + 1}
                  </span>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>

        <div
          aria-hidden="true"
          className="relative mx-auto mt-12 h-px w-[88%] bg-gradient-to-r from-transparent via-white/25 to-[#ffc50a]/70 sm:mt-14"
        >
          <span className="absolute -top-[5px] left-[16.6%] hidden h-[9px] w-px bg-white/35 md:block" />
          <span className="absolute -top-[5px] left-1/2 hidden h-[9px] w-px bg-white/35 md:block" />
          <span className="absolute -top-[5px] left-[83.3%] hidden h-[9px] w-px bg-[#ffc50a]/80 md:block" />
          <span className="absolute -right-1 -top-[3px] h-2 w-2 rotate-45 bg-[#ffc50a] motion-safe:animate-pulse" />
        </div>

        <Reveal delay={240}>
          <div className="mx-auto mt-10 flex max-w-3xl flex-col items-start justify-between gap-3 rounded-[1.4rem] border border-white/10 bg-gradient-to-b from-[#17171a] to-[#0a0a0c] px-5 py-4 sm:mt-12 sm:flex-row sm:items-center sm:px-6">
            <p className="font-hand text-[14px] leading-relaxed text-white/60 sm:text-[15px]">
              {processPaymentsCopy.note}
            </p>
            <LinkButton
              to={processPaymentsCopy.cta.href}
              variant="secondary"
              showArrow
              className="w-full shrink-0 sm:w-auto"
            >
              {processPaymentsCopy.cta.label}
            </LinkButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
