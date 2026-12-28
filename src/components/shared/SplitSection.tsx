import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import LinkButton from "../ui/LinkButton";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { innerContainerClass } from "./section.styles";

type SplitSectionCta = {
  label: string;
  href: string;
};

type SplitSectionProps = {
  id: string;
  titleId: string;
  eyebrow: string;
  title: string;
  description: ReactNode;
  cta?: SplitSectionCta;
  /** Custom action node — overrides `cta` when provided. */
  action?: ReactNode;
  /** Rendered between the container and the panel (e.g. filter tabs). */
  toolbar?: ReactNode;
  /** When true, the last card stretches across both grid columns. */
  spanLastCard?: boolean;
  className?: string;
  children: ReactNode;
};

export function SplitSectionCard({
  icon: Icon,
  title,
  to,
  children,
  className = "",
}: {
  icon?: LucideIcon;
  title: ReactNode;
  to?: string;
  children?: ReactNode;
  className?: string;
}) {
  const classes = [
    "group relative flex h-full flex-col rounded-md border border-white/10 bg-white/[0.04] p-4",
    "transition-[transform,border-color,box-shadow,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
    "hover:-translate-y-0.5 hover:border-[#ffc50a]/30 hover:bg-white/[0.06] hover:shadow-[0_18px_40px_-18px_rgba(0,0,0,0.7)]",
    "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffc50a]",
    className,
  ].join(" ");

  const body = (
    <>
      {Icon && (
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#ffc50a]/10 text-[#ffc50a] ring-1 ring-[#ffc50a]/20 transition-colors duration-300 group-hover:bg-[#ffc50a]/15 group-hover:ring-[#ffc50a]/35">
          <Icon size={17} strokeWidth={1.9} aria-hidden="true" />
        </span>
      )}
      <h3 className="mt-4 font-oswald text-base font-semibold uppercase leading-snug tracking-[0.04em] text-white transition-colors duration-300 group-hover:text-[#ffc50a]">
        {title}
      </h3>
      {children && (
        <div className="mt-1.5 font-hand text-[13px] leading-[1.4] text-white/55 [&_a]:mt-4 [&_a]:inline-flex">
          {children}
        </div>
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes}>
        {body}
      </Link>
    );
  }
  return <article className={classes}>{body}</article>;
}

export default function SplitSection({
  id,
  titleId,
  eyebrow,
  title,
  description,
  cta,
  action,
  toolbar,
  spanLastCard = false,
  className = "bg-[#141414]",
  children,
}: SplitSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={`relative isolate scroll-mt-24 overflow-hidden sm:scroll-mt-24 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_85%_-10%,rgba(255,197,10,0.06),transparent_70%)]"
      />

      <div className={`relative z-10 ${innerContainerClass} px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20 xl:px-12`}>
        {toolbar}

        <Reveal>
          <div className="rounded-md border border-white/10 bg-[#1b1b1f] p-12 shadow-[0_40px_90px_-40px_rgba(0,0,0,0.85)] max-sm:p-5">
            <SectionHeader
              titleId={titleId}
              eyebrow={eyebrow}
              title={title}
              description={description}
              className="mb-8"
            />
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,32fr)_minmax(0,68fr)]">
              <div className="lg:self-center">
                {(action || cta) && (
                  <div className="mt-7">
                    {action ??
                      (cta ? (
                        <LinkButton to={cta.href} variant="primary" showArrow>
                          {cta.label}
                        </LinkButton>
                      ) : null)}
                  </div>
                )}
              </div>

              <div
                className={`grid grid-cols-1 auto-rows-fr gap-4 min-[640px]:grid-cols-2 ${
                  spanLastCard ? "sm:[&>*:last-child]:col-span-2" : ""
                }`}
              >
                {children}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
