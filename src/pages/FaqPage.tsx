import { Headset, HelpCircle, MessageSquare, Rocket, Wallet } from "lucide-react";
import { useMemo, useState } from "react";
import JsonLd from "../components/seo/JsonLd";
import FaqHero from "../features/faq/components/FaqHero";
import FaqSection from "../features/faq/components/FaqSection";
import { faqCategories } from "../features/faq/data/faq-page.data";
import type { FaqPageItem } from "../features/faq/data/faq-page.data";
import { siteUrl } from "../data/seo.data";
import { innerContainerClass } from "../components/shared/section.styles";
import { useFaqs } from "../features/faq/useFaqs";
import CtaBanner from "../components/shared/CtaBanner";
import "../features/home/styles/homepage-motion.css";
import "../features/home/styles/home-theme.css";

const categoryIcons = { "Getting Started": Rocket, "Services & Pricing": Wallet, "Process & Communication": MessageSquare, "Support & Aftercare": Headset };

export default function FaqPage() {
  const remoteFaqs = useFaqs();
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const categories = useMemo(() => {
    if (remoteFaqs === null) return faqCategories;
    const groups = new Map<string, FaqPageItem[]>();
    for (const faq of remoteFaqs.filter((item) => item.category.toLowerCase() !== "home")) {
      const list = groups.get(faq.category) ?? [];
      list.push({ id: String(faq.id), question: faq.question, answer: faq.answer, Icon: HelpCircle });
      groups.set(faq.category, list);
    }
    return [...groups.entries()].map(([title, items], index) => ({ id: `category-${index}`, title, description: "Answers to common project questions.", Icon: categoryIcons[title as keyof typeof categoryIcons] ?? HelpCircle, items }));
  }, [remoteFaqs]);
  const visibleCategories = selectedCategoryId
    ? categories.filter((category) => category.id === selectedCategoryId)
    : categories;
  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${siteUrl}/faq#faq`,
    mainEntity: categories.flatMap((category) =>
    category.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
    ),
  };
  return (
    <>
      <JsonLd data={faqStructuredData} />
      <FaqHero />

      <section
        aria-label="FAQ categories"
        className="border-y border-white/[0.08] bg-[#0d0d0d]"
      >
        <div
          className={`${innerContainerClass} flex flex-wrap items-center justify-center gap-2 py-4`}
        >
          <div
            className="flex flex-wrap items-center justify-center gap-2"
            role="group"
            aria-label="Filter frequently asked questions by category"
          >
            <button
              type="button"
              aria-pressed={selectedCategoryId === null}
              onClick={() => setSelectedCategoryId(null)}
              className={`min-h-10 rounded-full px-4 font-oswald text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffc50a] sm:px-5 sm:text-xs ${selectedCategoryId === null ? "bg-[#ffc50a] text-[#141414] shadow-[0_8px_18px_-8px_rgba(255,197,10,0.6)]" : "border border-white/10 bg-[#1c1c1e] text-white/55 hover:border-[#ffc50a]/50 hover:text-[#ffc50a]"}`}
            >
              All Questions
            </button>
            {categories.map((category) => {
              const isSelected = selectedCategoryId === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedCategoryId(category.id)}
                  className={`min-h-10 rounded-full px-4 font-oswald text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffc50a] sm:px-5 sm:text-xs ${isSelected ? "bg-[#ffc50a] text-[#141414] shadow-[0_8px_18px_-8px_rgba(255,197,10,0.6)]" : "border border-white/10 bg-[#1c1c1e] text-white/55 hover:border-[#ffc50a]/50 hover:text-[#ffc50a]"}`}
                >
                  {category.title}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="homepage-motion">
        <FaqSection categories={visibleCategories} />
      </div>

      <CtaBanner sectionHeaderStyle />
    </>
  );
}
