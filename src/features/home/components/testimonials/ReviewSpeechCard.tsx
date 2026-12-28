import type { SiteTestimonial } from "../../../content/useContent";

/** Cinematic review card — hero/services theme. */
export default function ReviewSpeechCard({ item, index }: { item: SiteTestimonial; index: number }) {
  const meta = [item.role, item.company].filter(Boolean).join(", ");

  return (
    <article className="testimonial-card relative flex h-full min-h-[16.5rem] flex-col rounded-[1.4rem] border border-white/10 bg-[#0d0d0d] px-6 pb-6 pt-7 sm:min-h-[18rem]">
      {/* Top gold hairline */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#ffc50a]/50 to-transparent"
      />

      {/* Giant outline index echo */}
      <span className="tm-card-index" aria-hidden="true">
        {String(index).padStart(2, "0")}
      </span>

      <div className="relative flex items-center justify-between gap-3">
        <div className="testimonial-card-rating flex gap-1 text-sm text-[#ffc50a]" aria-label={`${item.rating} out of 5 stars`}>
          {Array.from({ length: 5 }, (_, star) => (
            <span key={star} aria-hidden="true">{star < item.rating ? "★" : "☆"}</span>
          ))}
        </div>
        <span className="font-oswald text-[10px] font-medium uppercase tracking-[0.3em] text-[#f5f2ea]/30">
          Client review
        </span>
      </div>

      <p className="testimonial-card-quote relative mt-4 text-[17px] leading-relaxed text-white/75">
        <span className="tm-card-quote-mark" aria-hidden="true">“</span>
        {item.quote}
      </p>

      <div className="relative mt-auto border-t border-white/10 pt-5">
        <p className="testimonial-card-author truncate font-oswald text-sm font-bold uppercase tracking-wide text-[#f5f2ea]">
          {item.author}
        </p>
        {meta && <p className="testimonial-card-meta mt-1 text-[15px] leading-snug text-white/55">{meta}</p>}
      </div>
    </article>
  );
}
