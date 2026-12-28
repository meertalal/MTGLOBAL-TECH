import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import LinkButton from "../../../components/ui/LinkButton";
import Reveal from "../../../components/shared/Reveal";
import SectionHeader from "../../../components/shared/SectionHeader";
import {
  innerContainerClass,
  innerSectionClass,
} from "../../../components/shared/section.styles";
import {
  servicesCareCopy,
  servicesCarePlans,
} from "../data/services-page.data";

const headCell =
  "px-4 py-3.5 font-hand text-[14px] font-medium normal-case tracking-normal text-white/40 sm:px-6 sm:py-4";
const bodyCell = "px-4 py-5 align-top sm:px-6 sm:py-6";
const stickyCell = "sticky left-0 z-10 bg-[#151517]";
const dividerCell = "border-l border-white/[0.07]";

function PlanIcon({
  Icon,
  featured,
}: {
  Icon: LucideIcon;
  featured: boolean;
}) {
  return (
    <span
      className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ring-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-transform duration-300 group-hover/row:scale-105 ${
        featured
          ? "bg-gradient-to-br from-[#ffc50a]/25 to-[#ffc50a]/10 text-[#ffc50a] ring-[#ffc50a]/35"
          : "bg-white/[0.05] text-white/70 ring-white/10"
      }`}
    >
      <Icon size={18} strokeWidth={1.9} aria-hidden="true" />
    </span>
  );
}

function PlanName({ name, featured }: { name: string; featured: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="font-hand text-[19px] font-semibold leading-none text-white">
        {name}
      </span>
      {featured && (
        <span className="rounded-full bg-gradient-to-r from-[#ffd34d] to-[#ffc50a] px-2 py-0.5 font-hand text-[11px] font-semibold text-[#141414]">
          Most chosen
        </span>
      )}
    </div>
  );
}

function FeatureList({ features }: { features: readonly string[] }) {
  return (
    <ul className="space-y-2">
      {features.map((feature) => {
        const inherited = feature.startsWith("Everything in");
        return (
          <li key={feature} className="flex items-start gap-2.5">
            <span
              className={`mt-0.5 inline-flex h-[16px] w-[16px] shrink-0 items-center justify-center rounded-full ring-1 ${
                inherited
                  ? "bg-[#ffc50a]/25 text-[#ffd34d] ring-[#ffc50a]/50"
                  : "bg-[#ffc50a]/15 text-[#ffc50a] ring-[#ffc50a]/30"
              }`}
            >
              <Check size={10} strokeWidth={3} aria-hidden="true" />
            </span>
            <span
              className={`font-hand text-[15px] leading-[1.4] ${
                inherited ? "text-[#ffd34d]/90" : "text-white/65"
              }`}
            >
              {feature}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

function QuotaMeta({ quota }: { quota: string }) {
  return (
    <div>
      <p className="font-hand text-xl leading-none text-white">{quota}</p>
      <p className="mt-1.5 inline-flex items-center gap-1.5 font-hand text-[13px] leading-none text-white/45">
        <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#ffc50a]" />
        Month-to-month
      </p>
    </div>
  );
}

function PlanCta({
  plan,
}: {
  plan: (typeof servicesCarePlans)[number];
}) {
  return (
    <LinkButton
      to={plan.cta.href}
      variant={plan.featured ? "primary" : "ghost"}
      showArrow
      className="care-cta w-full whitespace-nowrap lg:w-auto"
    >
      {plan.cta.label}
    </LinkButton>
  );
}

function CareFooter() {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
      <p className="flex items-start gap-3 font-hand text-[15px] leading-[1.5] text-white/60">
        <span
          aria-hidden="true"
          className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#ffc50a]"
        />
        <span>
          Need a custom arrangement or a different stack? Plans flex around
          your project — tell me what you need.
        </span>
      </p>
      <Link
        to="/contact"
        className="group inline-flex shrink-0 items-center gap-2 font-hand text-[17px] font-semibold text-[#ffc50a] no-underline transition-colors hover:text-[#ffd34d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffc50a]"
      >
        Let&apos;s talk
        <ArrowRight
          size={14}
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </Link>
    </div>
  );
}

const featuredRowBg =
  "bg-[linear-gradient(90deg,rgba(255,197,10,0.08)_0%,rgba(255,197,10,0.02)_50%,transparent_80%)]";

export default function ServicesCare() {
  return (
    <section
      id="care"
      aria-labelledby="care-title"
      className={`${innerSectionClass} scroll-mt-20 bg-[#141414] sm:scroll-mt-24`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_12%_-5%,rgba(255,197,10,0.06),transparent_65%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_45%_40%_at_92%_105%,rgba(255,197,10,0.045),transparent_60%)]"
      />

      <div className={`relative z-10 ${innerContainerClass}`}>
        <Reveal>
          <SectionHeader
            titleId="care-title"
            eyebrow={servicesCareCopy.eyebrow}
            title={servicesCareCopy.title}
            description={servicesCareCopy.description}
            className="mb-10 border-b border-white/[0.07] pb-9 lg:mb-12"
          />
        </Reveal>

        <Reveal delay={100}>
          <div className="relative overflow-hidden rounded-[20px] border border-white/10 bg-[#151517]/90 shadow-[0_40px_90px_-40px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-sm">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] bg-gradient-to-r from-transparent via-[#ffc50a]/70 to-transparent"
            />

            {/* Desktop comparison table */}
            <div className="hidden overflow-x-auto lg:block">
              <table className="w-full min-w-[840px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.03]">
                    <th
                      scope="col"
                      className={`${headCell} sticky left-0 z-10 min-w-[190px] bg-[#17171a]`}
                    >
                      Plan
                    </th>
                    <th scope="col" className={`${headCell} w-[44%]`}>
                      What&apos;s included
                    </th>
                    <th
                      scope="col"
                      className={`${headCell} ${dividerCell} w-[15%]`}
                    >
                      Monthly quota
                    </th>
                    <th
                      scope="col"
                      className={`${headCell} ${dividerCell} w-[15%] text-right`}
                    >
                      Get started
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {servicesCarePlans.map((plan) => (
                    <tr
                      key={plan.id}
                      className={`group/row border-t border-white/10 transition-colors duration-300 hover:bg-white/[0.02] ${
                        plan.featured ? featuredRowBg : ""
                      }`}
                    >
                      {/* Plan */}
                      <td
                        className={`${bodyCell} ${stickyCell} min-w-[190px] ${
                          plan.featured
                            ? "bg-[#151517] bg-[linear-gradient(90deg,rgba(255,197,10,0.1)_0%,rgba(255,197,10,0.03)_55%,transparent_85%)] shadow-[inset_3px_0_0_0_rgba(255,197,10,0.75)]"
                            : ""
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <PlanIcon Icon={plan.Icon} featured={plan.featured} />
                          <div className="min-w-0">
                            <PlanName
                              name={plan.name}
                              featured={plan.featured}
                            />
                            <p className="mt-1 font-hand text-[12px] leading-[1.45] text-white/50">
                              {plan.tagline}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Features */}
                      <td className={bodyCell}>
                        <FeatureList features={plan.features} />
                      </td>

                      {/* Quota */}
                      <td
                        className={`${bodyCell} ${dividerCell} whitespace-nowrap`}
                      >
                        <QuotaMeta quota={plan.quota} />
                      </td>

                      {/* CTA */}
                      <td
                        className={`${bodyCell} ${dividerCell} text-right`}
                      >
                        <PlanCta plan={plan} />
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t border-white/10 bg-[linear-gradient(90deg,rgba(255,197,10,0.05)_0%,rgba(255,197,10,0.015)_45%,transparent_75%)]">
                    <td colSpan={4} className="px-6 py-5">
                      <CareFooter />
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>

            {/* Mobile stacked cards */}
            <div className="lg:hidden">
              {servicesCarePlans.map((plan) => (
                <article
                  key={plan.id}
                  className={`group/row relative border-t border-white/10 px-5 py-6 transition-colors duration-300 first:border-t-0 hover:bg-white/[0.02] ${
                    plan.featured ? featuredRowBg : ""
                  }`}
                >
                  {plan.featured && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-[#ffd34d] via-[#ffc50a] to-[#f0a500]"
                    />
                  )}
                  <div className="flex items-start gap-3">
                    <PlanIcon Icon={plan.Icon} featured={plan.featured} />
                    <div className="min-w-0 flex-1">
                      <PlanName name={plan.name} featured={plan.featured} />
                      <p className="mt-1 font-hand text-[13px] leading-[1.5] text-white/50">
                        {plan.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5">
                    <FeatureList features={plan.features} />
                  </div>

                  <div className="mt-5 flex flex-col gap-4 border-t border-white/[0.07] pt-4">
                    <QuotaMeta quota={plan.quota} />
                    <PlanCta plan={plan} />
                  </div>
                </article>
              ))}

              <div className="border-t border-white/10 bg-[linear-gradient(90deg,rgba(255,197,10,0.05)_0%,rgba(255,197,10,0.015)_45%,transparent_75%)] px-5 py-5">
                <CareFooter />
              </div>
            </div>
          </div>
        </Reveal>

        <p className="mx-auto mt-6 max-w-2xl text-center font-hand text-[15px] leading-[1.6] text-white/45">
          {servicesCareCopy.note}
        </p>
      </div>
    </section>
  );
}
