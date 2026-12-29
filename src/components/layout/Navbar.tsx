import Logo from "./navbar/Logo";
import NavLinks from "./navbar/NavLinks";
import ChatIconButton from "./navbar/ChatIconButton";
import CtaButton from "./navbar/CtaButton";
import MobileToggle from "./navbar/MobileToggle";
import MobileMenu from "./navbar/MobileMenu";
import type { NavbarProps } from "../../types/navigation";
import { navigationLinks, navbarCta } from "../../data/navigation";
import useNavbarUi from "../../hooks/useNavbarUi";

/**
 * Floating pill navbar: logo on the left, centered links, chat icon plus
 * "Let's Talk" CTA on the right. Compact by default and expands after a
 * small scroll offset. It only composes the child components; menu data
 * and the current route arrive as props (dependency inversion).
 */
export default function Navbar({
  links = navigationLinks,
  cta = navbarCta,
  currentRoute = "/",
}: NavbarProps) {
  const { menuOpen, isScrolled, toggleMenu, closeMenu } = useNavbarUi();

  return (
    <header
      className={[
        "fixed left-1/2 top-3 z-[1000] flex h-[68px] min-[768px]:max-[1199px]:h-[80px]",
        "-translate-x-1/2 items-center justify-between",
        "gap-2 rounded-full bg-[var(--dark-gray)] pb-nav-border navbar-pill",
        "px-4 min-[560px]:px-5 min-[1240px]:px-5 min-[1440px]:px-8",
        "transition-[width] duration-500 ease-out",
        "w-[min(92%,1040px)] min-[1240px]:w-[min(80%,1040px)]",
        isScrolled && "min-[1240px]:w-[min(94%,1280px)]",
      ].join(" ")}
    >
      <Logo href="/" />

      <div className="hidden min-[1240px]:flex min-w-0 flex-1 items-center justify-center">
        <NavLinks links={links} currentRoute={currentRoute} />
      </div>

      <div className="hidden items-center gap-2 min-[1240px]:flex min-[1440px]:gap-3">
        <ChatIconButton />
        <CtaButton label={cta.label} href={cta.href} />
      </div>

      <MobileMenu
        open={menuOpen}
        onClose={closeMenu}
        links={links}
        currentRoute={currentRoute}
        cta={cta}
        toggle={
          <div className="flex items-center min-[1240px]:hidden">
            <MobileToggle open={menuOpen} onToggle={toggleMenu} />
          </div>
        }
      />
    </header>
  );
}
