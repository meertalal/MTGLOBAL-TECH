import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { SiGithub } from "react-icons/si";
import Reveal from "../../../../components/shared/Reveal";
import SectionHeader from "../../../../components/shared/SectionHeader";
import { useCountryMarkets } from "../../../countries/useCountryMarkets";
import { getCountryMarketFlag } from "../../../countries/countryMarketImages";
import {
  featuredWorkCopy,
  featuredWorkProjects,
} from "../../data/featured-work.data";
import "./featured-work.css";

function ProjectLinks({ project }: { project: (typeof featuredWorkProjects)[number] }) {
  if (!project.githubUrl && !project.demoUrl) return null;
  return (
    <div className="fwp-links">
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} on GitHub`}
          className="fwp-link"
        >
          <SiGithub size={17} aria-hidden="true" />
        </a>
      )}
      {project.demoUrl && (
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title} live demo`}
          className="fwp-link"
        >
          <ArrowUpRight size={18} strokeWidth={2.2} aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

export default function FeaturedWorkSection() {
  const markets = useCountryMarkets();
  const gridRef = useRef<HTMLUListElement>(null);

  const scrollCard = (direction: 1 | -1) => {
    const grid = gridRef.current;
    if (!grid) return;
    const card = grid.querySelector<HTMLElement>(".fwp-item");
    const step = card ? card.offsetWidth + 24 : grid.clientWidth;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    grid.scrollBy({ left: direction * step, behavior: reduced ? "auto" : "smooth" });
  };
  const flags = new Map(
    featuredWorkProjects.map((project) => [
      project.id,
      getCountryMarketFlag(markets, project.country),
    ]),
  );
  return (
    <section
      id="featured-work"
      aria-labelledby="featured-work-title"
      className="fwp-section"
    >
      <div className="relative mx-auto w-full max-w-[1280px] px-4 min-[480px]:px-5 sm:px-6 xl:max-w-[1440px] 2xl:max-w-[1600px]">
        <Reveal>
          <SectionHeader
            titleId="featured-work-title"
            eyebrow={featuredWorkCopy.eyebrow}
            title={featuredWorkCopy.title}
            description={featuredWorkCopy.description}
          />
        </Reveal>

        <ul ref={gridRef} className="fwp-grid">
          {featuredWorkProjects.map((project, index) => {
            const flag = flags.get(project.id);
            return (
            <li key={project.id} className="fwp-item">
              <Reveal delay={index * 90} className="h-full">
                <article className="fwp-card">
                  <Link
                    to={project.href}
                    className="fwp-media"
                    aria-label={`View ${project.title} case study`}
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="fwp-image"
                    />
                    <span className="fwp-fade" aria-hidden="true" />
                    <span className="fwp-chip">{project.industry}</span>
                    <span className="fwp-index" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="fwp-arrow" aria-hidden="true">
                      <ArrowUpRight size={18} strokeWidth={2.2} />
                    </span>
                  </Link>

                  <div className="fwp-body">
                    <div className="fwp-meta">
                      <span className="fwp-year">{project.year}</span>
                      <span className="fwp-duration">{project.duration}</span>
                    </div>
                    <h3 className="fwp-card-title">
                      <Link to={project.href} className="fwp-card-link">
                        {project.title}
                      </Link>
                    </h3>
                    <p className="fwp-description font-hand">
                      {project.description}
                    </p>

                    <ul className="fwp-tags" aria-label={`${project.title} tech stack`}>
                      {project.tags.map((tag) => (
                        <li key={tag} className="fwp-tag">
                          {tag}
                        </li>
                      ))}
                    </ul>

                    <div className="fwp-footer">
                      <Link to={project.href} className="fwp-case-link">
                        View case study
                        <ArrowUpRight size={14} strokeWidth={2.4} aria-hidden="true" />
                      </Link>
                      <div className="fwp-footer-right">
                        <span className="fwp-geo">
                          {flag && (
                            <img
                              src={flag}
                              alt=""
                              loading="lazy"
                              decoding="async"
                              className="fwp-flag"
                            />
                          )}
                          <span className="fwp-country">{project.country}</span>
                        </span>
                        <ProjectLinks project={project} />
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            </li>
            );
          })}
        </ul>

        <div className="fwp-carousel-nav">
          <button
            type="button"
            onClick={() => scrollCard(-1)}
            aria-label="Previous project"
            className="fwp-link fwp-nav-btn"
          >
            <ChevronLeft size={18} strokeWidth={2.2} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollCard(1)}
            aria-label="Next project"
            className="fwp-link fwp-nav-btn"
          >
            <ChevronRight size={18} strokeWidth={2.2} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
