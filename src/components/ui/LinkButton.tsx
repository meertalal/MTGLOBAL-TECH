import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type LinkButtonProps = {
  to: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  showArrow?: boolean;
  className?: string;
  external?: boolean;
};

const variants = {
  primary:
    "border border-[#ffc50a] bg-[#ffc50a] text-[#141414] shadow-[0_10px_30px_rgba(255,197,10,0.22)] hover:bg-[#ffd23f] hover:border-[#ffd23f] hover:shadow-[0_14px_36px_rgba(255,197,10,0.3)]",
  secondary:
    "border border-white/15 bg-[#0d0d0d] text-white/85 hover:border-[#ffc50a]/60 hover:bg-[#141414] hover:text-[#ffc50a]",
  ghost:
    "border border-white/25 bg-transparent text-white/80 hover:border-[#ffc50a]/60 hover:text-[#ffc50a]",
};

export default function LinkButton({
  to,
  children,
  variant = "primary",
  showArrow = false,
  className = "",
  external = false,
}: LinkButtonProps) {
  const classes = [
    "group inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5",
    "font-inter text-xs font-bold uppercase tracking-wide no-underline",
    "transition-[transform,box-shadow,background-color,border-color,color] duration-300",
    "hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4",
    "focus-visible:outline-[#ffc50a] sm:min-h-12 sm:px-6 sm:text-sm",
    variants[variant],
    className,
  ].join(" ");

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          size={16}
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      )}
    </>
  );

  if (external || to.startsWith("#") || to.startsWith("http") || to.startsWith("mailto:")) {
    return (
      <a href={to} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <Link to={to} className={classes}>
      {content}
    </Link>
  );
}
