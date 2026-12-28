import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "../../../../components/shared/Reveal";
import SectionHeader from "../../../../components/shared/SectionHeader";
import {
  innerContainerClass,
  innerSectionClass,
} from "../../../../components/shared/section.styles";
import type { HomeFaqItem } from "../../data/faq.data";
import FaqAccordionItem from "./FaqAccordionItem";

type FaqEntry = Pick<HomeFaqItem, "id" | "question" | "answer">;

type FaqCtaPillProps = {
  promoDescription: string;
  ctaLabel: string;
  ctaHref: string;
  dark?: boolean;
};

const ctaLinkClass = `
  group inline-flex items-center gap-1 font-semibold
  transition hover:text-[#ffc50a]
  focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffc50a]
`.trim();

/**
 * Shared bottom prompt pill used across all FAQ sections.
 */
export function FaqCtaPill({
  promoDescription,
  ctaLabel,
  ctaHref,
  dark = false,
}: FaqCtaPillProps) {
  const linkContent = (
    <>
      {ctaLabel}
      <ArrowRight
        size={14}
        aria-hidden="true"
        className="transition group-hover:translate-x-0.5"
      />
    </>
  );

  return (
    <div className="mx-auto mt-8 flex max-w-3xl justify-center sm:mt-10">
      <p
        className={`
          faq-cta-pill hero-description inline-flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1
          rounded-full border px-4 py-2.5 text-center font-inter text-sm shadow-[0_6px_18px_rgba(0,0,0,0.2)]
          ${dark
            ? "border-white/10 bg-[#222222] text-[#eeeeee]"
            : "border-[#e8e8e8] bg-white text-[#a3a3a3] shadow-[0_6px_18px_rgba(15,48,91,0.04)]"}
        `}
      >
        <span className={dark ? "font-hand" : undefined}>{promoDescription}</span>
        {ctaHref.startsWith("/") ? (
          <Link to={ctaHref} className={`${ctaLinkClass} ${dark ? "font-hand text-[#ffc50a]" : "text-[#1a1a1a]"}`}>
            {linkContent}
          </Link>
        ) : (
          <a href={ctaHref} className={`${ctaLinkClass} ${dark ? "font-hand text-[#ffc50a]" : "text-[#1a1a1a]"}`}>
            {linkContent}
          </a>
        )}
      </p>
    </div>
  );
}

type FaqSectionBaseProps = {
  id?: string;
  titleId: string;
  eyebrow: string;
  title: string;
  description: string;
  items: readonly FaqEntry[];
  promoDescription: string;
  ctaLabel: string;
  ctaHref: string;
  /** "dark" matches the contact page heading style (Oswald white on dark). */
  theme?: "light" | "dark";
};

/**
 * Reusable FAQ section matching the Home FAQ design (SectionHeader, rounded cards, pill CTA).
 */
export default function FaqSectionBase({
  id,
  titleId,
  eyebrow,
  title,
  description,
  items,
  promoDescription,
  ctaLabel,
  ctaHref,
  theme = "light",
}: FaqSectionBaseProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const defaultOpenId = items[0]?.id ?? "";
  const selectionIsValid =
    selectedId === null ||
    selectedId === "" ||
    items.some((item) => item.id === selectedId);
  const openId =
    selectedId === null || !selectionIsValid ? defaultOpenId : selectedId;

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={`
        ${innerSectionClass}
        ${theme === "dark" ? "bg-[#1a1a1a]" : "bg-white"}
        2xl:px-16
        min-[1920px]:px-20
        min-[2560px]:px-24
      `}
    >
      <div className={`relative z-10 ${innerContainerClass}`}>
        <Reveal className="[&>header]:mb-0 [&>div]:mb-0">
          <SectionHeader
            titleId={titleId}
            eyebrow={eyebrow}
            title={title}
            description={description}
            className="mb-0"
          />
        </Reveal>

        <Reveal delay={100}>
          <div className="mx-auto mt-8 flex w-full max-w-3xl flex-col gap-3.5 sm:mt-10 sm:gap-4">
            {items.map((item, index) => (
              <FaqAccordionItem
                key={item.id}
                item={item}
                index={index + 1}
                isOpen={openId === item.id}
                idPrefix={id ? `${id}-${item.id}` : undefined}
                onToggle={() => setSelectedId(openId === item.id ? "" : item.id)}
                dark={theme === "dark"}
              />
            ))}
          </div>

          <FaqCtaPill
            promoDescription={promoDescription}
            ctaLabel={ctaLabel}
            ctaHref={ctaHref}
            dark={theme === "dark"}
          />
        </Reveal>
      </div>
    </section>
  );
}
