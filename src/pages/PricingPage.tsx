import CtaBanner from "../components/shared/CtaBanner";
import PricingHero from "../features/pricing/components/PricingHero";
import PricingSection from "../features/pricing/components/PricingSection";
import ServicesIncluded from "../features/services/components/ServicesIncluded";
import ServicesCare from "../features/services/components/ServicesCare";
import ProcessPaymentMilestones from "../features/process/components/ProcessPaymentMilestones";
import "../features/services/services-pricing.css";
import "../features/pricing/pricing-page.css";
import "../features/process/process-page.css";

export default function PricingPage() {
  return (
    <>
      <PricingHero />
      <div className="services-pricing-theme">
        <PricingSection />
      </div>
      <ProcessPaymentMilestones />
      <ServicesIncluded />
      <ServicesCare />

      <CtaBanner sectionHeaderStyle />
    </>
  );
}
