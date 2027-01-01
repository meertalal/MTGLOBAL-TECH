import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import {
  ctaArrowCircleClassName,
  ctaArrowCircleMdClassName,
  navCtaPillClass,
  navCtaSizeMdClass,
  navCtaSizeSmClass,
} from "./nav.styles";

type CtaButtonProps = {
  label: string;
  href: string;
  className?: string;
  radiusClass?: string;
  /** "sm" = compact navbar pill, "md" = contact-form submit button size. */
  size?: "sm" | "md";
  /** Render a plain anchor (mailto:, tel:, external URLs) instead of a router link. */
  external?: boolean;
  onClick?: () => void;
};

/** "Let's Talk" pill with a small arrow circle on the right. */
export default function CtaButton({
  label,
  href,
  className,
  radiusClass = "rounded-full",
  size = "sm",
  external = false,
  onClick,
}: CtaButtonProps) {
  const isMd = size === "md";
  const classNames = [
    navCtaPillClass,
    isMd ? navCtaSizeMdClass : navCtaSizeSmClass,
    radiusClass,
    "group",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {label}
      {isMd ? (
        <ArrowRight
          size={16}
          aria-hidden="true"
          className={ctaArrowCircleMdClassName}
        />
      ) : (
        <span aria-hidden="true" className={ctaArrowCircleClassName}>
          <ArrowRight size={13} strokeWidth={2.5} />
        </span>
      )}
    </>
  );

  if (external) {
    return (
      <a href={href} onClick={onClick} className={classNames}>
        {content}
      </a>
    );
  }

  return (
    <Link to={href} onClick={onClick} className={classNames}>
      {content}
    </Link>
  );
}
