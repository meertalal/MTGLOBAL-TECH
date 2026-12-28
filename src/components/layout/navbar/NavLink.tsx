import { Link } from "react-router-dom";
import type { NavigationLink } from "../../../types/navigation";
import {
  navLinkActiveClass,
  navLinkIdleClass,
  navLinkMobileShapeClass,
  navLinkShapeClass,
  navTextBaseClass,
} from "./nav.styles";

type NavLinkProps = NavigationLink & {
  /** Current route, used to derive the active pill (dependency inversion). */
  currentRoute?: string;
  mobile?: boolean;
  onClick?: () => void;
};

function isLinkActive(href: string, currentRoute?: string) {
  const route = (currentRoute ?? "/").replace(/\/+$/, "") || "/";

  return href === "/" ? route === "/" : route === href || route.startsWith(`${href}/`);
}

/** One menu link: active route gets the yellow pill and aria-current. */
export default function NavLink({
  label,
  href,
  currentRoute,
  mobile = false,
  onClick,
}: NavLinkProps) {
  const active = isLinkActive(href, currentRoute);

  return (
    <Link
      to={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={[
        navTextBaseClass,
        mobile ? navLinkMobileShapeClass : navLinkShapeClass,
        active ? navLinkActiveClass : navLinkIdleClass,
      ].join(" ")}
    >
      {label}
    </Link>
  );
}
