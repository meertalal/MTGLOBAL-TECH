import type { NavigationLink } from "../../../types/navigation";
import NavLink from "./NavLink";

type NavLinksProps = {
  links: NavigationLink[];
  currentRoute: string;
};

/** Center menu: links rendered from the single data array (DRY). */
export default function NavLinks({ links, currentRoute }: NavLinksProps) {
  return (
    <nav aria-label="Primary navigation" className="min-w-0">
      <ul className="flex list-none items-center gap-[1px]">
        {links.map((link) => (
          <li key={link.href}>
            <NavLink {...link} currentRoute={currentRoute} />
          </li>
        ))}
      </ul>
    </nav>
  );
}
