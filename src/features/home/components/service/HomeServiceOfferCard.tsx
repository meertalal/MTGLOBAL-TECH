import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { resolveImageUrl } from "../../../../utils/resolveImageUrl";
import { siteUrl } from "../../../../data/seo.data";
import type { HomeService } from "../../../content/useHomeServices";

type HomeServiceOfferCardProps = {
  service: HomeService;
  index: number;
  open: boolean;
  onOpen: () => void;
  carousel?: boolean;
};

function numberLabel(index: number) {
  return String(index + 1).padStart(2, "0");
}

/** One rail card: collapsed title strip, or the full image panel. */
export default function HomeServiceOfferCard({
  service,
  index,
  open,
  onOpen,
  carousel = false,
}: HomeServiceOfferCardProps) {
  const image = resolveImageUrl(service.image, siteUrl);
  const sizingClass = carousel
    ? "h-[22rem] w-full max-w-[680px] mx-auto min-[768px]:max-[1199px]:min-h-[560px]"
    : `h-[28rem] xl:h-[32rem] 2xl:h-[34rem] ${
        open
          ? "w-[min(78vw,22rem)] sm:w-[min(70vw,26rem)] lg:w-[min(42vw,34rem)] xl:w-[min(36vw,38rem)]"
          : "w-[4.35rem] border border-white/15 sm:w-[4.75rem] lg:w-[5.15rem] xl:w-[5.5rem]"
      }`;

  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" && window.innerWidth < 1200,
  );

  useEffect(() => {
    const media = window.matchMedia("(max-width: 1199px)");
    const handler = () => setIsMobile(media.matches);
    media.addEventListener("change", handler);
    return () => media.removeEventListener("change", handler);
  }, []);

  const external = /^https?:\/\//i.test(service.link);

  return (
    <article
      onMouseEnter={onOpen}
      onFocus={onOpen}
      className={`service-article--${open ? "open" : "closed"} service-rail-enter relative shrink-0 overflow-hidden rounded-[1.6rem] bg-[#1a1a1a] transition-[width,flex] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${sizingClass}`}
      style={{ animationDelay: `${index * 70}ms` }}
    >
      {open ? (
        <div className="relative h-full w-full">
          {image && (
            <img src={image} alt={service.imageAlt || service.title} className="absolute inset-0 h-full w-full object-cover" />
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/25" />
          <div className="service-item-enter absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/15 bg-black/30 px-3.5 py-1.5 backdrop-blur-md min-[768px]:max-[1199px]:px-4 min-[768px]:max-[1199px]:py-2" style={{ animationDelay: "60ms" }}>
            <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-[#ffc50a]" />
            <span className="font-oswald text-[10px] font-medium uppercase tracking-[0.24em] min-[768px]:max-[1199px]:text-[15px]">
              Service {numberLabel(index)}
            </span>
          </div>
          <div
            aria-hidden="true"
            className="service-num-echo pointer-events-none absolute -right-3 -top-9 select-none font-oswald text-[6.5rem] font-bold leading-none min-[1200px]:text-[8rem] xl:text-[9rem]"
          >
            {numberLabel(index)}
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#ffc50a]/60 to-transparent"
          />
          <div className="service-offer-body relative flex h-full flex-col justify-end p-6 text-white min-[1200px]:p-5 xl:p-7">
            <h3
              className="service-item-enter text-service-title max-w-[16rem] text-[1.7rem] leading-tight min-[1200px]:text-2xl xl:text-[2rem]"
              style={{ animationDelay: "110ms" }}
            >
              {service.title}
            </h3>
            {isMobile && service.shortDescription ? (
              <p className="service-item-enter text-service-desc-card w-fit relative z-20 mt-3 max-w-[18rem] leading-6 max-md:line-clamp-4 min-[768px]:max-[1199px]:line-clamp-6" style={{ animationDelay: "170ms" }}>
                {service.shortDescription}
              </p>
            ) : (
              <p className="service-item-enter text-service-desc-card w-fit relative z-20 mt-3 max-w-[18rem] leading-6 max-md:line-clamp-4 min-[768px]:max-[1199px]:line-clamp-6" style={{ animationDelay: "170ms" }}>
                {service.description}
              </p>
            )}
            <div
              className="service-item-enter mt-6 flex items-center justify-between border-t border-white/10 pt-5"
              style={{ animationDelay: "230ms" }}
            >
              <span className="service-number-badge grid h-11 w-11 place-items-center rounded-full bg-[#ffc50a] font-inter text-sm font-semibold text-[#141414] shadow-sm min-[768px]:max-[1199px]:h-14 min-[768px]:max-[1199px]:w-14 min-[768px]:max-[1199px]:text-[19px]">
                {numberLabel(index)}
              </span>
              {external ? (
                <a
                  href={service.link}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${service.title}`}
                  className="group/arrow inline-flex items-center gap-3"
                >
                  <span className="font-oswald text-[11px] font-medium uppercase tracking-[0.24em] text-[#ffffffb3] transition-all duration-300 group-hover/arrow:translate-x-1 group-hover/arrow:text-[#ffd75e] max-sm:hidden min-[768px]:max-[1199px]:text-[18px]">
                    Explore
                  </span>
                  <span className="service-arrow-btn grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#ffc50a] text-[#141414] transition-all duration-300 group-hover/arrow:translate-x-0.5 group-hover/arrow:bg-[#141414] group-hover/arrow:text-[#f8f8f8]">
                    <ArrowUpRight size={20} aria-hidden="true" />
                  </span>
                </a>
              ) : (
                <Link
                  to={service.link}
                  aria-label={`Open ${service.title}`}
                  className="group/arrow inline-flex items-center gap-3"
                >
                  <span className="font-oswald text-[11px] font-medium uppercase tracking-[0.24em] text-[#ffffffb3] transition-all duration-300 group-hover/arrow:translate-x-1 group-hover/arrow:text-[#ffd75e] max-sm:hidden min-[768px]:max-[1199px]:text-[18px]">
                    Explore
                  </span>
                  <span className="service-arrow-btn grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#ffc50a] text-[#141414] transition-all duration-300 group-hover/arrow:translate-x-0.5 group-hover/arrow:bg-[#141414] group-hover/arrow:text-[#f8f8f8]">
                    <ArrowUpRight size={20} aria-hidden="true" />
                  </span>
                </Link>
              )}
            </div>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={onOpen}
          aria-expanded={false}
          aria-label={`Show ${service.title}`}
          className="group flex h-full w-full flex-col items-center justify-between px-2 py-5 text-[#ffffff]"
        >
          <span
            aria-hidden="true"
            className="mb-4 h-1.5 w-1.5 rotate-45 bg-[#ffc50a]/60 transition-colors duration-300 group-hover:bg-[#ffc50a]"
          />
          <span className="font-montserrat text-[15px] font-semibold leading-none text-[#e8e8e8] transition-colors duration-300 group-hover:text-[#ffd75e] [writing-mode:vertical-rl] rotate-180">
            {service.title}
          </span>
          <span className="service-number-badge grid h-10 w-10 place-items-center rounded-full bg-[#ffc50a] font-inter text-xs font-semibold text-[#141414] shadow-sm transition-transform duration-300 group-hover:scale-110">
            {numberLabel(index)}
          </span>
        </button>
      )}
    </article>
  );
}
