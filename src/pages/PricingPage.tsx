import CtaBanner from "../components/shared/CtaBanner";
import PricingHero from "../features/pricing/components/PricingHero";
import ServicesPricing from "../features/services/components/ServicesPricing";
import ServicesIncluded from "../features/services/components/ServicesIncluded";
import ServicesCare from "../features/services/components/ServicesCare";
import ProcessPaymentMilestones from "../features/process/components/ProcessPaymentMilestones";
import "../features/process/process-page.css";

export default function PricingPage() {
  return (
    <>
      <PricingHero />
      <ServicesPricing />
      <ProcessPaymentMilestones />
      <ServicesIncluded />
      <ServicesCare />

      <CtaBanner sectionHeaderStyle />
    </>
  );
}
