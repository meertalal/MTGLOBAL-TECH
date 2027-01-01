import JsonLd from "../components/seo/JsonLd";
import FaqHero from "../features/faq/components/FaqHero";
import FaqAccordionSection from "../features/faq/components/FaqAccordionSection";
import { useFaqPageData } from "../features/faq/useFaqPageData";
import { siteUrl } from "../data/seo.data";
import CtaBanner from "../components/shared/CtaBanner";
import "../features/home/styles/homepage-motion.css";
import "../features/home/styles/home-theme.css";

export default function FaqPage() {
  const { categories } = useFaqPageData();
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

      <FaqAccordionSection />

      <CtaBanner sectionHeaderStyle />
    </>
  );
}
