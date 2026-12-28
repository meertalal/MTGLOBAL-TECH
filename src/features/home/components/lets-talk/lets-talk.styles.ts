/**
 * Let's Talk form tokens (DRY).
 * Dark contact-page styling: #141414 fields, white/15 border, accent focus.
 */
export const letsTalkFieldClass = `
  w-full min-h-12 rounded-full border border-white/15 bg-[#141414]
  px-5 py-3.5 font-inter text-[15px] text-white outline-none
  transition duration-200 placeholder:text-white/40
  focus:border-[#ffc50a] focus:ring-[3px] focus:ring-[#ffc50a]/15
`.trim();

export const letsTalkLabelClass =
  "mb-1.5 block font-oswald text-[11px] font-light uppercase tracking-[0.08em] text-white";

export const letsTalkCountryTriggerClass = `
  flex min-h-12 w-full items-center justify-between rounded-full border border-white/15
  bg-[#141414] px-5 py-3.5 text-left font-inter text-[15px] text-white
  outline-none transition duration-200
  focus:border-[#ffc50a] focus:ring-[3px] focus:ring-[#ffc50a]/15
`.trim();

/** Message / textarea keeps rounded card shape. */
export const letsTalkTextareaClass = `
  w-full min-h-[8.5rem] resize-none rounded-[1.35rem] border border-white/15 bg-[#141414]
  px-5 py-3.5 font-inter text-[15px] leading-6 text-white outline-none
  transition duration-200 placeholder:text-white/40
  focus:border-[#ffc50a] focus:ring-[3px] focus:ring-[#ffc50a]/15
`.trim();
