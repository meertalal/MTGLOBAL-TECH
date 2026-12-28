import { useState } from "react";
import {
  innerContainerClass,
  innerSectionClass,
} from "../../../components/shared/section.styles";
import { FaqCtaPill } from "../../home/components/faq/FaqSectionBase";
import type { FaqCategory as FaqCategoryData } from "../data/faq-page.data";
import FaqCategory from "./FaqCategory";

type FaqSectionProps = {
  categories: FaqCategoryData[];
};

export default function FaqSection({ categories }: FaqSectionProps) {
  const questionIds = categories.flatMap((category) =>
    category.items.map((item, index) => `${category.id}-${index}-${item.id}`),
  );
  const defaultOpenId = questionIds[0] ?? "";
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectionIsValid =
    selectedId === null ||
    selectedId === "" ||
    questionIds.includes(selectedId);
  const openId =
    selectedId === null || !selectionIsValid ? defaultOpenId : selectedId;
  const questionOffsets = categories.map((_, index) =>
    categories
      .slice(0, index)
      .reduce((offset, category) => offset + category.items.length, 0),
  );

  return (
    <section
      id="faq"
      className={`
        ${innerSectionClass}
        relative isolate overflow-hidden bg-[#141414]
        2xl:px-16
        min-[1920px]:px-20
        min-[2560px]:px-24
      `}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-[#ffc50a]/[0.05] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-white/[0.03] blur-3xl"
      />
      <div className={`relative z-10 ${innerContainerClass}`}>
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-3.5 sm:gap-4">
          {categories.map((category, index) => (
            <FaqCategory
              key={category.id}
              category={category}
              questionOffset={questionOffsets[index] ?? 0}
              openId={openId}
              dark
              onToggle={(questionId) =>
                setSelectedId(openId === questionId ? "" : questionId)
              }
            />
          ))}
        </div>

        <FaqCtaPill
          promoDescription="Have any other questions?"
          ctaLabel="Contact Us"
          ctaHref="/contact"
          dark
        />
      </div>
    </section>
  );
}
