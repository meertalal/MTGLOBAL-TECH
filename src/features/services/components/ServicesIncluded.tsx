import { Check, CheckCircle2, ShieldCheck } from "lucide-react";
import {
  servicesIncludedCopy,
  servicesIncludedItems,
} from "../data/services-page.data";
import SectionHeader from "../../../components/shared/SectionHeader";
import Reveal from "../../../components/shared/Reveal";
import {
  innerContainerClass,
  innerSectionClass,
} from "../../../components/shared/section.styles";
import "../services-included.css";

export default function ServicesIncluded({ pricingStyle = false }: { pricingStyle?: boolean }) {
  if (pricingStyle) {
    return (
      <section id="included" aria-labelledby="included-title" className="pricing-outer-surface relative overflow-x-clip px-4 py-10 scroll-mt-24 sm:px-6 sm:py-14 lg:px-8 lg:py-16 xl:px-12 xl:py-20">
        <div className="relative z-10 mx-auto w-full max-w-[1280px]">
          <Reveal>
            <SectionHeader
              titleId="included-title"
              eyebrow={servicesIncludedCopy.eyebrow}
              title={servicesIncludedCopy.title}
              description={servicesIncludedCopy.description}
              className="mb-8"
            />
          </Reveal>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <Reveal delay={100}>
                <div className="pricing-consultation-gradient mt-6 flex items-start gap-4 rounded-[22px] border border-[#D9E7FB]/30 px-5 py-5 sm:mt-8 sm:rounded-[26px] sm:px-6 sm:py-6">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#FFC50A] ring-1 ring-white/15">
                    <ShieldCheck size={19} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-poppins text-sm font-semibold text-white sm:text-base">{servicesIncludedCopy.noteTitle}</p>
                    <p className="mt-1 font-inter text-xs leading-relaxed text-white/65 sm:text-sm">{servicesIncludedCopy.note}</p>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={140} className="lg:col-span-7">
              <div className="overflow-hidden rounded-[22px] bg-[#EDF3FB] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.55)] ring-1 ring-[#D9E7FB]/60 sm:rounded-[26px]">
                <ul className="grid grid-cols-1 sm:grid-cols-2">
                  {servicesIncludedItems.map((item) => {
                    const Icon = item.Icon;
                    return (
                      <li
                        key={item.id}
                        className="flex items-start gap-3.5 bg-white px-5 py-4 transition-colors duration-300 hover:bg-[#F7FAFF] sm:px-6 sm:py-5"
                      >
                        <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EAF2FF] text-[#1670F5] ring-1 ring-[#D9E7FB]">
                          <Icon size={15} strokeWidth={2.2} aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-poppins text-sm font-semibold leading-snug text-[#10234B]">{item.title}</h3>
                          <p className="mt-1 font-inter text-[13px] leading-relaxed text-[#526987]">{item.description}</p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
                <div className="flex items-center justify-between gap-3 border-t border-[#D9E7FB] bg-white px-5 py-3.5 sm:px-6">
                  <p className="font-inter text-xs font-medium text-[#526987]">
                    {servicesIncludedItems.length} essentials in every plan
                  </p>
                  <span className="inline-flex items-center gap-1.5 font-inter text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1670F5]">
                    <CheckCircle2 size={13} aria-hidden="true" />
                    No hidden extras
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="included"
      aria-labelledby="included-title"
      className={`${innerSectionClass} relative isolate scroll-mt-20 overflow-hidden bg-[#0d0d0d] sm:scroll-mt-24`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 h-64 w-64 rounded-full bg-[#ffc50a]/[0.05] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-white/[0.03] blur-3xl"
      />

      <div className={`relative z-10 ${innerContainerClass}`}>
        <Reveal>
          <SectionHeader
            titleId="included-title"
            eyebrow={servicesIncludedCopy.eyebrow}
            title={servicesIncludedCopy.title}
            description={servicesIncludedCopy.description}
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
          {servicesIncludedItems.map((item, index) => {
            const Icon = item.Icon;
            return (
              <Reveal key={item.id} delay={index * 60} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141414] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#ffc50a]/40 hover:shadow-[0_20px_50px_rgba(0,0,0,0.45)] sm:p-7">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-3 -top-6 select-none font-oswald text-[96px] font-bold leading-none tracking-tight text-white/[0.045] transition-colors duration-300 group-hover:text-[#ffc50a]/10"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="relative inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#ffc50a]/10 text-[#ffc50a] ring-1 ring-[#ffc50a]/20 transition-all duration-300 group-hover:bg-[#ffc50a] group-hover:text-[#141414]">
                    <Icon size={19} strokeWidth={2} aria-hidden="true" />
                  </span>
                  <h3 className="relative mt-5 font-oswald text-lg font-semibold uppercase leading-snug tracking-[0.03em] text-white">
                    {item.title}
                  </h3>
                  <p className="relative mt-2 font-hand text-[14px] leading-relaxed text-white/55">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={120}>
          <div className="services-included-note mx-auto mt-8 flex max-w-3xl flex-col items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#141414] px-6 py-5 sm:flex-row">
            <div className="flex items-center gap-3.5">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ffc50a]/10 text-[#ffc50a] ring-1 ring-[#ffc50a]/25">
                <ShieldCheck size={18} aria-hidden="true" />
              </span>
              <p className="services-included-note-text font-hand text-[15px] leading-relaxed text-white/70">
                <span className="font-semibold text-white">
                  {servicesIncludedCopy.noteTitle}
                </span>{" "}
                {servicesIncludedCopy.note}
              </p>
            </div>
            <span className="services-included-note-badge inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#ffc50a] px-4 py-1.5 font-oswald text-[10px] font-semibold uppercase tracking-[0.14em] text-[#141414]">
              <Check size={13} strokeWidth={3} aria-hidden="true" />
              No hidden extras
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
