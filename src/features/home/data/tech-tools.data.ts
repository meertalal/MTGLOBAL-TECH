import type { LucideIcon } from "lucide-react";
import {
  Code2,
  Server,
  Smartphone,
  Database,
  Cloud,
  Wrench,
} from "lucide-react";

export const techToolsCopy = {
  eyebrow: "Technologies & Tools",
  title: "The Tools I Use to Build",
  description:
    "A modern and reliable tech stack to develop scalable, secure and high-performing digital solutions.",
} as const;

type TechTool = {
  id: string;
  name: string;
  image?: string;
};

type TechToolCategory = {
  id: string;
  title: string;
  description: string;
  Icon: LucideIcon;
  tools: TechTool[];
};

export const techToolCategories: TechToolCategory[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    description: "Build modern, responsive and user-friendly interfaces.",
    Icon: Code2,
    tools: [
      {
        id: "react",
        name: "React",
        image: "/image/technologies/react.webp",
      },
      { id: "next", name: "Next.js", image: "/image/technologies/nextjs.webp" },
      { id: "vue", name: "Vue.js", image: "/image/technologies/vue.webp" },
      { id: "tailwind", name: "Tailwind", image: "/image/technologies/tailwindcss.webp" },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    description:
      "Powerful and secure server-side development for scalable applications.",
    Icon: Server,
    tools: [
      { id: "laravel", name: "Laravel", image: "/image/technologies/laravel.webp" },
      {
        id: "node",
        name: "Node.js",
        image: "/image/technologies/nodejs.webp",
      },
      {
        id: "php",
        name: "PHP",
        image: "/image/technologies/php.webp",
      },
      { id: "django", name: "Django", image: "/image/technologies/django.webp" },
    ],
  },
  {
    id: "mobile",
    title: "Mobile Development",
    description:
      "Cross-platform mobile apps with great performance and native experience.",
    Icon: Smartphone,
    tools: [
      { id: "flutter", name: "Flutter", image: "/image/technologies/flutter.webp" },
      { id: "react-native", name: "React Native", image: "/image/technologies/reactnative.webp" },
      {
        id: "android",
        name: "Android",
        image: "/image/technologies/android.webp",
      },
      { id: "ios", name: "iOS", image: "/image/technologies/ios.webp" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    description:
      "Reliable and high-performance data management for your applications.",
    Icon: Database,
    tools: [
      {
        id: "mysql",
        name: "MySQL",
        image: "/image/technologies/mysql.webp",
      },
      { id: "postgres", name: "PostgreSQL", image: "/image/technologies/postgresql.webp" },
      { id: "mongo", name: "MongoDB", image: "/image/technologies/mongodb.webp" },
      {
        id: "redis",
        name: "Redis",
        image: "/image/technologies/redis.webp",
      },
    ],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    description:
      "Deploy, scale and maintain applications with modern DevOps practices.",
    Icon: Cloud,
    tools: [
      {
        id: "aws",
        name: "AWS",
        image: "/image/technologies/aws.webp",
      },
      {
        id: "docker",
        name: "Docker",
        image: "/image/technologies/docker.webp",
      },
      {
        id: "github",
        name: "GitHub",
        image: "/image/technologies/github.webp",
      },
      {
        id: "cicd",
        name: "CI/CD",
        image: "/image/technologies/cicd.webp",
      },
    ],
  },
  {
    id: "others",
    title: "Tools & Others",
    description:
      "Productivity and collaboration tools for efficient development and project delivery.",
    Icon: Wrench,
    tools: [
      { id: "figma", name: "Figma", image: "/image/technologies/figma.webp" },
      { id: "git", name: "Git", image: "/image/technologies/git.webp" },
      { id: "jira", name: "Jira", image: "/image/technologies/jira.webp" },
      { id: "slack", name: "Slack", image: "/image/technologies/Slack.webp" },
    ],
  },
];
