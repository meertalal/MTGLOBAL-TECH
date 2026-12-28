import {
  Headset,
  TrendingUp,
  ClipboardList,
  ClipboardCheck,
  KeyRound,
  CreditCard,
  RefreshCw,
  CalendarDays,
  Wrench,
  ShieldCheck,
  HeartHandshake,
  Search,
  MonitorSmartphone,
  Gauge,
  FolderDown,
} from "lucide-react";

export const servicesGridCopy = {
  eyebrow: "Our Services",
  title: "End to End Digital Solutions",
  description:
    "Everything you need to build, launch, and grow your business in the digital world.",
} as const;

export const servicesFeedbackCopy = {
  eyebrow: "Client Feedback",
  title: "Tell Me About Your Experience",
  description:
    "Worked with me on a project? Share a few words about the process, the result and how it felt to work together.",
  formTitle: "Share Your Feedback",
  formSubtitle:
    "Your feedback helps me improve and helps future clients know what to expect.",
} as const;

export const servicesIncludedCopy = {
  eyebrow: "Always Included",
  title: "Included in Every Project",
  description:
    "Whatever the package, every project ships with the same baseline, so you know exactly what you are getting.",
  noteTitle: "Fixed, transparent quotes",
  note: "No hidden extras. If the scope changes, you approve the cost before any extra work continues.",
} as const;

export const servicesIncludedItems = [
  {
    id: "discovery",
    title: "Discovery & Scoping",
    description:
      "Goals, requirements and success measures agreed before anything is built.",
    Icon: Search,
  },
  {
    id: "responsive",
    title: "Responsive Design",
    description:
      "A consistent experience on mobile, tablet and desktop.",
    Icon: MonitorSmartphone,
  },
  {
    id: "performance",
    title: "Performance & SEO Basics",
    description:
      "Fast pages, clean markup and essential metadata from day one.",
    Icon: Gauge,
  },
  {
    id: "qa",
    title: "QA & Browser Testing",
    description:
      "Tested across modern browsers and screen sizes before launch.",
    Icon: ClipboardCheck,
  },
  {
    id: "handover",
    title: "Source Code & Handover",
    description:
      "Full ownership plus a documented handover session at launch.",
    Icon: FolderDown,
  },
  {
    id: "support",
    title: "Post-Launch Support",
    description:
      "A support window for fixes and questions after go-live.",
    Icon: Headset,
  },
] as const;

export const servicesCareCopy = {
  eyebrow: "After Launch",
  title: "Care & Maintenance Plans",
  description:
    "Keep your product secure, current and improving long after go-live. Plans are month-to-month and shaped around your stack.",
  note: "All plans are month-to-month. Final scope and pricing are confirmed after launch based on your setup.",
} as const;

export const servicesCarePlans = [
  {
    id: "essential",
    name: "Essential Care",
    tagline: "Keep your site secure and healthy.",
    Icon: ShieldCheck,
    quota: "2 hrs / month",
    features: [
      "Security updates and backups",
      "Uptime monitoring and alerts",
      "Small fixes up to 2 hours a month",
      "Monthly health report",
    ],
    cta: { label: "Ask About Essential Care", href: "/contact" },
    featured: false,
  },
  {
    id: "growth",
    name: "Growth Care",
    tagline: "Keep improving after launch.",
    Icon: TrendingUp,
    quota: "5 hrs / month",
    features: [
      "Everything in Essential Care",
      "Content and image updates",
      "Monthly performance and SEO check",
      "Priority support",
      "Up to 5 hours of improvements",
    ],
    cta: { label: "Choose Growth Care", href: "/contact" },
    featured: true,
  },
  {
    id: "partner",
    name: "Partner Care",
    tagline: "A long-term product partner.",
    Icon: HeartHandshake,
    quota: "Custom hours",
    features: [
      "Everything in Growth Care",
      "Ongoing feature development",
      "Quarterly roadmap planning",
      "SEO and analytics review",
      "Dedicated monthly development hours",
    ],
    cta: { label: "Talk About Partner Care", href: "/contact" },
    featured: false,
  },
] as const;

export const servicesFaqs = [
  {
    id: "included",
    question: "What is included in a project quote?",
    answer:
      "Every quote lists the pages, features, revision rounds and support window included. Anything outside that list is estimated and approved before any extra work starts.",
    Icon: ClipboardList,
  },
  {
    id: "ownership",
    question: "Do I own the website and its code?",
    answer:
      "Yes. Once the final invoice is paid, you own the code, design files and content created for your project. The repository, assets and documentation are handed over at launch.",
    Icon: KeyRound,
  },
  {
    id: "payments",
    question: "How do payments work?",
    answer:
      "Projects start with a deposit that reserves your slot, then the remainder is split across milestones. The full amount is confirmed in a fixed quote before work begins, and all invoices are in USD.",
    Icon: CreditCard,
  },
  {
    id: "redesign",
    question: "Can you redesign or improve an existing website?",
    answer:
      "Yes. I can audit your current website, keep what already works and rebuild only what needs improving, or start fresh if that is the better path.",
    Icon: RefreshCw,
  },
  {
    id: "start",
    question: "How soon can you start?",
    answer:
      "Usually within one to two weeks, depending on scope and current availability. A short discovery call confirms the start date before you commit to anything.",
    Icon: CalendarDays,
  },
  {
    id: "maintenance",
    question: "Do you offer ongoing maintenance?",
    answer:
      "Every project includes a post-launch support window for fixes. After that, monthly care plans cover updates, small changes and ongoing improvements.",
    Icon: Wrench,
  },
] as const;
