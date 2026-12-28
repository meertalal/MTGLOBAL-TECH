import {
  Bot,
  Clock3,
  Code2,
  Globe2,
  HeartHandshake,
  Layers,
  Target,
  Telescope,
  UserRoundCheck,
} from "lucide-react";

export const aboutHero = {
  badge: "About Us",
  titleBefore: "Building ",
  titleHighlight: "Digital Solutions",
  titleAfter: " for a Smarter Tomorrow.",
  description:
    "I help startups and businesses design, build, and scale modern digital products with a global mindset and a client-first approach.",
  image: "/image/profile.webp",
  experience: { value: "5+ Years", label: "Experience" },
};

export const purposePillars = [
  {
    id: "people-first",
    title: "People First",
    description:
      "We design around real people, with clear collaboration, user-focused thinking, and long-term success.",
    Icon: HeartHandshake,
  },
  {
    id: "impact-driven",
    title: "Impact Driven",
    description:
      "We measure success by the value our work creates: better experiences, smoother operations, and measurable growth.",
    Icon: Target,
  },
  {
    id: "future-ready",
    title: "Future Ready",
    description:
      "We embrace modern technology and build scalable, future-proof solutions that keep your business ahead of change.",
    Icon: Telescope,
  },
];

export const timeline = [
  {
    id: "2020",
    year: "2020",
    title: "The Beginning",
    description: "Started freelancing with web projects for local and regional clients.",
    Icon: Code2,
  },
  {
    id: "2022",
    year: "2022",
    title: "Product Growth",
    description: "Expanded into SaaS, mobile apps, and automation for international businesses.",
    Icon: Layers,
  },
  {
    id: "2024",
    year: "2024",
    title: "AI & Scale",
    description: "Added automated agents and chatbots, plus advanced cloud delivery, to the service stack.",
    Icon: Bot,
  },
  {
    id: "today",
    year: "Today",
    title: "Global Partnerships",
    description: "Serving clients across USA, Canada, UK, UAE, Oman, Australia and beyond.",
    Icon: Globe2,
  },
];

export const aboutBeyondCopy = {
  eyebrow: "Beyond the Code",
  title: "The Person Behind the Work",
  description:
    "I'm Mir Talal, a freelance developer working with clients worldwide. I keep a deliberately small roster so you work directly with me — from the first call to post-launch support.",
  chips: ["Remote-first", "Direct communication", "Long-term focus"],
  cta: { label: "Start a Conversation", href: "/contact" },
  details: [
    {
      id: "location",
      label: "Location",
      value: "Serving Clients Worldwide",
      Icon: Globe2,
    },
    {
      id: "hours",
      label: "Working Hours",
      value: "Mon to Sat, 10:00 AM to 7:00 PM",
      Icon: Clock3,
    },
    {
      id: "style",
      label: "Working Style",
      value: "Remote-first, async-friendly",
      Icon: UserRoundCheck,
    },
  ],
  availability: "Open to new projects",
} as const;
