import type { NavigationLink, NavbarCta } from "../types/navigation";

/** Single source of truth for navbar links (DRY). */
export const navigationLinks: NavigationLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/faq" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const navbarCta: NavbarCta = {
  label: "Let's Talk",
  href: "/contact",
};
