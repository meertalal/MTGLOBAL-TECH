import FaqSectionBase from "../../home/components/faq/FaqSectionBase";
import {
  contactFaqCopy,
  contactSectionFaqs,
} from "../data/contact-page.data";

/** Contact FAQ — contact-specific questions and copy (not the home feed). */
export default function FaqSection() {
  return (
    <FaqSectionBase
      id="faq"
      titleId="contact-faq-title"
      eyebrow={contactFaqCopy.eyebrow}
      title={contactFaqCopy.title}
      description={contactFaqCopy.description}
      items={contactSectionFaqs}
      promoDescription={contactFaqCopy.promoDescription}
      ctaLabel={contactFaqCopy.ctaLabel}
      ctaHref={contactFaqCopy.ctaHref}
    />
  );
}
