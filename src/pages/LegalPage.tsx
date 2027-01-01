import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronDown,
  Cookie,
  FileText,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { legalDocs, type LegalDoc } from "../data/legal.data";
import CtaButton from "../components/layout/navbar/CtaButton";
import LegalHero from "../features/legal/components/LegalHero";
import Reveal from "../components/shared/Reveal";
import { innerContainerClass } from "../components/shared/section.styles";

const legalBodyClass =
  "relative isolate w-full overflow-hidden bg-[#141414] px-4 py-10 min-[480px]:px-5 sm:px-6 sm:py-14 lg:px-8 lg:py-16 xl:px-12 xl:py-20 min-[1920px]:px-16 min-[1920px]:py-24";

const icons = {
  privacy: ShieldCheck,
  terms: FileText,
  cookies: Cookie,
} as const;

function useActiveSection(ids: string[]) {
  const [activeId, setActiveId] = useState(ids[0] ?? "");

  useEffect(() => {
    const nodes = ids
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node));

    if (nodes.length === 0) return;

    const update = () => {
      let current = nodes[0].id;

      for (const node of nodes) {
        if (node.getBoundingClientRect().top <= 180) current = node.id;
      }

      setActiveId(current);
    };

    const frame = window.requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ids]);

  return activeId;
}

export default function LegalPage({ doc }: { doc: LegalDoc["slug"] }) {
  const legal = legalDocs[doc];
  const Icon = icons[doc];
  const sectionIds = useMemo(
    () => legal.sections.map((section) => section.id),
    [legal],
  );
  const activeId = useActiveSection(sectionIds);
  const relatedDocs = Object.values(legalDocs).filter(
    (item) => item.slug !== legal.slug,
  );

  const tableOfContents = (
    <ol className="space-y-0.5">
      {legal.sections.map((section, index) => {
        const isActive = section.id === activeId;

        return (
          <li key={section.id}>
            <a
              href={"#" + section.id}
              aria-current={isActive ? "true" : undefined}
              className={[
                "group flex items-start gap-2.5 rounded-xl px-2.5 py-2 font-inter text-xs leading-snug transition duration-200",
                isActive
                  ? "bg-[#ffc50a]/10 font-semibold text-[#ffc50a]"
                  : "text-white/55 hover:bg-white/[0.06] hover:text-white",
              ].join(" ")}
            >
              <span
                className={[
                  "mt-px inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md font-montserrat text-[9px] font-bold tabular-nums transition-colors duration-200",
                  isActive
                    ? "bg-[#ffc50a] text-[#141414]"
                    : "bg-white/10 text-white/50 group-hover:bg-[#ffc50a]/20 group-hover:text-[#ffc50a]",
                ].join(" ")}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0 font-hand [word-spacing:0.06em]">{section.title}</span>
            </a>
          </li>
        );
      })}
    </ol>
  );

  return (
    <>
      <LegalHero doc={legal} icon={Icon} />

      <section className={legalBodyClass}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-28 top-16 h-72 w-72 rounded-full bg-[#ffc50a]/[0.05] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-[#ffc50a]/[0.04] blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:30px_30px] opacity-60"
        />

        <div className={`relative z-10 ${innerContainerClass}`}>
          <div className="grid items-start gap-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[300px_minmax(0,1fr)] xl:gap-14">
            <aside className="min-w-0 lg:sticky lg:top-28">
              <Reveal>
                <div className="rounded-2xl border border-white/10 bg-[#222222] p-5 ">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#ffc50a]/10 text-[#ffc50a] ring-1 ring-inset ring-[#ffc50a]/20">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-oswald text-[10px] font-light uppercase tracking-[0.22em] text-[#ffc50a]/70">
                        Legal Document
                      </p>
                      <p className="mt-0.5 truncate font-oswald text-sm font-light uppercase text-white">
                        {legal.title}
                      </p>
                    </div>
                  </div>

                  <dl className="mt-4 space-y-2 rounded-xl border border-white/10 bg-white/[0.04] p-3 font-hand text-xs text-white/55 [word-spacing:0.08em]">
                    <div className="flex items-center justify-between gap-3">
                      <dt className="inline-flex items-center gap-1.5">
                        <CalendarDays size={13} aria-hidden="true" className="text-[#ffc50a]" />
                        Last updated
                      </dt>
                      <dd className="font-semibold text-white">{legal.updated}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <dt className="inline-flex items-center gap-1.5">
                        <FileText size={13} aria-hidden="true" className="text-[#ffc50a]" />
                        Sections
                      </dt>
                      <dd className="font-semibold text-white">{legal.sections.length}</dd>
                    </div>
                  </dl>
                </div>
              </Reveal>

              <Reveal delay={80}>
                <nav
                  aria-label="Document sections"
                  className="mt-4 hidden rounded-2xl border border-white/10 bg-[#222222] p-3.5  lg:block"
                >
                  <p className="px-2.5 pb-2 font-oswald text-[10px] font-light uppercase tracking-[0.22em] text-[#ffc50a]/70">
                    On this page
                  </p>
                  {tableOfContents}
                </nav>
              </Reveal>

              <Reveal delay={140}>
                <div className="mt-4 hidden rounded-2xl border border-[#ffc50a]/20 bg-[linear-gradient(160deg,#1c1a12_0%,#17140c_100%)] p-5 lg:block">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#ffc50a]/10 text-[#ffc50a] ring-1 ring-inset ring-[#ffc50a]/20">
                    <Mail size={18} aria-hidden="true" />
                  </span>
                  <p className="mt-3 font-oswald text-sm font-light uppercase text-white">
                    Need a clarification?
                  </p>
                  <p className="mt-1.5 font-hand text-xs leading-relaxed text-white/60 [word-spacing:0.08em]">
                    If anything here is unclear, email me and I will explain it in
                    plain language.
                  </p>
                  <a
                    href="mailto:mirtalal.baloch@yahoo.com"
                    className="group mt-4 inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[#ffc50a] px-3.5 font-oswald text-[11px] font-semibold uppercase tracking-[0.06em] text-[#141414] transition hover:bg-[#ffd34d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffc50a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414]"
                  >
                    Email me
                    <ArrowRight
                      size={13}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-0.5"
                    />
                  </a>
                </div>
              </Reveal>
            </aside>

            <div className="min-w-0">
              <Reveal className="lg:hidden">
                <details className="group overflow-hidden rounded-2xl border border-white/10 bg-[#222222] ">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 font-oswald text-sm font-light uppercase text-white [&::-webkit-details-marker]:hidden">
                    <span className="inline-flex items-center gap-2">
                      <FileText size={16} aria-hidden="true" className="text-[#ffc50a]" />
                      On this page
                    </span>
                    <ChevronDown
                      size={16}
                      aria-hidden="true"
                      className="text-white/50 transition-transform duration-300 group-open:rotate-180"
                    />
                  </summary>
                  <div className="border-t border-white/10 p-3">{tableOfContents}</div>
                </details>
              </Reveal>

              <Reveal delay={60}>
                <article className="overflow-hidden rounded-[1.6rem] border border-white/10 bg-[#222222] ">
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-white/10 bg-white/[0.04] px-5 py-4 font-inter text-xs text-white/55 sm:px-8 lg:px-10">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays size={14} aria-hidden="true" className="text-[#ffc50a]" />
                      Last updated
                      <span className="font-semibold text-white">{legal.updated}</span>
                    </span>
                    <span aria-hidden="true" className="hidden h-1 w-1 rounded-full bg-white/20 sm:block" />
                    <span className="inline-flex items-center gap-1.5">
                      <FileText size={14} aria-hidden="true" className="text-[#ffc50a]" />
                      <span className="font-semibold text-white">{legal.sections.length}</span>
                      sections
                    </span>
                  </div>

                  <div className="px-5 py-1 sm:px-8 lg:px-10">
                    {legal.sections.map((section, index) => (
                      <section
                        key={section.id}
                        id={section.id}
                        className="scroll-mt-28 border-b border-white/[0.07] py-7 last:border-0"
                      >
                        <div className="flex items-start gap-3.5">
                          <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#ffc50a]/10 font-montserrat text-[11px] font-bold tabular-nums text-[#ffc50a] ring-1 ring-[#ffc50a]/20">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <div className="min-w-0 flex-1">
                            <h2 className="font-montserrat text-lg font-light text-white sm:text-xl">
                              {section.title}
                            </h2>
                            {section.paragraphs.map((paragraph) => (
                              <p
                                key={paragraph}
                                className="mt-3 font-hand text-[15px] leading-relaxed text-white/60 sm:text-base [word-spacing:0.06em]"
                              >
                                {paragraph}
                              </p>
                            ))}
                            {section.bullets && (
                              <ul className="mt-4 space-y-2.5 rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:p-5">
                                {section.bullets.map((bullet) => (
                                  <li
                                    key={bullet}
                                    className="flex items-start gap-2.5 font-hand text-[15px] leading-relaxed text-white/70 [word-spacing:0.06em]"
                                  >
                                    <span
                                      aria-hidden="true"
                                      className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#ffc50a]/15 text-[#ffc50a]"
                                    >
                                      <Check size={10} strokeWidth={3} />
                                    </span>
                                    {bullet}
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        </div>
                      </section>
                    ))}
                  </div>

                  <div className="border-t border-white/10 bg-white/[0.04] p-5 sm:p-6 lg:px-10">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-start gap-3">
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ffc50a]/10 text-[#ffc50a] ring-1 ring-inset ring-[#ffc50a]/20">
                          <Mail size={18} aria-hidden="true" />
                        </span>
                        <div>
                          <p className="font-oswald text-sm font-light uppercase text-white sm:text-base">
                            Questions about this policy?
                          </p>
                          <p className="mt-1 font-hand text-sm leading-relaxed text-white/60 [word-spacing:0.08em]">
                            Email me and I will clarify anything you need.
                          </p>
                        </div>
                      </div>
                      <CtaButton
                        label="Email Mir Talal"
                        href="mailto:mirtalal.baloch@yahoo.com"
                        external
                        className="shrink-0"
                      />
                    </div>
                  </div>
                </article>
              </Reveal>

              <Reveal delay={120}>
                <div className="mt-6">
                  <p className="font-oswald text-[10px] font-light uppercase tracking-[0.22em] text-[#ffc50a]/70">
                    Related documents
                  </p>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    {relatedDocs.map((item) => {
                      const RelatedIcon = icons[item.slug];

                      return (
                        <Link
                          key={item.slug}
                          to={"/" + item.slug}
                          className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-[#222222] p-4  transition duration-300 hover:-translate-y-0.5 hover:border-[#ffc50a]/40  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffc50a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#141414]"
                        >
                          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ffc50a]/10 text-[#ffc50a] ring-1 ring-inset ring-[#ffc50a]/20 transition-colors duration-300 group-hover:bg-[#ffc50a] group-hover:text-[#141414]">
                            <RelatedIcon size={17} aria-hidden="true" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block font-oswald text-sm font-light uppercase text-white transition-colors duration-300 group-hover:text-[#ffc50a]">
                              {item.title}
                            </span>
                            <span className="mt-0.5 block font-hand text-xs text-white/40 [word-spacing:0.08em]">
                              Read policy
                            </span>
                          </span>
                          <ArrowRight
                            size={15}
                            aria-hidden="true"
                            className="shrink-0 text-white/40 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-[#ffc50a]"
                          />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
