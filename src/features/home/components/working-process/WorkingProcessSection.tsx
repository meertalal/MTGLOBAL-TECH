import { ChevronRight } from "lucide-react";
import Reveal from "../../../../components/shared/Reveal";
import SectionHeader from "../../../../components/shared/SectionHeader";
import { innerContainerClass } from "../../../../components/shared/section.styles";
import {
  workingProcessCopy,
  workingProcessSteps,
} from "../../data/working-process.data";

export default function WorkingProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="working-process-title"
      className="relative isolate scroll-mt-20 overflow-hidden bg-[#141414] px-4 py-12 min-[480px]:px-5 sm:scroll-mt-24 sm:px-6 sm:py-16 lg:px-8 lg:py-20 xl:px-12 xl:py-24"
    >
      <div className={`relative z-10 ${innerContainerClass}`}>
        <Reveal>
          <SectionHeader
            titleId="working-process-title"
            eyebrow={workingProcessCopy.eyebrow}
            title={workingProcessCopy.title}
            description={workingProcessCopy.description}
          />
        </Reveal>

        <Reveal delay={120}>
          <div className="wp-reel relative mt-12 rounded-2xl border border-white/10 bg-[#0d0d0d] lg:mt-14">
            <span aria-hidden="true" className="cine-tick cine-tick--tl" />
            <span aria-hidden="true" className="cine-tick cine-tick--tr" />
            <span aria-hidden="true" className="cine-tick cine-tick--bl" />
            <span aria-hidden="true" className="cine-tick cine-tick--br" />

            {/* Reel slate label */}
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-3.5">
              <span className="font-oswald text-[10px] font-semibold uppercase tracking-[0.3em] text-[#ffc50a]">
                Process Reel
              </span>
              <span className="font-oswald text-[10px] font-semibold uppercase tracking-[0.3em] text-white/40">
                01 — {String(workingProcessSteps.length).padStart(2, "0")}
              </span>
            </div>

            <ol className="grid divide-y divide-[#ffc50a]/12 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
              {workingProcessSteps.map((item) => (
                <li key={item.id} className="wp-step group relative overflow-hidden px-6 py-7">
                  <span
                    aria-hidden="true"
                    className="wp-step-ghost pointer-events-none absolute -bottom-7 -right-3 font-oswald text-[6rem] font-bold leading-none text-transparent"
                  >
                    {item.step}
                  </span>
                  <div className="relative z-[1]">
                    <div className="flex items-center justify-between">
                      <span className="wp-step-icon inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#ffc50a]/40 bg-[#ffc50a]/10 text-[#ffc50a] transition-colors duration-300 group-hover:border-[#ffc50a] group-hover:bg-[#ffc50a] group-hover:text-[#141414]">
                        <item.Icon size={20} strokeWidth={1.9} aria-hidden="true" />
                      </span>
                      <span className="font-oswald text-[10px] font-semibold uppercase tracking-[0.3em] text-[#ffc50a]/60">
                        Step {item.step}
                      </span>
                    </div>
                    <h3 className="wp-step-title mt-4 font-oswald text-base font-semibold uppercase tracking-[0.04em] text-[#f5f2ea]">
                      {item.title}
                    </h3>
                    <p className="wp-step-desc mt-2 text-[15px] leading-relaxed text-white/50">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            {/* Flow chevrons on cell boundaries (desktop) */}
            {[25, 50, 75].map((pos) => (
              <span
                key={pos}
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0d0d0d] px-1.5 py-1 lg:block"
                style={{ left: `${pos}%` }}
              >
                <ChevronRight size={16} className="text-[#ffc50a]/80" strokeWidth={2.4} />
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
