import { useEffect, useRef, useState } from "react";
import { useCountryMarkets } from "../../countries/useCountryMarkets";
import Reveal from "../../../components/shared/Reveal";
import SectionHeader from "../../../components/shared/SectionHeader";

function StatNumber({ text }: { text: string }) {
  const match = text.match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : "";
  const [display, setDisplay] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ? target : 0,
  );
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !match) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started.current) return;
        started.current = true;
        const duration = 1400;
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - start) / duration, 1);
          setDisplay(Math.round(target * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        io.disconnect();
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [target, match]);

  if (!match) return <span ref={ref}>{text}</span>;
  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

function FlagChip({
  name,
  flag,
  region,
}: {
  name: string;
  flag: string;
  region: string;
}) {
  return (
    <span className="mx-4 flex w-24 shrink-0 flex-col items-center gap-1.5">
      {/* Flag image — plain, no badge */}
      <img
        src={flag}
        alt=""
        loading="lazy"
        className="h-9 w-12 object-contain"
      />

      {/* Name + region */}
      <span className="flex w-full min-w-0 flex-col items-center gap-0.5 text-center leading-tight">
        <span className="w-full truncate font-oswald text-[11px] font-extralight uppercase tracking-[0.08em] text-white">
          {name}
        </span>
        <span className="hand-note font-oswald text-[9px] font-semibold uppercase tracking-[0.18em] text-[#ffc50a]/70">
          {region}
        </span>
      </span>
    </span>
  );
}

export default function GlobalPresence() {
  const markets = useCountryMarkets().filter(
    (country) => country.show_in_coverage && country.flag_image.trim(),
  );
  const regionCount = new Set(markets.map((country) => country.region)).size;
  const marqueeMarkets = [...markets, ...markets];

  const stats = [
    { value: `${markets.length}+`, label: "Markets Covered" },
    { value: `${regionCount}`, label: "World Regions" },
    { value: "24/7", label: "Remote-First Delivery" },
  ];

  return (
    <section id="global-presence" aria-labelledby="global-presence-heading" className="relative isolate w-full overflow-hidden bg-[#0d0d0d] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      {/* Section framing hairlines */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#ffc50a]/30 to-transparent"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#ffc50a]/30 to-transparent"
      />
      {/* Contact-page global map as the section backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src="/image/contact-page/global-black-map.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full animate-slow-zoom object-cover object-center opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d0d0d]/90 via-[#0d0d0d]/75 to-[#0d0d0d]" />
        <div className="absolute inset-0 bg-[#0d0d0d]/55" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_40%,transparent,rgba(13,13,13,0.6))]" />
        {/* Blueprint dot texture */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.05] [background-image:radial-gradient(rgba(255,197,10,0.8)_1px,transparent_1px)] [background-size:22px_22px]"
        />
      </div>

      <div className="relative mx-auto w-full max-w-[1360px] min-[1920px]:max-w-[1680px]">
        {/* Cinematic side labels */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-2 top-1/2 hidden -translate-y-1/2 -rotate-90 font-oswald text-[10px] font-semibold uppercase tracking-[0.5em] text-white/15 lg:block xl:-left-6"
        >
          Worldwide Coverage
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-2 top-1/2 hidden -translate-y-1/2 rotate-90 font-oswald text-[10px] font-semibold uppercase tracking-[0.5em] text-white/15 lg:block xl:-right-6"
        >
          Remote First
        </span>

        <Reveal>
          <SectionHeader
            titleId="global-presence-heading"
            eyebrow="Global Reach"
            title="Global Presence"
            description="Working with clients across continents with a remote-first delivery model."
          />
        </Reveal>

        {/* Stats strip */}
        <Reveal delay={80}>
          <dl className="gp-stats relative mx-auto mt-8 flex max-w-3xl flex-wrap items-center justify-center gap-x-8 gap-y-5 sm:mt-10 sm:gap-x-12">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-4 left-1/2 h-px w-40 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#ffc50a]/40 to-transparent sm:-bottom-5 sm:w-56"
            />
            {stats.map((stat, index) => (
              <div key={stat.label} className="flex items-center gap-8 sm:gap-12">
                {index > 0 && (
                  <span
                    aria-hidden="true"
                    className="hidden h-1.5 w-1.5 rotate-45 bg-[#ffc50a]/50 sm:block"
                  />
                )}
                <div className="flex items-baseline gap-2.5">
                  <dt className="order-2 font-oswald text-[10px] font-semibold uppercase tracking-[0.22em] text-white/40">
                    {stat.label}
                  </dt>
                  <dd className="order-1 font-oswald text-3xl font-bold text-[#ffc50a] drop-shadow-[0_0_14px_rgba(255,197,10,0.25)] sm:text-4xl">
                    <StatNumber text={stat.value} />
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* Flag marquee ribbon — full-bleed single-line strip */}
        {markets.length > 0 && (
          <Reveal delay={140} className="-mx-4 sm:-mx-6 lg:-mx-8">
            <div className="gp-marquee relative mt-10 overflow-hidden border-y border-[#ffc50a]/20 bg-[#0a0a0a]/80 py-4 backdrop-blur-md sm:mt-14 sm:py-5">
              {/* Corner ticks */}
              <span aria-hidden="true" className="cine-tick cine-tick--tl" />
              <span aria-hidden="true" className="cine-tick cine-tick--tr" />
              <span aria-hidden="true" className="cine-tick cine-tick--bl" />
              <span aria-hidden="true" className="cine-tick cine-tick--br" />
              {/* Gold hairlines top & bottom */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#ffc50a]/50 to-transparent"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 bottom-0 h-px bg-gradient-to-r from-transparent via-[#ffc50a]/50 to-transparent"
              />
              {/* Edge fades */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0a0a0a] to-transparent sm:w-28"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0a0a0a] to-transparent sm:w-28"
              />

              <div className="gp-marquee-track flex w-max py-1">
                {marqueeMarkets.map((market, index) => (
                  <FlagChip
                    key={`${market.name}-${index}`}
                    name={market.name}
                    flag={market.flag_image}
                    region={market.region}
                  />
                ))}
              </div>
            </div>
          </Reveal>
        )}

        <Reveal delay={200}>
          <p className="hand-note mt-8 text-center font-inter text-xs leading-relaxed text-white/40 sm:text-sm">
            These are some of the main markets. Wherever you are in the world,
            services are available remotely.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
