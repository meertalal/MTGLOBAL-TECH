import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "../../../components/shared/Reveal";
import SectionHeader from "../../../components/shared/SectionHeader";
import {
  innerContainerClass,
  innerSectionClass,
} from "../../../components/shared/section.styles";
import {
  processAfterLaunchCopy,
  processAfterLaunchPhases,
} from "../data/process-page.data";

/* Arc control points in a 0-100 viewBox; the curve bulges right. */
const ARC = {
  p0: { x: 38, y: 0 },
  c1: { x: 55, y: 25 },
  c2: { x: 55, y: 75 },
  p3: { x: 38, y: 100 },
};

const STEP_YS = [0.156, 0.385, 0.615, 0.844];

function cubicAt(t: number) {
  const mt = 1 - t;
  return {
    x:
      mt * mt * mt * ARC.p0.x +
      3 * mt * mt * t * ARC.c1.x +
      3 * mt * t * t * ARC.c2.x +
      t * t * t * ARC.p3.x,
    y:
      mt * mt * mt * ARC.p0.y +
      3 * mt * mt * t * ARC.c1.y +
      3 * mt * t * t * ARC.c2.y +
      t * t * t * ARC.p3.y,
  };
}

function xForY(yPct: number) {
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 32; i += 1) {
    const mid = (lo + hi) / 2;
    if (cubicAt(mid).y < yPct) lo = mid;
    else hi = mid;
  }
  return cubicAt((lo + hi) / 2).x;
}

function OrbitBadge({
  size,
  circle,
  text,
}: {
  size: number;
  circle: number;
  text: number;
}) {
  const cx = size / 2;
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <div
        className="absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#101014] text-white shadow-[0_18px_44px_rgba(0,0,0,0.5)]"
        style={{ width: circle, height: circle }}
      >
        <span
          className="font-oswald font-bold uppercase leading-none tracking-wide"
          style={{ fontSize: text }}
        >
          Process
        </span>
      </div>
      <svg
        viewBox={`0 0 ${size} ${size}`}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full animate-[spin_90s_linear_infinite] motion-reduce:animate-none"
      >
        {[0.68, 0.82, 0.95].map((r, i) => (
          <circle
            key={r}
            cx={cx}
            cy={cx}
            r={cx * r}
            fill="none"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="1"
            strokeDasharray={i === 1 ? "2 14" : "10 22"}
            strokeDashoffset={i * 30}
          />
        ))}
        <circle
          cx={cx + cx * 0.68 * Math.cos(-0.6)}
          cy={cx + cx * 0.68 * Math.sin(-0.6)}
          r="3"
          fill="#ffc50a"
        />
        <circle
          cx={cx + cx * 0.82 * Math.cos(2.2)}
          cy={cx + cx * 0.82 * Math.sin(2.2)}
          r="2.5"
          fill="rgba(255,255,255,0.5)"
        />
        <rect
          x={cx + cx * 0.95 * Math.cos(0.9) - 3}
          y={cx + cx * 0.95 * Math.sin(0.9) - 3}
          width="6"
          height="6"
          fill="none"
          stroke="rgba(255,255,255,0.45)"
          transform={`rotate(45 ${cx + cx * 0.95 * Math.cos(0.9)} ${cx + cx * 0.95 * Math.sin(0.9)})`}
        />
      </svg>
    </div>
  );
}

export default function ProcessAfterLaunch() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="after-launch"
      aria-labelledby="process-after-launch-title"
      className={`${innerSectionClass} relative isolate scroll-mt-24 overflow-hidden bg-[#141414] sm:scroll-mt-24`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-64 w-64 rounded-full bg-[#ffc50a]/[0.05] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-white/[0.03] blur-3xl"
      />

      <div ref={wrapRef} className={`relative z-10 ${innerContainerClass}`}>
        <Reveal>
          <SectionHeader
            titleId="process-after-launch-title"
            eyebrow={processAfterLaunchCopy.eyebrow}
            title={processAfterLaunchCopy.title}
            description={processAfterLaunchCopy.description}
          />
        </Reveal>

        {/* Orbit badge — top center below 1024px, absolute left on desktop */}
        <div className="flex justify-center pb-6 pt-2 min-[1024px]:hidden">
          <OrbitBadge size={220} circle={130} text={30} />
        </div>

        <div
          className={`relative mt-6 hidden h-[480px] min-[768px]:block ${inView ? "pal-in" : ""}`}
        >
          {/* Desktop orbit cluster centered at ~22% width */}
          <div className="absolute left-[22%] top-1/2 hidden -translate-x-1/2 -translate-y-1/2 min-[1024px]:block">
            <OrbitBadge size={200} circle={114} text={27} />
          </div>

          {/* Arc */}
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d={`M ${ARC.p0.x} ${ARC.p0.y} C ${ARC.c1.x} ${ARC.c1.y} ${ARC.c2.x} ${ARC.c2.y} ${ARC.p3.x} ${ARC.p3.y}`}
              fill="none"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
              pathLength={100}
              className="pal-arc-path"
            />
          </svg>
          <span
            aria-hidden="true"
            className="absolute left-[38%] top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/30"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-[38%] h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-white/30"
          />

          {/* Steps along the arc */}
          <ol className="absolute inset-0">
            {processAfterLaunchPhases.map((phase, i) => {
              const Icon = phase.Icon;
              const x = xForY(STEP_YS[i] * 100);
              const y = STEP_YS[i] * 100;
              return (
                <li
                  key={phase.id}
                  className="pal-step absolute"
                  style={{
                    left: `${x}%`,
                    top: `${y}%`,
                    transitionDelay: `${0.5 + i * 0.18}s`,
                  }}
                >
                  <div className="relative flex items-center">
                    <span className="absolute right-full top-1/2 mr-5 w-32 -translate-y-1/2 text-right font-oswald text-[22px] font-bold uppercase text-white/85">
                      {phase.label}
                    </span>
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#ffc50a] text-[#141414] ring-2 ring-[#141414]">
                      <Icon size={15} strokeWidth={2} aria-hidden="true" />
                    </span>
                    <span className="absolute left-full top-1/2 ml-5 block w-[320px] max-w-[38vw] -translate-y-1/2">
                      <span className="block font-oswald text-2xl font-bold uppercase text-white">
                        {phase.title}
                      </span>
                      <span className="mt-1 line-clamp-2 block font-hand text-sm leading-[1.7] text-white/55">
                        {phase.description}
                      </span>
                    </span>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Mobile: straight vertical line + stacked steps */}
        <div className={`relative mt-8 min-[768px]:hidden ${inView ? "pal-in" : ""}`}>
          <ol className="relative space-y-14 pl-12">
            <span
              aria-hidden="true"
              className="absolute bottom-3 left-[15px] top-3 w-px bg-white/15"
            />
            {processAfterLaunchPhases.map((phase, i) => {
              const Icon = phase.Icon;
              return (
                <li
                  key={phase.id}
                  className="pal-step-mobile relative flex items-start gap-4"
                  style={{ transitionDelay: `${0.4 + i * 0.15}s` }}
                >
                  <span className="absolute -left-12 top-0 grid h-8 w-8 place-items-center rounded-full bg-[#ffc50a] text-[#141414] ring-2 ring-[#141414]">
                    <Icon size={15} strokeWidth={2} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-oswald text-sm font-semibold uppercase tracking-[0.18em] text-[#ffc50a]">
                      {phase.label}
                    </p>
                    <h3 className="mt-1 font-oswald text-xl font-bold uppercase text-white">
                      {phase.title}
                    </h3>
                    <p className="mt-1 font-hand text-base leading-relaxed text-white/55">
                      {phase.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="mt-10 flex justify-center min-[768px]:mt-12 min-[1024px]:mt-6">
          <Link
            to={processAfterLaunchCopy.cta.href}
            className="pal-cta group inline-flex items-center gap-2.5 font-hand text-xl text-white/85 transition-colors duration-300 hover:text-[#ffc50a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffc50a]"
          >
            {processAfterLaunchCopy.cta.label}
            <ArrowRight
              size={18}
              aria-hidden="true"
              className="text-[#ffc50a] transition-transform duration-300 group-hover:translate-x-1.5"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
