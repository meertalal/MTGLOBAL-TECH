import { useState } from "react";
import { ArrowRight, Check, X } from "lucide-react";
import { Link } from "react-router-dom";
import usePricingPlans from "../../pricing/usePricingPlans";
import type { PricingPlan, PricingServiceType } from "../../pricing/data/pricing.data";
import SectionHeader from "../../../components/shared/SectionHeader";
import Reveal from "../../../components/shared/Reveal";
import {
  innerContainerClass,
  innerSectionClass,
} from "../../../components/shared/section.styles";
import "../services-pricing-showcase.css";

function formatPrice(
  plan: PricingPlan,
  currencyFormat: "symbol" | "code",
): { value: string; interval: string } {
  const interval = plan.priceInterval.replace(/\s+/g, "");
  if (plan.priceLabel) {
    return { value: plan.priceLabel, interval };
  }
  const value = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: plan.currency || "USD",
    currencyDisplay: currencyFormat,
    maximumFractionDigits: Number.isInteger(plan.price) ? 0 : 2,
  }).format(plan.price);
  return { value, interval };
}

/**
 * Dark SaaS-style pricing showcase on the Services page — live plan
 * content (names, prices, features, links) in the notched-card layout.
 */
export default function ServicesPricing() {
  const [service, setService] = useState<PricingServiceType>("website");
  const { plans, settings } = usePricingPlans();

  const visible = {
    website: settings.websiteVisible,
    hourly: settings.hourlyVisible,
  };
  const activeService: PricingServiceType = visible[service]
    ? service
    : visible.website
      ? "website"
      : "hourly";

  if (!visible.website && !visible.hourly) return null;

  const selectedPlans = plans.filter((plan) => plan.serviceType === activeService);
  const counts = {
    website: plans.filter((plan) => plan.serviceType === "website").length,
    hourly: plans.filter((plan) => plan.serviceType === "hourly").length,
  };

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className={`${innerSectionClass} pricing-showcase relative isolate overflow-hidden`}
    >
      <div className="sc-ambient" aria-hidden="true" />
      <div className={`relative z-10 ${innerContainerClass}`}>
        <Reveal>
          <SectionHeader
            titleId="pricing-title"
            eyebrow="PRICING"
            title={activeService === "website" ? settings.websiteHeading : settings.hourlyHeading}
            description={activeService === "website" ? settings.websiteDescription : settings.hourlyDescription}
            className="mb-8 lg:mb-10"
          />
        </Reveal>

        <Reveal delay={100}>
        <div className="sc-toggles">
          {visible.website && visible.hourly && (
            <div className="sc-toggle" role="group" aria-label="Choose a pricing service">
              {(
                [
                  { value: "website", label: "Website" },
                  { value: "hourly", label: "Hourly" },
                ] as const
              ).map((option) => (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={activeService === option.value}
                  onClick={() => setService(option.value)}
                >
                  {option.label}
                  <span className="sc-toggle-count">{counts[option.value]}</span>
                </button>
              ))}
            </div>
          )}
        </div>
        </Reveal>

        <div className="sc-grid mt-10 lg:mt-12">
          {selectedPlans.map((plan, index) => {
            const { value: priceText, interval } = formatPrice(plan, settings.currencyFormat);
            const hasStrike =
              !plan.priceLabel &&
              plan.originalPrice != null &&
              plan.originalPrice > plan.price;
            const badge =
              plan.badge ??
              plan.name
                .replace(/\b(plan|package)\b/gi, "")
                .trim()
                .split(/\s+/)[0] ??
              "Plan";
            const isLast = index === selectedPlans.length - 1;
            const callout = plan.featured ? "Most Popular Plan!" : isLast ? "Best Value" : null;
            const calloutPos = plan.featured ? "1" : isLast ? "2" : null;
            const savePercent =
              hasStrike && plan.originalPrice != null
                ? Math.round((1 - plan.price / plan.originalPrice) * 100)
                : null;
            const stats = [
              plan.alternatePrice,
              plan.minBillableHours ? `Min ${plan.minBillableHours}h` : "",
              plan.estimatedHours ? `Est ${plan.estimatedHours}h` : "",
            ].filter(Boolean);

            return (
              <Reveal key={plan.id} delay={160 + index * 90} className="h-full">
              <article
                className={["sc-card h-full", plan.featured ? "sc-card--featured" : ""].filter(Boolean).join(" ")}
              >
                <span className="sc-index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className={plan.featured ? "sc-tab sc-tab--featured" : "sc-tab"}>
                  <span>{badge}</span>
                </div>

                {callout && (
                  <span className={"sc-callout sc-callout--" + calloutPos} aria-hidden="true">
                    {callout}
                  </span>
                )}

                <h3 className="sc-name">{plan.name}</h3>

                <div className="sc-price-row">
                  <span className="sc-price">{priceText}</span>
                  {hasStrike && (
                    <s className="sc-old">
                      {new Intl.NumberFormat("en-US", {
                        style: "currency",
                        currency: plan.currency || "USD",
                        currencyDisplay: settings.currencyFormat,
                        maximumFractionDigits: Number.isInteger(plan.originalPrice) ? 0 : 2,
                      }).format(plan.originalPrice!)}
                    </s>
                  )}
                  <span className="sc-billing">
                    {interval} <span className="sc-billing-cur">({plan.currency || "USD"})</span>
                  </span>
                  {savePercent != null && savePercent > 0 && (
                    <span className="sc-save">Save {savePercent}%</span>
                  )}
                </div>

                <p className="sc-desc">{plan.description}</p>

                {(plan.details || stats.length > 0) && (
                  <div className="sc-info">
                    {plan.details && <p className="sc-info-text">{plan.details}</p>}
                    {stats.length > 0 && (
                      <div className="sc-info-stats">
                        {stats.map((stat) => (
                          <span key={stat} className="sc-stat">{stat}</span>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                <div className="sc-divider" aria-hidden="true" />

                <p className="sc-features-label">{plan.featuresHeading}</p>
                <ul className="sc-features">
                  {plan.features.map((feature) => (
                    <li key={feature.text} className={feature.included ? "" : "sc-feature-off"}>
                      {feature.included ? (
                        <span className="sc-check" aria-hidden="true">
                          <Check size={9} strokeWidth={3.4} />
                        </span>
                      ) : (
                        <X size={13} strokeWidth={2.4} className="sc-cross" aria-hidden="true" />
                      )}
                      <span className="sc-feature-text">
                        <span className="sr-only">{feature.included ? "Included: " : "Not included: "}</span>
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  to={`${plan.ctaHref}${plan.ctaHref.includes("?") ? "&" : "?"}plan=${encodeURIComponent(plan.id)}`}
                  className="sc-btn group"
                >
                  <span>{plan.ctaLabel}</span>
                  <ArrowRight
                    size={16}
                    className="h-[26px] w-[26px] rounded-full bg-[#141414] p-1.5 text-white transition group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </article>
              </Reveal>
            );
          })}
        </div>

        {settings.disclaimer && (
          <p className="mx-auto mt-8 max-w-3xl text-center font-inter text-xs leading-5 text-[#8C8C8C]">
            {settings.disclaimer}
          </p>
        )}
      </div>
    </section>
  );
}
