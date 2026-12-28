export interface NavigationLink {
  label: string;
  href: string;
}

export interface NavbarCta {
  label: string;
  href: string;
}

export interface NavbarProps {
  links?: NavigationLink[];
  cta?: NavbarCta;
  currentRoute?: string;
}
