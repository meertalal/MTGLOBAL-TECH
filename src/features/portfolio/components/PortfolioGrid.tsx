import { useMemo, useState } from "react";
import {
  Bot,
  Cloud,
  Code2,
  FolderKanban,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import { sharedProjects } from "../../../data/site.data";
import { useCaseStudies } from "../../content/useEditorialContent";
import { getCmsProjectCategory } from "../utils/projectCategory";
import { portfolioFilters } from "../data/portfolio-page.data";
import SplitSection, {
  SplitSectionCard,
} from "../../../components/shared/SplitSection";
import Reveal from "../../../components/shared/Reveal";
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

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  web: Code2,
  mobile: Smartphone,
  saas: Cloud,
  ai: Bot,
};

function projectIcon(project: ProjectCardData): LucideIcon {
  if (project.category && CATEGORY_ICONS[project.category]) {
    return CATEGORY_ICONS[project.category];
  }
  if (project.tags.some((tag) => /ai|automation/i.test(tag))) return Bot;
  return FolderKanban;
}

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
    <SplitSection
      id="featured-projects"
      titleId="featured-projects-title"
      className="bg-[#141414]"
      eyebrow="Selected Work"
      title="Featured Projects"
      description="A closer look at the platforms, products and apps delivered for clients worldwide."
      spanLastCard={filtered.length % 2 === 1}
      toolbar={
        <Reveal>
          <div className="mb-6 flex flex-col gap-4 sm:mb-8 lg:flex-row lg:items-end lg:justify-between">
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

            <p
              aria-live="polite"
              className="font-hand text-sm font-normal tracking-[0.14em] text-white/45"
            >
              Showing{" "}
              <span className="font-bold text-[#ffc50a]">{filtered.length}</span> of{" "}
              {projects.length} projects
            </p>
          </div>
        </Reveal>
      }
      action={
        <button
          type="button"
          onClick={() => setActive("all")}
          className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#ffc50a] bg-[#ffc50a] px-5 font-inter text-xs font-bold uppercase tracking-wide text-[#141414] shadow-[0_10px_30px_rgba(255,197,10,0.22)] transition-[transform,box-shadow,background-color,border-color,color] duration-300 hover:-translate-y-0.5 hover:border-[#ffd23f] hover:bg-[#ffd23f] hover:shadow-[0_14px_36px_rgba(255,197,10,0.3)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffc50a] sm:min-h-12 sm:px-6 sm:text-sm"
        >
          <span>View all projects</span>
        </button>
      }
    >
      {filtered.map((project, index) => (
        <Reveal key={project.id} delay={(index % 4) * 60} className="h-full">
          <SplitSectionCard
            icon={projectIcon(project)}
            title={project.title}
            to={project.href}
          >
            <p className="line-clamp-3">
              {project.description ?? project.tags.slice(0, 3).join(" · ")}
            </p>
          </SplitSectionCard>
        </Reveal>
      ))}
    </SplitSection>
  );
}
