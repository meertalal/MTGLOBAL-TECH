import { useEffect, useRef, type ReactNode } from "react";
import type { NavigationLink, NavbarCta } from "../../../types/navigation";
import NavLink from "./NavLink";
import CtaButton from "./CtaButton";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
  links: NavigationLink[];
  currentRoute: string;
  cta: NavbarCta;
  /** Rendered inside the outside-click boundary (e.g. the mobile toggle). */
  toggle?: ReactNode;
};

/**
 * Dropdown that opens below the floating bar below 1100px. Links stack
 * vertically inside a scrollable card, so nothing scrolls horizontally.
 */
export default function MobileMenu({
  open,
  onClose,
  links,
  currentRoute,
  cta,
  toggle,
}: MobileMenuProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown, { passive: true });
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <div ref={containerRef} className="hidden max-[1239px]:contents">
      {toggle}
      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        aria-hidden={!open}
        inert={!open}
        className={[
          "fixed left-1/2 top-[92px] z-[1000] -translate-x-1/2",
          "w-[min(92%,640px)] max-h-[calc(100dvh-116px)] overflow-y-auto overscroll-contain",
          "rounded-[24px] bg-[var(--dark-gray)] pb-nav-border navbar-pill p-4",
          "shadow-[0_24px_60px_rgba(0,0,0,0.45)]",
          "origin-top transition-[opacity,transform,visibility] duration-300 ease-out",
          open
            ? "visible translate-y-0 scale-y-100 opacity-100"
            : "invisible -translate-y-2 scale-y-95 opacity-0 pointer-events-none",
        ].join(" ")}
      >
        <ul className="flex list-none flex-col gap-1">
          {links.map((link) => (
            <li key={link.href}>
              <NavLink {...link} currentRoute={currentRoute} mobile onClick={onClose} />
            </li>
          ))}
        </ul>
        <div className="mt-3 flex flex-col border-t pb-nav-border pt-3" style={{ borderColor: "color-mix(in srgb, var(--white) 12%, transparent)" }}>
          <CtaButton
            label={cta.label}
            href={cta.href}
            className="w-full justify-between"
            onClick={onClose}
          />
        </div>
      </nav>
    </div>
  );
}
