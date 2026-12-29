import { useEffect, useMemo, useRef, useState } from "react";
import {
  BarChart3,
  Building2,
  CalendarRange,
  FolderKanban,
  Hourglass,
  type LucideIcon,
} from "lucide-react";
import Reveal from "../../../components/shared/Reveal";
import SectionHeader from "../../../components/shared/SectionHeader";
import { useCaseStudies } from "../../content/useEditorialContent";
import "../portfolio-results.css";

const COUNT_UP_MS = 1200;

type StatItem = {
  value: number;
  suffix: string;
  label: string;
  hint: string;
};

const STAT_ICONS: LucideIcon[] = [
  FolderKanban,
  Building2,
  CalendarRange,
  Hourglass,
];
const FALLBACK_ICON = BarChart3;

const TODO_STATS: StatItem[] = [
  { value: 0, suffix: "+", label: "TODO", hint: "Add real project stats" },
  { value: 0, suffix: "+", label: "TODO", hint: "Add real project stats" },
  { value: 0, suffix: "+", label: "TODO", hint: "Add real project stats" },
  { value: 0, suffix: "", label: "TODO", hint: "Add real project stats" },
];

const DAY_UNITS: Record<string, number> = { day: 1, week: 7, month: 30 };

function parseDurationDays(duration: string): number | null {
  const match = duration.trim().match(/(\d+(?:\.\d+)?)\s*(day|week|month)s?\b/i);
  if (!match) return null;
  return parseFloat(match[1]) * (DAY_UNITS[match[2].toLowerCase()] ?? 7);
}

function pad2(value: number) {
  return String(Math.max(0, Math.round(value))).padStart(2, "0");
}

function useCountUp(target: number, run: boolean) {
  const [value, setValue] = useState(0);
  const rafRef = useRef(0);

  useEffect(() => {
    if (!run) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      rafRef.current = requestAnimationFrame(() => setValue(target));
      return () => cancelAnimationFrame(rafRef.current);
    }
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / COUNT_UP_MS);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [run, target]);

  return value;
}

function StatIcon({ index }: { index: number }) {
  const Icon = STAT_ICONS[index] ?? FALLBACK_ICON;
  return (
    <span className="pr-stat-icon" aria-hidden="true">
      <Icon size={15} strokeWidth={2} />
    </span>
  );
}

function StatNumber({ stat, run }: { stat: StatItem; run: boolean }) {
  const animated = useCountUp(stat.value, run);
  const finalText = `${pad2(stat.value)}${stat.suffix}`;
  return (
    <p className="pr-stat-number">
      <span aria-hidden="true">
        {pad2(animated)}
        {stat.suffix && <span className="pr-stat-suffix">{stat.suffix}</span>}
      </span>
      <span className="sr-only">{finalText}</span>
    </p>
  );
}

export default function PortfolioResults() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(
    () => typeof IntersectionObserver === "undefined",
  );
  const { data: studies } = useCaseStudies();

  useEffect(() => {
    const element = sectionRef.current;
    if (!element || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const stats = useMemo<StatItem[]>(() => {
    if (studies.length === 0) return TODO_STATS;

    const industries = new Set(
      studies
        .map((study) => study.industry || study.projectType)
        .filter(Boolean),
    );
    const years = studies
      .map((study) => Number(study.year))
      .filter((year) => Number.isFinite(year) && year > 0);
    const durations = studies
      .map((study) => parseDurationDays(study.duration))
      .filter((days): days is number => days !== null);
    const avgWeeks =
      durations.length > 0
        ? Math.round(
            durations.reduce((sum, days) => sum + days, 0) /
              durations.length /
              7,
          )
        : 0;

    return [
      {
        value: studies.length,
        suffix: "+",
        label: "Projects Delivered",
        hint: "Web, mobile, AI and SaaS",
      },
      {
        value: industries.size,
        suffix: "",
        label: "Industries Served",
        hint: [...industries].slice(0, 3).join(", ") || "Client sectors",
      },
      {
        value: years.length ? Math.max(...years) - Math.min(...years) + 1 : 0,
        suffix: "+",
        label: "Years of Delivery",
        hint: years.length ? `${Math.min(...years)} — ${Math.max(...years)}` : "—",
      },
      {
        value: avgWeeks,
        suffix: "wks",
        label: "Average Timeline",
        hint: "Discovery to launch",
      },
    ];
  }, [studies]);

  return (
    <section
      id="portfolio-results"
      ref={sectionRef}
      aria-labelledby="portfolio-results-title"
      className="pr-section relative isolate scroll-mt-24 overflow-hidden px-4 py-12 min-[480px]:px-5 sm:px-6 sm:py-16 lg:px-8 lg:py-20 xl:px-12 xl:py-24"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1280px] xl:max-w-[1440px] 2xl:max-w-[1600px]">
        <Reveal>
          <SectionHeader
            titleId="portfolio-results-title"
            eyebrow="Results & Impact"
            title="Numbers That Speak"
            description="Real outcomes measured across delivered projects — not estimates or projections."
            className="border-t border-white/10 pt-7"
          />
        </Reveal>

        <div className={`pr-stats${inView ? " is-visible" : ""}`}>
          {stats.map((stat, index) => (
            <div key={stat.label + index} className="pr-stat">
              <span className="pr-stat-ghost" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="pr-stat-top">
                <span className="pr-stat-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <StatIcon index={index} />
              </div>
              <div className="pr-stat-body">
                <StatNumber stat={stat} run={inView} />
                <p className="pr-stat-label">{stat.label}</p>
                <p className="pr-stat-hint">{stat.hint}</p>
                <span className="pr-stat-bar" aria-hidden="true" />
              </div>
            </div>
          ))}
        </div>

        <Reveal delay={160}>
          <div className="pr-foot">
            <p className="pr-foot-note">
              Every figure above comes from actual delivered work.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
