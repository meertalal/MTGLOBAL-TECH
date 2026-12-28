import { Link } from "react-router-dom";
import { ArrowUpRight, Clock, Earth, MapPin, MessageCircle } from "lucide-react";
import { contactActions } from "../data/contact-page.data";
import { mapPins } from "../data/map-pins";
import Reveal from "../../../components/shared/Reveal";
import SectionHeader from "../../../components/shared/SectionHeader";
import { useSiteSettings } from "../../site-settings/useSiteSettings";
import { innerContainerClass } from "../../../components/shared/section.styles";
import { useCountryMarkets } from "../../countries/useCountryMarkets";
import {
  countryMarketRegions,
  getCountryMarketName,
} from "../../countries/marketRegions";

/** Dark-section action chip (matches the Let's Talk hero). Icon tile flips to yellow on hover. */
const actionClass =
  "group flex min-h-12 items-center gap-2.5 rounded-xl border bg-[var(--dark-gray)] px-3.5 py-3 pb-border-on-dark transition duration-300 hover:-translate-y-0.5 hover:border-[var(--yellow)] focus-visible:pb-focus sm:px-4";

export default function OfficesSection() {
  const contact = useSiteSettings();
  const markets = useCountryMarkets().filter((country) => country.show_in_coverage);
  const regionRank: readonly string[] = countryMarketRegions;
  const remoteRegions = [...new Set(markets.map((country) => country.region))]
    .sort((a, b) => {
      const rankA = regionRank.indexOf(a);
      const rankB = regionRank.indexOf(b);
      return (rankA < 0 ? regionRank.length : rankA) - (rankB < 0 ? regionRank.length : rankB);
    })
    .map((region) => {
      const regionMarkets = markets.filter((country) => country.region === region);
      const preferredOrder: Record<string, string[]> = {
        "Western Europe": ["UK", "United Kingdom", "Germany", "Switzerland"],
        "North America": ["USA", "Canada", "Mexico"],
      };
      const preferred = preferredOrder[region] ?? [];
      regionMarkets.sort((a, b) => {
        const rankA = preferred.indexOf(a.name);
        const rankB = preferred.indexOf(b.name);
        return (rankA < 0 ? preferred.length : rankA) - (rankB < 0 ? preferred.length : rankB);
      });
      return {
        id: region.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        title: region,
        countries: regionMarkets.map((country) => country.name).join(", "),
        flags: regionMarkets.map((country) => country.flag_image).filter(Boolean),
      };
    });

  return (
    <section
      id="offices"
      aria-labelledby="offices-title"
      className="relative isolate w-full bg-[var(--dark)] px-4 py-10 min-[480px]:px-5 sm:px-6 sm:py-14 lg:px-8 lg:py-16 xl:px-12 xl:py-20"
    >
      <div className={`relative z-10 ${innerContainerClass}`}>
        <Reveal>
          <SectionHeader
            titleId="offices-title"
            eyebrow="Global Coverage"
            title="Based Anywhere? That Works."
            description="We work remotely, so you don't need to be nearby. Calls, messages and regular updates keep you in the loop."
          />
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-8 overflow-hidden rounded-[1.75rem] pb-border-on-dark bg-[var(--dark-gray)] sm:mt-10 sm:rounded-[2rem]">
            <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
              <div className="flex flex-col justify-center bg-[var(--dark)] p-6 text-[var(--white)] sm:p-8 lg:p-9 xl:p-10">
                <span className="inline-flex w-fit items-center gap-2 rounded-lg border border-white/15 bg-[#1c1c1c] px-3 py-1.5 font-grenze text-[10px] font-bold uppercase tracking-[0.13em] text-[var(--yellow)] sm:text-[11px]">
                  <Earth size={14} aria-hidden="true" />
                  Remote-first studio
                </span>
                <h3 className="mt-5 max-w-md font-oswald text-2xl font-bold uppercase leading-tight sm:text-3xl">
                  No Office Visit Needed
                </h3>
                <p className="mt-3 max-w-md font-inter text-sm leading-relaxed pb-text-muted-on-dark sm:text-base">
                  We'll pick call times that suit you and keep you posted from start to finish.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="rounded-full bg-[var(--dark-gray)] px-3 py-1.5 font-inter text-xs font-medium text-[var(--white)]">Available worldwide</span>
                  <span className="rounded-full bg-[var(--dark-gray)] px-3 py-1.5 font-inter text-xs font-medium text-[var(--white)]">Replies within one business day</span>
                </div>
              </div>

              <div className="relative hidden aspect-[8/5] overflow-hidden bg-[#141414] lg:block lg:aspect-auto lg:min-h-[340px]">
                <img
                  src="/image/contact-page/global-black-map.webp"
                  alt="World map showing global connections"
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-fill"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/60 via-transparent to-[#141414]/20 lg:bg-gradient-to-l lg:from-[#141414]/10 lg:via-transparent lg:to-[#141414]/30" />
                <div className="absolute inset-0 z-20">
                  {markets.map((market) => {
                    const canonical =
                      getCountryMarketName(market.name) ?? market.name;
                    const pin = mapPins.find(
                      (candidate) =>
                        candidate.name.toLowerCase() === canonical.toLowerCase(),
                    );
                    if (!pin) return null;
                    const cardBelow = pin.y < 30;
                    const cardAlign =
                      pin.x < 8
                        ? "left-0 translate-x-0"
                        : pin.x > 92
                          ? "right-0 left-auto translate-x-0"
                          : "left-1/2 -translate-x-1/2";
                    const cardPlace = cardBelow
                      ? "top-full mt-2 translate-y-1 group-hover/pin:translate-y-0 group-focus-within/pin:translate-y-0"
                      : "bottom-full mb-2 -translate-y-1 group-hover/pin:translate-y-0 group-focus-within/pin:translate-y-0";
                    return (
                      <button
                        key={market.id ?? market.name}
                        type="button"
                        aria-label={market.name}
                        className="group/pin absolute z-0 inline-flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center transition-[z-index] hover:z-30 focus:z-30"
                        style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                      >
                        <MapPin
                          size={18}
                          strokeWidth={2}
                          fill="currentColor"
                          className="text-[#FFC50A] drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)] transition duration-200 group-hover/pin:scale-110 group-focus-within/pin:scale-110"
                          aria-hidden="true"
                        />
                        <span
                          className={`pointer-events-none absolute z-30 flex flex-col items-center gap-1.5 rounded-xl border border-white/15 bg-[#222222] px-3 py-2 opacity-0 shadow-[0_14px_30px_rgba(0,0,0,0.5)] transition duration-200 group-hover/pin:opacity-100 group-focus-within/pin:opacity-100 ${cardAlign} ${cardPlace}`}
                        >
                          {market.flag_image ? (
                            <img
                              src={market.flag_image}
                              alt={market.name}
                              loading="lazy"
                              decoding="async"
                              className="h-9 w-12 rounded-md object-cover"
                            />
                          ) : null}
                          <span className="whitespace-nowrap text-[11px] font-semibold text-white">
                            {market.name}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
                <div className="absolute bottom-4 left-4 z-30 inline-flex items-center gap-2.5 rounded-lg border border-white/15 bg-[#1c1c1c] px-3.5 py-2 sm:bottom-6 sm:left-6 sm:px-4">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FFC50A] opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FFC50A]" />
                  </span>
                  <span className="font-inter text-[11px] font-semibold uppercase tracking-[0.14em] text-white sm:text-xs">Working with clients worldwide</span>
                </div>
              </div>
            </div>

            <div className="grid contact-divider border-t sm:grid-cols-3">
              {[
                { label: "Coverage", value: "Worldwide collaboration", Icon: Earth },
                { label: "Working hours", value: contact.hours, Icon: Clock },
                { label: "Response time", value: "Within one business day", Icon: MessageCircle },
              ].map(({ label, value, Icon }, index) => (
                <div
                  key={label}
                  className={`contact-divider flex items-center gap-3 px-5 py-4 sm:px-6 sm:py-5 ${
                    index > 0 ? "border-t sm:border-l sm:border-t-0" : ""
                  }`}
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--yellow)] text-[var(--dark)]">
                    <Icon size={17} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-grenze text-[10px] font-bold uppercase tracking-[0.12em] pb-text-muted-on-dark">{label}</span>
                    <span className="mt-0.5 block font-inter text-xs font-semibold text-[var(--white)] sm:text-sm">{value}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {remoteRegions.length > 0 && (
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:mt-7 lg:grid-cols-4">
            {remoteRegions.map((region, index) => (
              <Reveal key={region.id} delay={index * 60} className="h-full">
                <article className="flex h-full flex-col rounded-2xl pb-border-on-dark bg-[var(--dark-gray)] p-4 transition duration-300 hover:-translate-y-1 hover:border-[var(--yellow)] focus-within:border-[var(--yellow)] sm:p-5">
                  <div className="flex items-center">
                    {region.flags.slice(0, 4).map((flag, flagIndex) => (
                      <img
                        key={`${region.id}-${flag}`}
                        src={flag}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className={`h-8 w-8 rounded-full border-2 border-[var(--dark-gray)] object-cover ${flagIndex > 0 ? "-ml-2" : ""}`}
                      />
                    ))}
                    {region.flags.length > 4 && (
                      <span className="-ml-2 inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-[var(--dark-gray)] bg-[var(--dark)] font-inter text-[10px] font-bold text-[var(--white)]">+{region.flags.length - 4}</span>
                    )}
                  </div>
                  <h3 className="mt-3 font-oswald text-sm font-bold uppercase text-[var(--white)] sm:text-base">{region.title}</h3>
                  <p className="mt-1 min-h-10 font-inter text-xs leading-relaxed pb-text-muted-on-dark sm:text-sm">{region.countries}</p>
                </article>
              </Reveal>
            ))}
          </div>
        )}

        <Reveal delay={120}>
          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
            {contactActions.map((action) => {
              const Icon = action.Icon;
              const content = (
                <>
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--yellow)] text-[var(--dark)] transition duration-300 group-hover:bg-[var(--dark)] group-hover:text-[var(--white)]">
                    <Icon size={16} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 truncate font-inter text-xs font-semibold text-[var(--white)] sm:text-sm">{action.title}</span>
                  <ArrowUpRight size={15} aria-hidden="true" className="ml-auto hidden shrink-0 pb-text-muted-on-dark transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--yellow)] sm:block" />
                </>
              );

              if (action.href.startsWith("mailto:") || action.href.startsWith("#")) {
                return <a key={action.id} href={action.href} className={actionClass}>{content}</a>;
              }

              return <Link key={action.id} to={action.href} className={actionClass}>{content}</Link>;
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
