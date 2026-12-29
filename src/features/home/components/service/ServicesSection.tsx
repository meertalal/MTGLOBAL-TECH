import { ArrowLeft, ArrowRight } from "lucide-react";
import Reveal from "../../../../components/shared/Reveal";
import SectionHeader from "../../../../components/shared/SectionHeader";
import { useHomeServices, useHomeServicesLoading } from "../../../content/useHomeServices";
import HomeServiceOfferCard from "./HomeServiceOfferCard";
import { useServiceOfferRail } from "./useServiceOfferRail";

const description =
  "I build websites, apps and AI tools that help your business grow, save time and win more customers.";

function HomeServicesLoading() {
  return (
    <section
      id="services"
      aria-busy="true"
      className="scroll-mt-20 bg-[#141414] px-4 py-12 sm:scroll-mt-24 sm:px-6 sm:py-16 lg:px-8 lg:py-20 xl:px-12 xl:py-24 flex items-center justify-center"
    >
      <div className="flex w-full max-w-[1280px] flex-col items-center px-4 py-16 text-center sm:px-6 xl:max-w-[1440px] 2xl:max-w-[1600px]">
        <div className="inline-flex h-8 w-8 rounded-full border-3 border-[#ffc50a] border-t-transparent animate-spin" />
        <p role="status" className="mt-4 font-inter text-sm font-semibold text-[#a3a3a3]">
          Loading services…
        </p>
      </div>
    </section>
  );
}

function HomeServicesEmpty() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-20 bg-[#141414] px-4 py-12 sm:scroll-mt-24 sm:px-6 sm:py-16 lg:px-8 lg:py-20 xl:px-12 xl:py-24"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 py-16 text-center sm:px-6 xl:max-w-[1440px] 2xl:max-w-[1600px]">
        <SectionHeader
          titleId="services-heading"
          title="No services to display"
          description="Check back soon, or contact us to discuss what you need."
        />
      </div>
    </section>
  );
}

export default function ServicesSection() {
  const services = useHomeServices();
  const loading = useHomeServicesLoading();
  const { active, focus, goTo, resume } = useServiceOfferRail(services.length);

  if (loading) return <HomeServicesLoading />;
  if (services.length === 0) return <HomeServicesEmpty />;

  const activeIndex = active % services.length;
  const activeService = services[activeIndex];

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative isolate scroll-mt-20 overflow-hidden bg-[#141414] px-5 py-12 sm:scroll-mt-24 sm:px-5 sm:py-16 lg:px-8 lg:py-20 xl:px-12 xl:py-24"
    >
      <div className="relative mx-auto w-full max-w-[1280px] xl:max-w-[1440px] 2xl:max-w-[1600px]">
        <Reveal>
          <SectionHeader
            titleId="services-heading"
            eyebrow="Services"
            title="What We Offer"
            description={description}
          />
        </Reveal>

        <Reveal delay={120}>
        <div className="mt-8 min-[1200px]:hidden">
          <HomeServiceOfferCard
            key={activeService.id}
            service={activeService}
            index={activeIndex}
            open
            onOpen={() => goTo(activeIndex)}
            carousel
          />
          <div className="mx-auto mt-4 flex w-full max-w-[680px] items-center justify-between">
            <span className="font-oswald text-xs font-medium uppercase tracking-[0.22em] text-[#8a8a8a] min-[768px]:max-[1199px]:text-[18px]" aria-live="polite">
              <strong className="font-semibold text-[#ffc50a]">
                {String(activeIndex + 1).padStart(2, "0")}
              </strong>
              <span className="mx-1.5 text-[#525252]">/</span>
              <strong className="font-semibold text-[#ffc50a]">
                {String(services.length).padStart(2, "0")}
              </strong>
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goTo((activeIndex - 1 + services.length) % services.length)}
                aria-label="Show previous service"
                className="service-arrow-btn grid h-11 w-11 place-items-center rounded-full border border-[#ffc50a] bg-[#ffc50a] text-[#141414] transition hover:bg-[#141414] hover:text-[#f8f8f8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffc50a]"
              >
                <ArrowLeft size={19} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => goTo((activeIndex + 1) % services.length)}
                aria-label="Show next service"
                className="service-arrow-btn grid h-11 w-11 place-items-center rounded-full border border-[#ffc50a] bg-[#ffc50a] text-[#141414] transition hover:bg-[#141414] hover:text-[#f8f8f8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffc50a]"
              >
                <ArrowRight size={19} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
        </Reveal>

        <Reveal delay={160}>
        <div className="mt-8 hidden overflow-x-auto pb-2 [scrollbar-width:none] [mask-image:linear-gradient(to_right,transparent,black_3rem,black_calc(100%-3rem),transparent)] [&::-webkit-scrollbar]:hidden min-[1200px]:block" onMouseLeave={resume}>
          <div className="flex w-max min-w-full items-stretch gap-3 sm:gap-3.5 lg:w-full lg:gap-4">
            {services.map((service, index) => (
              <HomeServiceOfferCard
                key={service.id}
                service={service}
                index={index}
                open={index === activeIndex}
                onOpen={() => focus(index)}
              />
            ))}
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
