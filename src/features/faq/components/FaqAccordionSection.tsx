import { useState } from "react";
import {
  innerContainerClass,
  innerSectionClass,
} from "../../../components/shared/section.styles";
import FaqAccordionItem from "../../home/components/faq/FaqAccordionItem";
import { FaqCtaPill } from "../../home/components/faq/FaqSectionBase";
import { useFaqPageData } from "../useFaqPageData";
import { resolveFaqOpenId } from "./faqAccordion.utils";

type FaqAccordionSectionProps = {
  ctaHref?: string;
};

/** Shared FAQ accordion section — identical markup on /faq and /contact. */
export default function FaqAccordionSection({ ctaHref = "/contact" }: FaqAccordionSectionProps) {
  const { faqItems } = useFaqPageData();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const defaultOpenId = faqItems[0]?.id ?? "";
  const openId = resolveFaqOpenId(
    selectedId,
    faqItems.map((item) => item.id),
    defaultOpenId,
  );

  return (
    <section
      id="faq"
      aria-label="Frequently asked questions"
      className={`${innerSectionClass} homepage-motion faq-edu-answers bg-[#1a1a1a] 2xl:px-16 min-[1920px]:px-20 min-[2560px]:px-24`}
    >
      <div className={`relative z-10 ${innerContainerClass}`}>
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-3.5 sm:gap-4">
          {faqItems.map((item, index) => (
            <FaqAccordionItem
              key={item.id}
              item={item}
              index={index + 1}
              isOpen={openId === item.id}
              dark
              onToggle={() => setSelectedId(openId === item.id ? "" : item.id)}
            />
          ))}
        </div>

        <FaqCtaPill
          promoDescription="Something else on your mind? Just ask."
          ctaLabel="Let's Talk"
          ctaHref={ctaHref}
          dark
        />
      </div>
    </section>
  );
}
