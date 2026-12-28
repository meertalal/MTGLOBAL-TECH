import PricingSection from "../../pricing/components/PricingSection";
import "../services-pricing.css";

/**
 * Pricing on the Services page — same plans as the Pricing page but with
 * the dark cinematic theme applied via .services-pricing-theme overrides.
 */
export default function ServicesPricing() {
  return (
    <div className="services-pricing-theme">
      <PricingSection />
    </div>
  );
}
