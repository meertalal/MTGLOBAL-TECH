import { useMemo } from "react";
import { Headset, HelpCircle, MessageSquare, Rocket, Wallet } from "lucide-react";
import { faqCategories, type FaqPageItem } from "./data/faq-page.data";
import { useFaqs } from "./useFaqs";

const categoryIcons = { "Getting Started": Rocket, "Services & Pricing": Wallet, "Process & Communication": MessageSquare, "Support & Aftercare": Headset };

export function useFaqPageData() {
  const remoteFaqs = useFaqs();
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
  const faqItems = useMemo(
    () =>
      categories.flatMap((category) =>
        category.items.map((item, index) => ({
          id: `${category.id}-${index}-${item.id}`,
          question: item.question,
          answer: item.answer,
        })),
      ),
    [categories],
  );
  return { categories, faqItems };
}
