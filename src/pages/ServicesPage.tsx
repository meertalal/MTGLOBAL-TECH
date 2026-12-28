import ServicesHero from "../features/services/components/ServicesHero";
import ServicesGrid from "../features/services/components/ServicesGrid";
import ServicesPricing from "../features/services/components/ServicesPricing";
import ServicesIncluded from "../features/services/components/ServicesIncluded";
import ServicesFeedback from "../features/services/components/ServicesFeedback";
import ProcessChangeControl from "../features/process/components/ProcessChangeControl";
import CtaBanner from "../components/shared/CtaBanner";
import "../features/process/process-page.css";

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesGrid />
      <ServicesPricing />
      <ServicesIncluded />
      <ServicesFeedback />
      <ProcessChangeControl sectionHeaderStyle />
      <CtaBanner sectionHeaderStyle />
    </>
  );
}
