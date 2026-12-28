import { ArrowLeft, ArrowRight } from "lucide-react";
import { useTestimonials } from "../../../content/useContent";
import Reveal from "../../../../components/shared/Reveal";
import SectionHeader from "../../../../components/shared/SectionHeader";
import { innerContainerClass } from "../../../../components/shared/section.styles";
import ReviewSpeechCard from "./ReviewSpeechCard";
import { useReviewCarousel } from "./useReviewCarousel";

const SECTION_EYEBROW = "CLIENT REVIEWS";
const SECTION_TITLE_LINES = "Read reviews,\nride with confidence.";
const pad = (n: number) => String(n).padStart(2, "0");

export default function HomeTestimonialsSection() {
  const items = useTestimonials();
  const { index, columns, paused, pause, resume, previous, next } = useReviewCarousel(items.length);

  if (items.length === 0) return null;

  const average = (items.reduce((sum, item) => sum + item.rating, 0) / items.length).toFixed(1);
  const cardWidth = `calc((100% - ${(columns - 1)} * 1rem) / ${columns})`;
  const firstVisible = index + 1;
  const lastVisible = Math.min(index + columns, items.length);

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="relative isolate scroll-mt-20 overflow-hidden bg-[#141414] px-4 py-14 min-[480px]:px-5 sm:scroll-mt-24 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      onMouseEnter={pause}
      onMouseLeave={resume}
    >
      <div className={`relative z-10 ${innerContainerClass}`}>
        <Reveal>
          <SectionHeader
            titleId="testimonials-title"
            eyebrow={SECTION_EYEBROW}
            title={SECTION_TITLE_LINES}
            description={
              <>
                <span className="font-semibold text-[#f8f8f8]">{average}/5</span>
                {" "}client rating, based on {items.length} review{items.length === 1 ? "" : "s"}.
              </>
            }
          />
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-8 grid grid-cols-[minmax(0,1fr)] items-center gap-8 min-[480px]:mt-10 min-[1200px]:mt-12 min-[1200px]:grid-cols-[16rem_minmax(0,1fr)] xl:grid-cols-[18rem_minmax(0,1fr)]">
            <div className="tm-intro mx-auto w-full max-w-xs text-center min-[1200px]:mx-0 min-[1200px]:text-left">
              <p aria-hidden="true" className="tm-quote-mark">“</p>
              <p className="tm-intro-title mt-1 font-oswald text-xl font-bold uppercase leading-tight text-[#f5f2ea] sm:text-2xl lg:block lg:text-3xl">
                What our clients say
              </p>

              {/* Rating score card */}
              <div className="tm-score mx-auto mt-5 flex w-fit items-center gap-4 rounded-2xl border border-[#ffc50a]/25 bg-[#0d0d0d] px-5 py-4 text-left min-[1200px]:mx-0 min-[1200px]:w-auto">
                <span className="tm-rating-big shrink-0 font-oswald font-bold leading-none text-[#ffc50a]">
                  {average}
                  <span className="text-lg font-semibold text-[#f5f2ea]/40">/5</span>
                </span>
                <span aria-hidden="true" className="h-10 w-px shrink-0 bg-white/10" />
                <span className="min-w-0">
                  <span className="tm-rating-stars flex gap-1 text-sm text-[#ffc50a]" aria-hidden="true">
                    {Array.from({ length: 5 }, (_, star) => (
                      <span key={star}>{star < Math.round(Number(average)) ? "★" : "☆"}</span>
                    ))}
                  </span>
                  <span className="mt-1 block font-oswald text-[10px] font-medium uppercase tracking-[0.25em] text-[#f5f2ea]/40">
                    Client rating
                  </span>
                </span>
              </div>

              {/* Counter + nav row */}
              <div className="mt-6 flex items-center justify-center gap-5 min-[1200px]:justify-start">
                <p className="tm-counter font-oswald text-sm font-semibold uppercase tracking-[0.2em] text-[#ffc50a]">
                  {pad(firstVisible)}
                  <span aria-hidden="true" className="mx-2 inline-block h-px w-8 bg-[#ffc50a]/50 align-middle" />
                  {pad(lastVisible)}
                  <span className="ml-3 text-[#f5f2ea]/40">/ {pad(items.length)}</span>
                </p>
                <span aria-hidden="true" className="hidden h-6 w-px bg-white/10 min-[480px]:block" />
                <div className="flex items-center gap-2.5">
                  <button type="button" onClick={previous} aria-label="Previous review" className="tm-nav-btn">
                    <ArrowLeft size={17} aria-hidden="true" />
                  </button>
                  <button type="button" onClick={next} aria-label="Next review" className="tm-nav-btn">
                    <ArrowRight size={17} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {/* Film-frame carousel viewport */}
            <div className="tm-frame relative min-w-0 rounded-[1.6rem] border border-white/10 bg-[#0d0d0d]/60 p-3 sm:p-4">
              <i className="tm-tick tm-tick--tl" aria-hidden="true" />
              <i className="tm-tick tm-tick--tr" aria-hidden="true" />
              <i className="tm-tick tm-tick--bl" aria-hidden="true" />
              <i className="tm-tick tm-tick--br" aria-hidden="true" />

              <div className="overflow-hidden">
                <div
                  className="flex w-full items-stretch gap-4 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ transform: `translateX(calc(-${index} * (${cardWidth} + 1rem)))` }}
                >
                  {items.map((item, itemIndex) => (
                    <div key={item.id} className="shrink-0 pb-4" style={{ width: cardWidth }}>
                      <ReviewSpeechCard item={item} index={itemIndex + 1} />
                    </div>
                  ))}
                </div>
              </div>
              {items.length > columns && (
                <div className="tm-progress-track" aria-hidden="true">
                  <span
                    key={index}
                    className="tm-progress-fill"
                    style={{ animationPlayState: paused ? "paused" : "running" }}
                  />
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
