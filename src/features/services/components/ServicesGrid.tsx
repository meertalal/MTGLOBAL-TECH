import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useServices } from "../../content/useContent";
import { servicesGridCopy } from "../data/services-page.data";
import Reveal from "../../../components/shared/Reveal";
import SectionHeader from "../../../components/shared/SectionHeader";
import {
  innerContainerClass,
  innerSectionClass,
} from "../../../components/shared/section.styles";
import "../services-grid.css";

export default function ServicesGrid() {
  const services = useServices();

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className={`${innerSectionClass} services-grid-theme relative isolate overflow-hidden bg-[#141414]`}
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
        <Reveal>
          <SectionHeader
            titleId="services-title"
            eyebrow={servicesGridCopy.eyebrow}
            title={servicesGridCopy.title}
            description={servicesGridCopy.description}
          />
        </Reveal>

        <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.Icon;
            return (
              <li key={service.id} className="min-w-0">
                <Reveal delay={(index % 3) * 80} className="h-full">
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-white/[0.07] bg-[#161616] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#ffc50a]/45 hover:shadow-[0_28px_64px_rgba(0,0,0,0.55)]">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-[#ffc50a]/70 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                    />
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#101010]">
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        loading="lazy"
                        decoding="async"
                        width={800}
                        height={600}
                        className="h-full w-full object-cover saturate-[0.85] transition-all duration-700 ease-out group-hover:scale-105 group-hover:saturate-100"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#161616] via-transparent to-[#0d0d0d]/30 opacity-80 transition-opacity duration-300 group-hover:opacity-60"
                      />
                      <span className="pointer-events-none absolute right-4 top-4 font-oswald text-3xl font-bold leading-none text-white/15 transition-colors duration-300 group-hover:text-[#ffc50a]/40">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="absolute bottom-4 left-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#ffc50a]/30 bg-[#0d0d0d]/70 text-[#ffc50a] backdrop-blur-md transition-all duration-300 group-hover:border-[#ffc50a]/70 group-hover:bg-[#ffc50a] group-hover:text-[#141414]">
                        <Icon size={19} strokeWidth={2} aria-hidden="true" />
                      </span>
                    </div>

                    <div className="relative flex flex-1 flex-col px-5 pb-5 pt-4 sm:px-6">
                      <h3 className="font-oswald text-lg font-semibold uppercase leading-snug tracking-[0.03em] text-white transition-colors duration-300 group-hover:text-[#ffc50a]">
                        {service.title}
                      </h3>
                      <p className="mt-2 flex-1 font-hand text-[15px] leading-relaxed text-white/50">
                        {service.description}
                      </p>

                      <Link
                        to={service.href}
                        aria-label={`View ${service.title}`}
                        className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-4"
                      >
                        <span className="font-oswald text-[10px] font-medium uppercase tracking-[0.24em] text-white/35 transition-colors duration-300 group-hover:text-white/60">
                          View Service
                        </span>
                        <span className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white/50 transition-all duration-300 group-hover:border-[#ffc50a] group-hover:bg-[#ffc50a] group-hover:text-[#141414]">
                          <ArrowRight size={15} aria-hidden="true" />
                        </span>
                      </Link>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
