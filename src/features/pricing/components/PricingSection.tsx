import { useState } from "react";
import {
  type PricingPlan,
  type PricingServiceType,
} from "../data/pricing.data";
import usePricingPlans from "../usePricingPlans";
import Reveal from "../../../components/shared/Reveal";
import PricingServiceToggle from "./BillingToggle";
import PricingCard from "./PricingCard";
import SectionHeader from "../../../components/shared/SectionHeader";
import "./pricing-section.css";

type PricingSectionProps = {
  cardVariant?: "default" | "folder" | "panel" | "minimal" | "columns" | "bold";
};

/**
 * Pricing plans displayed directly on the textured outer section.
 */
export default function PricingSection({ cardVariant = "default" }: PricingSectionProps = {}) {
  const [selectedService, setSelectedService] =
    useState<PricingServiceType>("website");
  const { plans: pricingPlans, settings } = usePricingPlans();
  const visible = {
    website: settings.websiteVisible,
    hourly: settings.hourlyVisible,
  };
  const activeService: PricingServiceType = visible[selectedService]
    ? selectedService
    : visible.website
      ? "website"
      : "hourly";
  const counts = {
    website: pricingPlans.filter((plan) => plan.serviceType === "website").length,
    hourly: pricingPlans.filter((plan) => plan.serviceType === "hourly").length,
  };
  if (!visible.website && !visible.hourly) return null;

  const selectedPlans =
    activeService === "website"
      ? pricingPlans.filter((plan) => plan.serviceType === "website")
      : pricingPlans.filter((plan) => plan.serviceType === "hourly");

  const isColumns = cardVariant === "columns";
  const columnPlans: PricingPlan[] = isColumns
    ? [
        ...selectedPlans.map((plan, index) => ({ ...plan, featured: index === 2 })),
        ...(selectedPlans.length < 4
          ? [
              {
                id: "custom-tailored",
                serviceType: activeService,
                name: "Custom",
                description: "Let's talk about your project.",
                price: 0,
                currency: "USD",
                priceLabel: "Custom",
                priceInterval: "",
                featuresHeading: "",
                features: [],
                icon: "zap",
                ctaLabel: "Contact Us",
                ctaHref: "/contact",
                featured: false,
              } satisfies PricingPlan,
            ]
          : []),
      ]
    : selectedPlans;

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="pricing-outer-surface scroll-mt-24 relative overflow-x-clip px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16 xl:px-12 xl:py-20"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1280px]">
        <Reveal>
          <SectionHeader
            titleId="pricing-title"
            eyebrow="WEBSITE SERVICES | PRICING"
            title={activeService === "website" ? settings.websiteHeading : settings.hourlyHeading}
            description={activeService === "website" ? settings.websiteDescription : settings.hourlyDescription}
            className="mb-8 lg:mb-10"
          />
        </Reveal>

        <PricingServiceToggle
          selectedService={activeService}
          onChange={setSelectedService}
          visible={visible}
          counts={counts}
        />

        {isColumns ? (
          <div className="pl-rail mt-8 lg:mt-10">
            <div className="pl-cols">
              {columnPlans.map((plan, index) => (
                <Reveal
                  key={plan.id}
                  delay={index * 80}
                  className={["pl-cell h-full", plan.featured ? "pl-cell--featured" : ""].filter(Boolean).join(" ")}
                >
                  <PricingCard plan={plan} currencyFormat={settings.currencyFormat} variant="columns" />
                </Reveal>
              ))}
            </div>
          </div>
        ) : (
        <div
          className={[
            "pricing-grid mx-auto mt-7 grid max-w-[1080px] grid-cols-1 items-stretch gap-4",
            "md:mt-8 lg:grid-cols-3 lg:gap-5",
          ].join(" ")}
        >
          {selectedPlans.map((plan, index) => (
            <Reveal
              key={plan.id}
              delay={index * 100}
              className={["h-full", cardVariant === "folder" && plan.featured ? "pf-featured-wrap" : "", cardVariant === "panel" && plan.featured ? "pn-featured-wrap" : "", cardVariant === "minimal" && plan.featured ? "mn-featured-wrap" : "", cardVariant === "bold" && plan.featured ? "bd-featured-wrap" : ""].filter(Boolean).join(" ")}
            >
              <PricingCard plan={plan} currencyFormat={settings.currencyFormat} variant={cardVariant} />
            </Reveal>
          ))}
        </div>
        )}

        {settings.disclaimer && (
          <p className="mx-auto mt-5 max-w-3xl text-center font-inter text-xs leading-5 text-[#64748B]">
            {settings.disclaimer}
          </p>
        )}
      </div>
    </section>
  );
}
