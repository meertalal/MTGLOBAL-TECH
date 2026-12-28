import {
  Zap,
  CalendarCheck,
  MessageCircle,
  Send,
  FileQuestion,
  Globe2,
  Wallet,
  Cpu,
  Headset,
  ShieldCheck,
} from "lucide-react";

export const projectTypes = [
  "Web Development",
  "Mobile App",
  "AI Agents / Automation",
  "Chatbot",
  "SaaS / Product",
  "UI/UX Design",
  "Cloud & DevOps",
  "Digital Marketing",
  "Other",
];

export const contactActions = [
  { id: "call", title: "Schedule a Call", Icon: CalendarCheck, href: "/contact" },
  { id: "chat", title: "Live Chat", Icon: MessageCircle, href: "/contact" },
  { id: "email", title: "Email Us", Icon: Send, href: "mailto:hello@payblink.com" },
  { id: "inquiry", title: "Project Inquiry", Icon: FileQuestion, href: "#contact-form" },
];

/** FAQ section copy + items for the contact page (contact-only). */
export const contactFaqCopy = {
  eyebrow: "Frequently Asked Questions",
  title: "Have Questions? We've Got Answers",
  description:
    "Find quick answers to common questions about our services, process, and collaboration.",
  promoDescription: "Something else on your mind? Just ask.",
  ctaLabel: "Let's Talk",
  ctaHref: "#contact",
} as const;

export const contactSectionFaqs = [
  {
    id: "start",
    question: "How do we start?",
    answer:
      "Fill in the form or book a call. We'll ask what you need and what your budget is.",
  },
  {
    id: "abroad",
    question: "Do you work with clients abroad?",
    answer: "Yes. We just agree on a time that works for both sides.",
  },
  {
    id: "after-launch",
    question: "What happens after launch?",
    answer: "We can handle fixes, updates and new features.",
  },
  {
    id: "existing",
    question: "Can you work on our existing project?",
    answer:
      "Usually, yes. We'll look at the code first and tell you honestly what we find.",
  },
  {
    id: "timeline",
    question: "How long will it take?",
    answer:
      "A small website is much quicker than a full app. We'll give you a date once we know the scope.",
  },
] as const;

export const faqs = [
  {
    id: "start",
    question: "How quickly can you start?",
    answer:
      "Most projects can begin within a few days after discovery and scope alignment. Urgent timelines can be discussed during the first call.",
    Icon: Zap,
  },
  {
    id: "international",
    question: "Do you work with international clients?",
    answer:
      "Yes. I regularly collaborate with clients in the USA, Canada, UK, UAE, Australia, Oman and more, fully remote.",
    Icon: Globe2,
  },
  {
    id: "pricing",
    question: "How does pricing work?",
    answer:
      "Pricing depends on scope, complexity, and timeline. After a short discovery call I share a clear proposal with milestones.",
    Icon: Wallet,
  },
  {
    id: "stack",
    question: "What technologies do you use?",
    answer:
      "React, Next.js, Laravel, Node.js, Python, Flutter, AWS, Docker, MySQL, MongoDB and modern AI tooling, chosen to fit the product.",
    Icon: Cpu,
  },
  {
    id: "support",
    question: "Do you provide post-launch support?",
    answer:
      "Yes. Maintenance, feature updates, monitoring, and performance improvements are available after launch.",
    Icon: Headset,
  },
  {
    id: "nda",
    question: "Can we sign an NDA?",
    answer:
      "Absolutely. Confidentiality is standard. An NDA can be signed before sharing sensitive product details.",
    Icon: ShieldCheck,
  },
];
