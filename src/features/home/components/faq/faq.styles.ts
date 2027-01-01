/**
 * Home FAQ design tokens (DRY).
 * Same large radius closed + open so expand never clips oddly.
 */
export const faqItemBaseClass = `
  overflow-hidden rounded-[1.75rem] border
  transition duration-300 ease-out
`.trim();

export const faqItemClosedClass = `
  border-transparent bg-[#1a1a1a]
  
  hover:bg-white hover:border-[#e8e8e8]
  
`.trim();

export const faqItemOpenClass = `
  border-[#e8e8e8] bg-white
  
`.trim();

export const faqItemClosedDarkClass = `
  border-white/10 bg-[#222222]
  
  hover:border-[#ffc50a]/40 hover:bg-[#262626]
`.trim();

export const faqItemOpenDarkClass = `
  border-[#ffc50a]/40 bg-[#222222]
  
`.trim();

export const faqToggleClosedClass = `
  inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full
  bg-[#1a1a1a] text-white 
  transition duration-300 group-hover:bg-[#262626]
  sm:h-10 sm:w-10
`.trim();

export const faqToggleOpenClass = `
  inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full
  border border-[#ededed] bg-white text-[#1a1a1a] 
  sm:h-10 sm:w-10
`.trim();

export const faqToggleClosedDarkClass = `
  inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full
  bg-[#141414] text-[#ffc50a] 
  transition duration-300 group-hover:bg-[#262626]
  sm:h-10 sm:w-10
`.trim();

export const faqToggleOpenDarkClass = `
  inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full
  border border-[#ffc50a]/40 bg-[#141414] text-[#ffc50a] 
  sm:h-10 sm:w-10
`.trim();
