import { sharedProjects } from "../../../data/site.data";
import { caseStudies } from "../../portfolio/data/case-studies.data";

export type FeaturedWorkProject = {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  tags: string[];
  industry: string;
  year: string;
  duration: string;
  country: string;
  href: string;
  /** TODO: add the project's public repository URL once available. */
  githubUrl?: string;
  /** TODO: add the project's live demo URL once available. */
  demoUrl?: string;
};

export const featuredWorkCopy = {
  eyebrow: "Projects",
  title: "Featured Work",
  description:
    "A closer look at the platforms, products and apps delivered for clients worldwide.",
} as const;

const FEATURED_PROJECT_IDS = [
  "voice-agent",
  "estate-crm",
  "ecommerce-marketplace",
] as const;

export const featuredWorkProjects: FeaturedWorkProject[] = FEATURED_PROJECT_IDS.map(
  (id) => {
    const project = sharedProjects.find((item) => item.id === id);
    const study = caseStudies.find((item) => item.id === id);
    if (!project || !study) {
      throw new Error(`Featured work project "${id}" is missing from site data`);
    }
    return {
      id: project.id,
      title: project.title,
      description: project.description,
      image: project.image,
      imageAlt: project.imageAlt,
      tags: study.stack.slice(0, 3),
      industry: study.industry,
      year: study.year,
      duration: study.duration,
      country: project.country,
      href: project.href,
      // TODO: fill in real URLs — githubUrl / demoUrl — when available.
    };
  },
);
