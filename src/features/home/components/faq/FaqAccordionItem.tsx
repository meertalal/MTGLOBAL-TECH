import { Plus, X } from "lucide-react";
import type { HomeFaqItem } from "../../data/faq.data";
import {
  faqItemBaseClass,
  faqItemClosedClass,
  faqItemClosedDarkClass,
  faqItemOpenClass,
  faqItemOpenDarkClass,
  faqToggleClosedClass,
  faqToggleClosedDarkClass,
  faqToggleOpenClass,
  faqToggleOpenDarkClass,
} from "./faq.styles";

type FaqAccordionItemProps = {
  item: Pick<HomeFaqItem, "id" | "question" | "answer">;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
  idPrefix?: string;
  anchorId?: string;
  dark?: boolean;
};

/** FAQ row: index · question · +/- — expand stays clean (SRP). */
export default function FaqAccordionItem({
  item,
  index,
  isOpen,
  onToggle,
  idPrefix,
  anchorId,
  dark = false,
}: FaqAccordionItemProps) {
  const itemId = idPrefix ?? item.id;
  const panelId = `faq-panel-${itemId}`;
  const buttonId = `faq-button-${itemId}`;

  return (
    <div
      id={anchorId}
      className={`faq-accordion-item ${faqItemBaseClass} ${isOpen ? (dark ? faqItemOpenDarkClass : faqItemOpenClass) : (dark ? faqItemClosedDarkClass : faqItemClosedClass)} ${anchorId ? "scroll-mt-24" : ""}`}
    >
      <button
        id={buttonId}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={onToggle}
        className="group flex w-full items-center gap-3 px-4 py-4 text-left sm:gap-4 sm:px-6 sm:py-5"
      >
        <span
          aria-hidden="true"
          className="fq-index w-6 shrink-0 font-inter text-sm font-medium tabular-nums text-[#a3a3a3] sm:w-7 sm:text-base"
        >
          {String(index).padStart(2, "0")}
        </span>

        <span className="fq-question min-w-0 flex-1 font-montserrat text-sm font-bold leading-snug text-[#ffffff] sm:text-base">
          {item.question}
        </span>

        <span
          className={`faq-toggle-icon ${isOpen ? (dark ? faqToggleOpenDarkClass : faqToggleOpenClass) : (dark ? faqToggleClosedDarkClass : faqToggleClosedClass)}`}
          aria-hidden="true"
        >
          {isOpen ? (
            <X size={16} strokeWidth={2.2} />
          ) : (
            <Plus size={16} strokeWidth={2.2} />
          )}
        </span>
      </button>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <p className="fq-answer hero-description px-4 pb-5 font-inter text-sm leading-relaxed text-[#a3a3a3] sm:px-6 sm:pl-[3.5rem] sm:pr-16 sm:pb-6">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}
