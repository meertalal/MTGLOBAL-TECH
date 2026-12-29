import { Menu, X } from "lucide-react";

type MobileToggleProps = {
  open: boolean;
  onToggle: () => void;
};

/** Hamburger shown below 1100px. Owns only the toggle affordance. */
export default function MobileToggle({ open, onToggle }: MobileToggleProps) {
  return (
    <button
      type="button"
      aria-label={open ? "Close navigation menu" : "Open navigation menu"}
      aria-expanded={open}
      aria-controls="mobile-navigation"
      onClick={onToggle}
      className={[
        "inline-flex h-10 w-10 items-center justify-center rounded-full min-[768px]:max-[1199px]:h-12 min-[768px]:max-[1199px]:w-12",
        "text-[var(--white)] pb-nav-border pb-nav-border-hover",
        "transition-colors duration-200 hover:text-[var(--yellow)] focus-visible:pb-focus",
      ].join(" ")}
    >
      {open ? (
        <X size={20} strokeWidth={2} aria-hidden="true" className="h-5 w-5 min-[768px]:max-[1199px]:h-6 min-[768px]:max-[1199px]:w-6" />
      ) : (
        <Menu size={20} strokeWidth={2} aria-hidden="true" className="h-5 w-5 min-[768px]:max-[1199px]:h-6 min-[768px]:max-[1199px]:w-6" />
      )}
    </button>
  );
}
