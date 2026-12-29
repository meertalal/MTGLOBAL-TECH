import { Link } from "react-router-dom";

type LogoProps = {
  href?: string;
  tagline?: string;
};

/** Brand block: logo icon + PAYBLINK wordmark + tiny uppercase tagline. */
export default function Logo({
  href = "/",
  tagline = "Full-Stack & AI Developer",
}: LogoProps) {
  return (
    <Link
      to={href}
      aria-label="Mir Talal home"
      className="flex shrink-0 items-center gap-2 rounded-2xl focus-visible:pb-focus sm:gap-2.5"
    >
      <img
        src="/image/logo/nav-logo.webp"
        alt="Mir Talal"
        className="block h-[40px] w-auto min-[560px]:h-[44px] min-[768px]:max-[1199px]:h-[54px]"
        width={200}
        height={44}
        loading="eager"
        decoding="async"
      />
      <span className="flex min-w-0 flex-col leading-none">
        <span className="flex items-center gap-1.5 font-oswald text-[15px] font-bold uppercase tracking-[0.08em] text-[var(--white)] min-[768px]:max-[1199px]:text-[17px]">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--yellow)]"
          />
          Mir Talal Baloch
        </span>
        <span className="mt-1 font-hand text-[15px] font-normal not-italic lowercase text-[color-mix(in_srgb,var(--white)_55%,transparent)] [word-spacing:0.1em] min-[768px]:max-[1199px]:text-[16px]">
          {tagline}
        </span>
      </span>
    </Link>
  );
}
