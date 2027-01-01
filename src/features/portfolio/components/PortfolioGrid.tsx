import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { sharedProjects } from "../../../data/site.data";
import { useCaseStudies } from "../../content/useEditorialContent";
import { getCmsProjectCategory } from "../utils/projectCategory";
import { portfolioFilters } from "../data/portfolio-page.data";
import Reveal from "../../../components/shared/Reveal";
import SectionHeader from "../../../components/shared/SectionHeader";
import {
  innerContainerClass,
  innerSectionClass,
} from "../../../components/shared/section.styles";
import { useCountryMarkets } from "../../countries/useCountryMarkets";
import { getCountryMarketFlag } from "../../countries/countryMarketImages";

type FilterId = (typeof portfolioFilters)[number]["id"];
type ProjectCardData = {
  id: string;
  title: string;
  description?: string;
  image: string;
  imageAlt: string;
  tags: readonly string[];
  category?: string;
  country?: string;
  flag: string;
  href: string;
  duration?: string;
  year?: string;
  featured?: boolean;
};

const CATEGORY_LABELS: Record<string, string> = {
  web: "Web",
  mobile: "Mobile",
  saas: "SaaS",
  ai: "AI",
};

function filterProjects(id: FilterId, projects: ProjectCardData[]) {
  if (id === "all") return projects;
  if (id === "ai") {
    return projects.filter((project) =>
      project.tags.some((tag) => /ai|automation/i.test(tag)),
    );
  }
  return projects.filter((project) => project.category === id);
}

export default function PortfolioGrid() {
  const [active, setActive] = useState<FilterId>("all");
  const { data: caseStudies, remote } = useCaseStudies();
  const markets = useCountryMarkets();
  const projects: ProjectCardData[] = useMemo(() => {
    const baseProjects = remote
      ? (() => {
          const cmsStudies = caseStudies.filter((study) => study.managedByCms);
          const cmsSlugs = new Set(cmsStudies.map((study) => study.slug));
          const cmsProjects = cmsStudies.map((study) => {
            const staticProject = sharedProjects.find((project) => project.id === study.slug);
            const category = getCmsProjectCategory(
              study.projectType,
              staticProject?.category,
            );
            return {
              id: study.slug,
              title: study.title,
              description: study.excerpt,
              image: study.coverImage || staticProject?.image || "/image/projects/voice-agent.webp",
              imageAlt: study.coverImageAlt || staticProject?.imageAlt || study.title,
              tags: study.services.length ? study.services : staticProject?.tags ?? [],
              category,
              country: staticProject?.country,
              href: `/portfolio/${study.slug}`,
            };
          });
          const remainingStatic = sharedProjects.filter((project) => !cmsSlugs.has(project.id));
          return [...cmsProjects, ...remainingStatic];
        })()
      : [...sharedProjects];
    const studyBySlug = new Map(caseStudies.map((study) => [study.slug, study]));
    return baseProjects.map((project) => {
      const study = studyBySlug.get(project.id);
      return {
        ...project,
        flag: getCountryMarketFlag(markets, project.country),
        duration: study?.duration || undefined,
        year: study?.year || undefined,
        featured: (study?.results?.length ?? 0) > 0,
      };
    });
  }, [caseStudies, markets, remote]);

  const counts = useMemo(
    () =>
      Object.fromEntries(
        portfolioFilters.map((filter) => [
          filter.id,
          filterProjects(filter.id, projects).length,
        ]),
      ) as Record<FilterId, number>,
    [projects],
  );

  const filtered = useMemo(() => filterProjects(active, projects), [active, projects]);

  return (
    <section
      id="featured-projects"
      aria-labelledby="featured-projects-title"
      className={`${innerSectionClass} fp-section relative isolate overflow-hidden bg-[#141414]`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_80%_-5%,rgba(255,197,10,0.055),transparent_70%)]"
      />
      <div className={`relative z-10 ${innerContainerClass}`}>
        <Reveal>
          <SectionHeader
            titleId="featured-projects-title"
            eyebrow="Selected Work"
            title="Featured Projects"
            description="A closer look at the platforms, products and apps delivered for clients worldwide."
            className="mb-8 lg:mb-10"
          />
        </Reveal>

        <Reveal delay={100}>
          <div className="mb-8 flex flex-col gap-5 sm:mb-10 lg:flex-row lg:items-end lg:justify-between">
            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-x-7 gap-y-3"
            >
              {portfolioFilters.map((filter) => {
                const isActive = active === filter.id;

                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setActive(filter.id)}
                    aria-pressed={isActive}
                    className={isActive ? "pw-tab pw-tab--active" : "pw-tab"}
                  >
                    {filter.label}
                    <span className="pw-tab-count">{counts[filter.id]}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-5">
              <p
                aria-live="polite"
                className="font-hand text-sm font-normal tracking-[0.14em] text-white/45"
              >
                Showing{" "}
                <span className="font-bold text-[#ffc50a]">{filtered.length}</span> of{" "}
                {projects.length} projects
              </p>
            </div>
          </div>
        </Reveal>

        <div className="fp-grid">
          {filtered.map((project, index) => {
            const meta = [
              project.country,
              project.duration,
              project.year,
            ].filter(Boolean);

            return (
              <Reveal
                key={project.id}
                delay={(index % 4) * 70}
                className="fp-card-wrap"
              >
                <Link to={project.href} className="fp-card">
                  <span className="fp-index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="fp-media">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      className="fp-img"
                    />
                    <div className="fp-media-fade" aria-hidden="true" />
                    {project.category && CATEGORY_LABELS[project.category] && (
                      <span className="fp-cat">
                        {CATEGORY_LABELS[project.category]}
                      </span>
                    )}
                  </div>

                  <div className="fp-body">
                    <h3 className="fp-title">{project.title}</h3>
                    <p className="fp-desc">
                      {project.description ?? project.tags.slice(0, 3).join(" · ")}
                    </p>

                    <div className="fp-meta">
                      {project.flag && (
                        <img
                          src={project.flag}
                          alt=""
                          className="fp-flag"
                          aria-hidden="true"
                        />
                      )}
                      {meta.length > 0 && (
                        <span className="fp-meta-text">{meta.join("  ·  ")}</span>
                      )}
                    </div>

                    <span className="fp-arrow" aria-hidden="true">
                      <ArrowUpRight size={18} strokeWidth={2} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
