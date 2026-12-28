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
  onClick?: () => void;
};

/** "Let's Talk" pill with a small arrow circle on the right. */
export default function CtaButton({
  label,
  href,
  className,
  radiusClass = "rounded-full",
  size = "sm",
  onClick,
}: CtaButtonProps) {
  const isMd = size === "md";

  return (
    <Link
      to={href}
      onClick={onClick}
      className={[
        navCtaPillClass,
        isMd ? navCtaSizeMdClass : navCtaSizeSmClass,
        radiusClass,
        "group",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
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
    </Link>
  );
}
