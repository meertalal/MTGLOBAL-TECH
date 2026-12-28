import {
  Clock3,
  Users,
  MessageSquare,
  Rocket,
  HeartHandshake,
  FolderKanban,
  MessagesSquare,
  RefreshCw,
  FileText,
  TriangleAlert,
  Activity,
  GraduationCap,
} from "lucide-react";

export const processFaqs = [
  {
    id: "timeline",
    question: "How long does a typical project take?",
    answer:
      "Most projects take 3 to 8 weeks depending on scope. After discovery you get a milestone timeline, so you know exactly what happens and when.",
    Icon: Clock3,
  },
  {
    id: "communication",
    question: "How often will I hear from you?",
    answer:
      "At least once a week, plus a short recap at the end of every milestone. You can reach me any time by email or WhatsApp.",
    Icon: MessageSquare,
  },
  {
    id: "changes",
    question: "What if I need changes after a stage is approved?",
    answer:
      "Small refinements are handled as we go. Larger scope changes are estimated and approved before any extra work starts, so there are no surprises.",
    Icon: RefreshCw,
  },
  {
    id: "existing",
    question: "Can you work with an existing team or codebase?",
    answer:
      "Yes. I can join an existing team, pick up an existing codebase, or work alongside your in-house developers without disrupting the current workflow.",
    Icon: Users,
  },
  {
    id: "support",
    question: "What happens after launch?",
    answer:
      "You get a handover session, documentation and a support window for fixes. Ongoing maintenance is available if you want a long-term partner.",
    Icon: Rocket,
  },
] as const;


export const processPaymentsCopy = {
  eyebrow: "Payment Structure",
  title: "Payments Tied to Progress",
  description:
    "No large upfront commitment. Each payment follows work you have seen and approved.",
  note: "The exact split is confirmed in your proposal, so everything is agreed before kickoff.",
  cta: { label: "Discuss Your Project", href: "/contact" },
};

export const processPaymentMilestones = [
  {
    id: "kickoff",
    step: "At Kickoff",
    title: "Kickoff Deposit",
    description:
      "Secures your place in the schedule and starts discovery.",
  },
  {
    id: "milestones",
    step: "At Milestones",
    title: "Milestone Payments",
    description:
      "Released only after each agreed stage is reviewed and approved.",
  },
  {
    id: "launch",
    step: "At Launch",
    title: "Final on Launch",
    description:
      "Paid after the final review, handover and sign-off.",
  },
] as const;

export const processChangeCopy = {
  eyebrow: "Keeping Things on Track",
  title: "How Changes and Risks Are Handled",
  description:
    "Plans change. The process keeps changes predictable instead of letting them derail the timeline.",
};

export const processChangePoints = [
  {
    id: "requests",
    title: "Written Change Requests",
    description:
      "Anything beyond the agreed scope is documented, estimated and approved before extra work starts.",
    Icon: FileText,
  },
  {
    id: "risks",
    title: "Early Risk Flags",
    description:
      "Blockers, dependencies or timeline risks are raised as soon as they appear, with clear options.",
    Icon: TriangleAlert,
  },
  {
    id: "record",
    title: "One Source of Truth",
    description:
      "Decisions, approvals and documents live in the shared workspace so nothing is lost in email.",
    Icon: FolderKanban,
  },
] as const;

export const processAfterLaunchCopy = {
  eyebrow: "After Launch",
  title: "The First 30 Days",
  description:
    "Launch is not the finish line. The month after go-live is planned, monitored and supported.",
  cta: { label: "Ask About Post-Launch Support", href: "/contact" },
};

export const processAfterLaunchPhases = [
  {
    id: "week-1",
    label: "Week 1",
    title: "Monitoring & Quick Fixes",
    description:
      "I watch the live product, fix anything urgent and confirm the launch is stable.",
    Icon: Activity,
  },
  {
    id: "week-2",
    label: "Week 2",
    title: "Feedback & Refinements",
    description:
      "Early user feedback is reviewed and small refinements are shipped.",
    Icon: MessagesSquare,
  },
  {
    id: "week-3-4",
    label: "Weeks 3–4",
    title: "Training & Roadmap",
    description:
      "Team walkthroughs, documentation updates and a clear next-step plan.",
    Icon: GraduationCap,
  },
  {
    id: "ongoing",
    label: "Ongoing",
    title: "Optional Care Plan",
    description:
      "Continued maintenance and improvements if you want the product looked after.",
    Icon: HeartHandshake,
  },
] as const;
