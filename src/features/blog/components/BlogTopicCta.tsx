import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "../../../components/shared/Reveal";

export default function BlogTopicCta() {
  return (
    <Reveal delay={120}>
      <div className="group relative mt-8 flex flex-col gap-4 overflow-hidden rounded-[22px] border border-white/10 bg-gradient-to-b from-[#17171a] via-[#101012] to-[#0a0a0c] px-5 py-5 shadow-[0_12px_32px_rgba(0,0,0,0.4)] transition-[border-color,box-shadow] duration-300 hover:border-[#ffc50a]/40 sm:flex-row sm:items-center sm:justify-between sm:rounded-[26px] sm:px-7 sm:py-6">
        <span
          aria-hidden="true"
          className="absolute inset-x-8 top-0 h-0.5 bg-[linear-gradient(90deg,transparent,#ffc50a,#ffd34d,#ffc50a,transparent)]"
        />
        <div>
          <p className="font-oswald text-sm font-semibold uppercase tracking-[0.04em] text-white sm:text-base">Have a topic in mind?</p>
          <p className="mt-1 font-hand text-[14px] leading-relaxed text-white/55 sm:text-[15px]">Suggest a question or challenge you would like to see covered.</p>
        </div>
        <Link
          to="/contact"
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#ffc50a] px-5 font-oswald text-[12px] font-semibold uppercase tracking-[0.08em] text-[#141414] shadow-[0_6px_18px_rgba(255,197,10,0.22)] transition duration-300 hover:bg-[#141414] hover:text-white hover:shadow-[inset_0_0_0_1px_#ffc50a] sm:text-[13px]"
        >
          Suggest a topic <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </Reveal>
  );
}
