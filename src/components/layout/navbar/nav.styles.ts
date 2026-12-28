/*
 * Navbar class factories for the floating dark pill bar. Every color comes
 * from the palette variables in src/index.css; typography lives here once.
 */

/** Oswald 600 condensed uppercase text used across the navbar. */
export const navTextBaseClass = `
  font-oswald text-[13px] font-semibold uppercase tracking-[0.04em]
  whitespace-nowrap no-underline
  transition-[color,background-color,border-color] duration-200 ease-out
  focus-visible:pb-focus
`.trim();

/** Compact pill shape for menu links. */
export const navLinkShapeClass = "px-[7px] py-[6px] rounded-full";

/** Stacked link shape inside the mobile dropdown. */
export const navLinkMobileShapeClass =
  "block w-full text-left px-[14px] py-[10px] rounded-[14px]";

/** Active link: yellow pill with dark text. */
export const navLinkActiveClass =
  "bg-[var(--yellow)] text-[var(--dark)] hover:text-[var(--dark)]";

/** Idle link: white text, subtle tint + yellow text on hover. */
export const navLinkIdleClass =
  "text-[var(--white)] hover:text-[var(--yellow)] hover:bg-[color-mix(in_srgb,var(--white)_6%,transparent)]";

/** "Let's Talk" pill: yellow fill, dark text, dark arrow circle. */
export const navCtaPillClass = `
  ${navTextBaseClass}
  inline-flex items-center gap-2
  bg-[var(--yellow)] text-[var(--dark)]
  hover:bg-[var(--dark)] hover:text-[var(--white)] pb-nav-border pb-nav-border-hover
`.trim();

/** Compact navbar sizing. */
export const navCtaSizeSmClass = "px-3.5 py-[9px]";

/** Contact-form submit sizing (matches .contact-form-action). */
export const navCtaSizeMdClass = "min-h-12 px-7";

/** Small dark circle holding the white CTA arrow. */
export const ctaArrowCircleClassName =
  "inline-flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-[var(--dark)] text-[var(--white)] transition-transform duration-200 group-hover:translate-x-1";

/** Contact-form submit arrow circle, sized and padded like its inline SVG. */
export const ctaArrowCircleMdClassName =
  "h-[26px] w-[26px] shrink-0 rounded-full bg-[var(--dark)] p-1.5 text-[var(--white)] transition group-hover:translate-x-0.5";

/** Round outlined chat icon button. */
export const chatButtonClass = `
  inline-flex h-10 w-10 items-center justify-center rounded-full
  text-[var(--white)] pb-nav-border pb-nav-border-hover
  transition-colors duration-200 hover:text-[var(--yellow)] focus-visible:pb-focus
`.trim();
