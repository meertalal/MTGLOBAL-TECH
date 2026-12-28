import { Link } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { chatButtonClass } from "./nav.styles";

type ChatIconButtonProps = {
  href?: string;
  onClick?: () => void;
};

/** Round outlined chat affordance sitting next to the CTA. */
export default function ChatIconButton({
  href = "/contact",
  onClick,
}: ChatIconButtonProps) {
  return (
    <Link
      to={href}
      onClick={onClick}
      aria-label="Chat with us"
      className={chatButtonClass}
    >
      <MessageCircle size={18} strokeWidth={2} aria-hidden="true" />
    </Link>
  );
}
