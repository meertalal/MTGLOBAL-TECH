import { BarChart3, Bot, BriefcaseBusiness, Check, ChevronDown, Cloud, Code2, Database, Minus, Palette, Smartphone, X, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import type { PricingPlan } from "../data/pricing.data";

type PricingCardProps = {
  plan: PricingPlan;
  currencyFormat?: "symbol" | "code";
  variant?: "default" | "folder" | "panel" | "minimal" | "columns" | "bold";
};

const planIcons = {
  zap: Zap,
  code2: Code2,
  smartphone: Smartphone,
  bot: Bot,
  database: Database,
  palette: Palette,
  cloud: Cloud,
  chart: BarChart3,
  briefcase: BriefcaseBusiness,
};

function GrowthColorfulIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="growth-icon-grad"
          x1="2"
          y1="2"
          x2="22"
          y2="22"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#8BB8F0" />
          <stop offset="50%" stopColor="#2878D8" />
          <stop offset="100%" stopColor="#092F58" />
        </linearGradient>
      </defs>
      <path
        d="M12 2.5L14.6 8.4L20.8 9.2L16.2 13.5L17.4 19.8L12 16.7L6.6 19.8L7.8 13.5L3.2 9.2L9.4 8.4L12 2.5Z"
        fill="url(#growth-icon-grad)"
      />
    </svg>
  );
}

/**
 * Single pricing package card supporting Starter and elevated Growth variants.
 */
export default function PricingCard({ plan, currencyFormat = "symbol", variant = "default" }: PricingCardProps) {
  const ctaTarget = `${plan.ctaHref}${plan.ctaHref.includes("?") ? "&" : "?"}plan=${encodeURIComponent(plan.id)}`;
  const formattedPrice = plan.priceLabel ?? new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: plan.currency || "USD",
    currencyDisplay: currencyFormat,
    maximumFractionDigits: Number.isInteger(plan.price) ? 0 : 2,
  }).format(plan.price);
  const PlanIcon = Object.hasOwn(planIcons, plan.icon) ? (planIcons[plan.icon as keyof typeof planIcons] ?? Zap) : Zap;

  if (variant === "folder") {
    const billingMeta = [
      plan.alternatePrice,
      plan.minBillableHours ? `Minimum ${plan.minBillableHours} hours` : "",
      plan.estimatedHours ? `Estimated ${plan.estimatedHours} hours` : "",
    ].filter(Boolean).join(" · ");

    return (
      <article className={["pf-card", plan.featured ? "pf-card--featured" : ""].filter(Boolean).join(" ")}>
        <div className="pf-notch">
          <span className="pf-badge">
            <i className="pf-dot" aria-hidden="true" />
            {plan.badge ?? plan.name.split(" ")[0]}
          </span>
        </div>
        <div className="pf-body">
          <h3 className="pf-name">{plan.name}</h3>
          <div className="pf-price-row">
            <span className="pf-price">{formattedPrice}</span>
            {plan.originalPrice !== undefined && plan.originalPrice > plan.price && (
              <s className="pf-price-old">
                {new Intl.NumberFormat("en-US", {
                  style: "currency",
                  currency: plan.currency || "USD",
                  currencyDisplay: currencyFormat,
                  maximumFractionDigits: Number.isInteger(plan.originalPrice) ? 0 : 2,
                }).format(plan.originalPrice)}
              </s>
            )}
            <span className="pf-price-side">
              <span className="pf-interval">{plan.priceInterval}</span>
              {billingMeta && <span className="pf-meta">{billingMeta}</span>}
            </span>
          </div>
          <p className="pf-desc">{plan.description}</p>
          {plan.featured && <div className="pf-divider" role="separator" />}
          <p className="pf-features-heading">{plan.featuresHeading}</p>
          <ul className="pf-features">
            {plan.features.map((feature) => (
              <li key={feature.text} className={feature.included ? "" : "pf-feature-off"}>
                {feature.included ? (
                  <span className="pf-check" aria-hidden="true">
                    <Check size={8} strokeWidth={3.4} />
                  </span>
                ) : (
                  <span className="pf-cross" aria-hidden="true">
                    <X size={9} strokeWidth={2.4} />
                  </span>
                )}
                <span className="pf-feature-text">
                  <span className="sr-only">{feature.included ? "Included: " : "Not included: "}</span>
                  {feature.text}
                </span>
              </li>
            ))}
          </ul>
          <div className="pf-cta-wrap">
            <Link to={ctaTarget} className="pf-cta">
              {plan.ctaLabel}
            </Link>
          </div>
        </div>
      </article>
    );
  }

  if (variant === "columns") {
    const currency = plan.currency || "USD";
    const currencySymbol =
      new Intl.NumberFormat("en-US", { style: "currency", currency })
        .formatToParts(0)
        .find((part) => part.type === "currency")?.value ?? "$";
    const priceNumber = plan.priceLabel ?? new Intl.NumberFormat("en-US", {
      maximumFractionDigits: Number.isInteger(plan.price) ? 0 : 2,
    }).format(plan.price);
    const hasStatData = Boolean(plan.alternatePrice || plan.minBillableHours || plan.estimatedHours);

    return (
      <article className={["cl-col", plan.featured ? "cl-col--featured" : ""].filter(Boolean).join(" ")}>
        <span className="cl-badge">{plan.name}</span>
        <div className="cl-price-row">
          {!plan.priceLabel && <span className="cl-cur">{currencySymbol}</span>}
          <span className="cl-price">{priceNumber}</span>
          {plan.priceInterval && <span className="cl-interval">{plan.priceInterval}</span>}
        </div>
        <p className="cl-desc">{plan.description}</p>
        <Link to={ctaTarget} className="cl-btn">
          {plan.ctaLabel}
        </Link>
        {plan.featured && hasStatData && (
          <div className="cl-statbox">
            {plan.alternatePrice && (
              <div className="cl-statrow">
                <span className="cl-statrow-label">Billing</span>
                <span className="cl-statrow-value">
                  {plan.alternatePrice}
                  <ChevronDown size={12} strokeWidth={2} aria-hidden="true" />
                </span>
              </div>
            )}
            {(plan.minBillableHours || plan.estimatedHours) && (
              <div className="cl-stats">
                {plan.minBillableHours ? (
                  <div className="cl-stat">
                    <span className="cl-stat-label">Min. hours</span>
                    <strong className="cl-stat-value">{plan.minBillableHours}h</strong>
                  </div>
                ) : null}
                {plan.estimatedHours ? (
                  <div className="cl-stat">
                    <span className="cl-stat-label">Est. hours</span>
                    <strong className="cl-stat-value">{plan.estimatedHours}h</strong>
                  </div>
                ) : null}
              </div>
            )}
          </div>
        )}
        <ul className="cl-features">
          {plan.features.map((feature) => (
            <li key={feature.text} className={feature.included ? "" : "cl-feature-off"}>
              {feature.included ? (
                <Minus size={13} strokeWidth={2.4} aria-hidden="true" />
              ) : (
                <X size={12} strokeWidth={2.2} aria-hidden="true" />
              )}
              <span className="cl-feature-text">
                <span className="sr-only">{feature.included ? "Included: " : "Not included: "}</span>
                {feature.text}
              </span>
            </li>
          ))}
        </ul>
      </article>
    );
  }

  if (variant === "bold") {
    const currency = plan.currency || "USD";
    const currencySymbol =
      new Intl.NumberFormat("en-US", { style: "currency", currency })
        .formatToParts(0)
        .find((part) => part.type === "currency")?.value ?? "$";
    const priceNumber = plan.priceLabel ?? new Intl.NumberFormat("en-US", {
      maximumFractionDigits: Number.isInteger(plan.price) ? 0 : 2,
    }).format(plan.price);
    const hasOldPrice =
      !plan.priceLabel &&
      plan.originalPrice != null &&
      plan.originalPrice > plan.price;

    return (
      <article className={["bd-card", plan.featured ? "bd-card--featured" : ""].filter(Boolean).join(" ")}>
        <span className="bd-name">{plan.name}</span>
        <div className="bd-price-row">
          {!plan.priceLabel && <span className="bd-cur">{currencySymbol}</span>}
          <span className="bd-price">{priceNumber}</span>
          {hasOldPrice && (
            <s className="bd-old">
              {new Intl.NumberFormat("en-US", {
                style: "currency",
                currency,
                maximumFractionDigits: Number.isInteger(plan.originalPrice) ? 0 : 2,
              }).format(plan.originalPrice!)}
            </s>
          )}
          {plan.priceInterval && <span className="bd-interval">{plan.priceInterval}</span>}
        </div>
        <p className="bd-desc">{plan.description}</p>
        <p className="bd-features-label">Features:</p>
        <ul className="bd-features">
          {plan.features.map((feature) => (
            <li key={feature.text} className={feature.included ? "" : "bd-feature-off"}>
              <span className="bd-check" aria-hidden="true">
                {feature.included ? (
                  <Check size={7} strokeWidth={3.2} />
                ) : (
                  <X size={7} strokeWidth={3} />
                )}
              </span>
              <span className="bd-feature-text">
                <span className="sr-only">{feature.included ? "Included: " : "Not included: "}</span>
                {feature.text}
              </span>
            </li>
          ))}
        </ul>
        <Link to={ctaTarget} className="bd-btn">
          {plan.ctaLabel}
        </Link>
      </article>
    );
  }

  if (variant === "minimal") {
    const currency = plan.currency || "USD";
    const currencySymbol =
      new Intl.NumberFormat("en-US", { style: "currency", currency })
        .formatToParts(0)
        .find((part) => part.type === "currency")?.value ?? "$";
    const priceNumber = plan.priceLabel ?? new Intl.NumberFormat("en-US", {
      maximumFractionDigits: Number.isInteger(plan.price) ? 0 : 2,
    }).format(plan.price);
    const originalNumber =
      plan.originalPrice !== undefined && plan.originalPrice > plan.price
        ? `${currencySymbol}${new Intl.NumberFormat("en-US", {
            maximumFractionDigits: Number.isInteger(plan.originalPrice) ? 0 : 2,
          }).format(plan.originalPrice)}`
        : null;

    return (
      <article className={["mn-card", plan.featured ? "mn-card--featured" : ""].filter(Boolean).join(" ")}>
        <div className="mn-head">
          <h3 className="mn-name">{plan.name}</h3>
          {plan.badge && <span className="mn-badge">{plan.badge}</span>}
        </div>
        <div className="mn-price-row">
          <span className="mn-price">
            {!plan.priceLabel && <span className="mn-cur">{currencySymbol}</span>}
            {priceNumber}
          </span>
          {originalNumber && <s className="mn-price-old">{originalNumber}</s>}
          <span className="mn-price-meta">
            <span>{currency}</span>
            <span>{plan.priceInterval}</span>
          </span>
        </div>
        <p className="mn-desc">{plan.description}</p>
        <div className="mn-divider" role="separator" />
        <ul className="mn-features">
          {plan.features.map((feature) => (
            <li key={feature.text} className={feature.included ? "" : "mn-feature-off"}>
              {feature.included ? (
                <Check size={14} strokeWidth={2.4} aria-hidden="true" />
              ) : (
                <X size={13} strokeWidth={2} aria-hidden="true" />
              )}
              <span className="mn-feature-text">
                <span className="sr-only">{feature.included ? "Included: " : "Not included: "}</span>
                {feature.text}
              </span>
            </li>
          ))}
        </ul>
        <Link to={ctaTarget} className="mn-btn">
          {plan.ctaLabel}
        </Link>
      </article>
    );
  }

  if (variant === "panel") {
    const currency = plan.currency || "USD";
    const currencySymbol =
      new Intl.NumberFormat("en-US", { style: "currency", currency })
        .formatToParts(0)
        .find((part) => part.type === "currency")?.value ?? "$";
    const priceNumber = plan.priceLabel ?? new Intl.NumberFormat("en-US", {
      maximumFractionDigits: Number.isInteger(plan.price) ? 0 : 2,
    }).format(plan.price);
    const originalNumber =
      plan.originalPrice !== undefined && plan.originalPrice > plan.price
        ? new Intl.NumberFormat("en-US", {
            maximumFractionDigits: Number.isInteger(plan.originalPrice) ? 0 : 2,
          }).format(plan.originalPrice)
        : null;

    return (
      <article className={["pn-card", plan.featured ? "pn-card--featured" : ""].filter(Boolean).join(" ")}>
        <div className="pn-head">
          {plan.featured && (
            <svg className="pn-wave" viewBox="0 0 400 44" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 24 C50 10 110 40 180 30 C250 20 320 42 400 26 L400 44 L0 44 Z" fill="#33270a" />
              <path d="M0 31 C60 16 130 44 200 34 C270 24 340 42 400 32 L400 44 L0 44 Z" fill="#7a611c" opacity="0.9" />
              <path d="M0 37 C70 24 150 44 230 36 C300 29 360 40 400 34 L400 44 L0 44 Z" fill="#b3871e" opacity="0.85" />
              <path d="M0 41 C90 33 170 44 250 39 C320 35 370 41 400 38 L400 44 L0 44 Z" fill="#FFC400" opacity="0.55" />
              <path d="M0 44 C110 38 190 44 280 41 C340 39 380 42 400 41 L400 44 L0 44 Z" fill="#FFE9A8" opacity="0.4" />
            </svg>
          )}
          <h3 className="pn-name">{plan.name}</h3>
        </div>
        <div className="pn-body">
          <p className="pn-desc">{plan.description}</p>
          <div className="pn-pricebox">
            <div className="pn-price-row">
              {!plan.priceLabel && <span className="pn-cur">{currencySymbol}</span>}
              <span className="pn-price">{priceNumber}</span>
              {originalNumber && <s className="pn-price-old">{currencySymbol}{originalNumber}</s>}
              <span className="pn-price-meta">
                <span>{currency}</span>
                <span>{plan.priceInterval}</span>
              </span>
            </div>
            <Link to={ctaTarget} className="pn-btn">
              {plan.ctaLabel}
            </Link>
          </div>
          <ul className="pn-features">
            {plan.features.map((feature) => (
              <li key={feature.text} className={feature.included ? "" : "pn-feature-off"}>
                {feature.included ? (
                  <Check size={14} strokeWidth={2.2} aria-hidden="true" />
                ) : (
                  <X size={13} strokeWidth={2} aria-hidden="true" />
                )}
                <span className="pn-feature-text">
                  <span className="sr-only">{feature.included ? "Included: " : "Not included: "}</span>
                  {feature.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </article>
    );
  }

  return (
    <article
      className={[
        "pricing-card relative flex h-full flex-col rounded-[20px] p-6 transition-[transform,box-shadow] duration-300 ease-out sm:rounded-[22px] sm:p-8",
        plan.featured
          ? "pricing-card-featured bg-white ring-1 ring-[#D9E7FB]"
          : "bg-[#F7FAFF] ring-1 ring-[#E2ECF9]",
      ].join(" ")}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className={[
            "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
            plan.featured
              ? "bg-[#EEF5FF] shadow-[0_2px_10px_rgba(9,47,88,0.08)] ring-1 ring-[#D9E7FB]"
              : "bg-white text-[#1670F5] ring-1 ring-[#D9E7FB]",
          ].join(" ")}
        >
          {plan.featured && plan.icon === "zap" ? (
            <GrowthColorfulIcon />
          ) : (
            <PlanIcon size={18} strokeWidth={2} aria-hidden="true" />
          )}
        </span>

        {plan.badge && (
          <span className="pricing-badge inline-flex items-center rounded-full bg-[#EAF2FF] px-3 py-1 font-inter text-[11px] font-semibold tracking-[0.01em] text-[#092F58] ring-1 ring-[#D9E7FB]">
            {plan.badge}
          </span>
        )}
      </div>

      <h3 className="pricing-plan-name mt-5 font-poppins text-[1.25rem] font-semibold leading-snug tracking-[-0.02em] text-[#10234B] sm:text-[1.35rem]">
        {plan.name}
      </h3>
      <p className="pricing-plan-desc mt-1 font-inter text-[13.5px] leading-relaxed text-[#526987] sm:text-sm md:min-h-[2.75rem]">
        {plan.description}
      </p>

      <div className="mt-6 flex items-baseline gap-1.5">
        <span className="pricing-price font-poppins text-[2.35rem] font-semibold leading-none tracking-[-0.03em] text-[#092F58] tabular-nums sm:text-[2.7rem]">
          {formattedPrice}
        </span>
        {plan.originalPrice !== undefined && plan.originalPrice > plan.price && (
          <s className="font-inter text-sm text-[#91A0B5]">
            {new Intl.NumberFormat("en-US", {
              style: "currency",
              currency: plan.currency || "USD",
              currencyDisplay: currencyFormat,
              maximumFractionDigits: Number.isInteger(plan.originalPrice) ? 0 : 2,
            }).format(plan.originalPrice)}
          </s>
        )}
        <span className="pricing-price-interval font-inter text-xs font-normal text-[#64748B] sm:text-[13px]">
          {plan.priceInterval}
        </span>
      </div>
      {(plan.alternatePrice || plan.minBillableHours || plan.estimatedHours) && (
        <p className="pricing-plan-meta mt-2 font-inter text-sm font-medium text-[#526987]">
          {[
            plan.alternatePrice,
            plan.minBillableHours ? `Minimum ${plan.minBillableHours} hours` : "",
            plan.estimatedHours ? `Estimated ${plan.estimatedHours} hours` : "",
          ].filter(Boolean).join(" · ")}
        </p>
      )}

      <div className="my-5 h-px w-full bg-[#D9E7FB]" role="separator" />

      <p className="pricing-features-heading font-inter text-xs font-semibold tracking-[0.01em] text-[#10234B] sm:text-[13px]">
        {plan.featuresHeading}
      </p>

      <ul className="pricing-features mb-6 mt-3 space-y-2.5">
        {plan.features.map((feature) => (
          <li key={feature.text} className="flex items-start gap-2.5">
            <span
              className={[
                "mt-0.5 inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full",
                feature.included ? "bg-[#EAF2FF] text-[#1670F5]" : "bg-[#F1F5F9] text-[#94A3B8]",
              ].join(" ")}
            >
              {feature.included ? (
                <Check size={11} strokeWidth={2.6} aria-hidden="true" />
              ) : (
                <X size={11} strokeWidth={2.6} aria-hidden="true" />
              )}
            </span>
            <span
              className={[
                "font-inter text-[13.5px] leading-snug sm:text-sm",
                feature.included ? "text-[#526987]" : "text-[#94A3B8]",
              ].join(" ")}
            >
              <span className="sr-only">{feature.included ? "Included: " : "Not included: "}</span>
              {feature.text}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-auto">
        <Link
          to={ctaTarget}
          className="pricing-card-cta inline-flex min-h-[46px] w-full items-center justify-center rounded-full bg-[#092F58] px-6 py-3 font-inter text-[13.5px] font-semibold text-white no-underline transition-colors duration-200 hover:bg-[#1670F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5882E8]"
        >
          {plan.ctaLabel}
        </Link>
      </div>
    </article>
  );
}
