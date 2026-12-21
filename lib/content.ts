import type { IconName } from "@/components/icons";
import type { StackLogoName } from "@/components/logos";

export type ServiceAccent = "sage" | "emerald" | "mint";

export type Service = {
  id: string;
  index: string;
  name: string;
  engine: string;
  description: string;
  bullets: string[];
  icon: IconName;
  accent: ServiceAccent;
};

export type TrustPoint = {
  title: string;
  description: string;
  icon: IconName;
};

export type FlowStep = {
  label: string;
  detail: string;
  icon: IconName;
};

export type UseCase = {
  id: string;
  label: string;
  headline: string;
  description: string;
  bullets: string[];
  flow: FlowStep[];
  outcome: string;
  icon: IconName;
};

export type ProcessStep = {
  step: string;
  title: string;
  description: string;
  detail: string;
  icon: IconName;
};

export type Differentiator = {
  title: string;
  description: string;
  icon: IconName;
};

export type ProofMetric = {
  value: string;
  label: string;
  detail: string;
  icon: IconName;
};

export const heroTrust = [
  "Fast to launch",
  "You own the system",
  "No jargon",
] as const;

export const heroStats = [
  { value: "10–15 hrs", label: "Saved every week" },
  { value: "24/7", label: "Always-on response" },
  { value: "2–4 weeks", label: "Typical time to launch" },
] as const;

export const trustPoints: TrustPoint[] = [
  {
    icon: "clock",
    title: "Live in weeks, not months",
    description:
      "Focused automations shipped in 2–4 weeks—not a six-month consulting project.",
  },
  {
    icon: "plug",
    title: "Works with your tools",
    description:
      "We connect to the software you already use, so your team doesn't have to relearn everything.",
  },
  {
    icon: "shield",
    title: "Built to be owned by you",
    description:
      "Clean handover, clear documentation, and infrastructure in your name.",
  },
];

export const services: Service[] = [
  {
    id: "apis",
    index: "01",
    name: "Custom APIs",
    engine: "Python · FastAPI",
    icon: "api",
    accent: "sage",
    description:
      "Fast, dependable APIs that connect your apps, data, and services—and keep everything in sync.",
    bullets: [
      "Connect the tools you already run",
      "Custom dashboards and internal endpoints",
      "Secure, documented, and built to scale",
    ],
  },
  {
    id: "workflows",
    index: "02",
    name: "AI Workflows",
    engine: "n8n",
    icon: "workflow",
    accent: "emerald",
    description:
      "Workflows that quietly handle the busywork—bookings, follow-ups, invoices, and reports—across your stack.",
    bullets: [
      "Instant follow-ups on missed calls and forms",
      "Automated scheduling, reminders, and invoicing",
      "Scheduled reports pulled from your systems",
    ],
  },
  {
    id: "agents",
    index: "03",
    name: "AI Agents",
    engine: "LangGraph",
    icon: "agent",
    accent: "mint",
    description:
      "Agents that understand context and take real action—not just chat.",
    bullets: [
      "Qualify and route incoming leads",
      "Answer FAQs and book appointments 24/7",
      "Handle support requests across web and messaging",
    ],
  },
];

export const useCases: UseCase[] = [
  {
    id: "local-services",
    label: "Local services",
    icon: "phone",
    headline: "Never miss another lead.",
    description:
      "When a call comes in while you're on the job, an agent answers, qualifies, and books—before the customer calls your competitor.",
    bullets: [
      "Missed-call text-back within seconds",
      "Lead qualification and instant booking",
      "Automatic reminders that cut no-shows",
    ],
    flow: [
      { label: "Missed call", detail: "New lead detected", icon: "phone" },
      {
        label: "AI agent",
        detail: "Qualifies and offers times",
        icon: "agent",
      },
      {
        label: "Booking",
        detail: "Confirmed in your calendar",
        icon: "calendar",
      },
      {
        label: "Follow-up",
        detail: "Reminder and review request",
        icon: "chat",
      },
    ],
    outcome: "Every enquiry gets an answer—even when you're on a job.",
  },
  {
    id: "clinics-salons",
    label: "Clinics & salons",
    icon: "calendar",
    headline: "A front desk that never sleeps.",
    description:
      "Patients and clients get instant answers on your website, SMS, or social DMs—and can book themselves in without waiting on hold.",
    bullets: [
      "FAQ and triage agent on web, SMS, and DMs",
      "Self-service booking and rescheduling",
      "Automated reminders and rebooking nudges",
    ],
    flow: [
      {
        label: "DM or web enquiry",
        detail: "Question arrives after hours",
        icon: "chat",
      },
      {
        label: "FAQ + triage agent",
        detail: "Answers and checks availability",
        icon: "agent",
      },
      {
        label: "Appointment booked",
        detail: "Added to your practice calendar",
        icon: "calendar",
      },
      {
        label: "Reminder sent",
        detail: "Fewer no-shows, fewer calls",
        icon: "mail",
      },
    ],
    outcome: "More bookings handled without adding front-desk hours.",
  },
  {
    id: "retail-ecommerce",
    label: "Retail & e-commerce",
    icon: "chart",
    headline: "Support that scales with your store.",
    description:
      "Order questions, returns, and product help get resolved instantly—with the right data pulled from your store and order systems.",
    bullets: [
      "Order-status and returns assistant",
      "Connected to your store, shipping, and helpdesk",
      "Automatic escalation when a human is needed",
    ],
    flow: [
      { label: "Order question", detail: "“Where is my order?”", icon: "chat" },
      {
        label: "Order-lookup agent",
        detail: "Checks live order data",
        icon: "database",
      },
      {
        label: "Resolved",
        detail: "Status, return, or exchange",
        icon: "check",
      },
      {
        label: "Notify team",
        detail: "Only when a human should step in",
        icon: "bolt",
      },
    ],
    outcome:
      "Faster answers for customers, fewer repetitive tickets for your team.",
  },
  {
    id: "professional-services",
    label: "Professional services",
    icon: "blueprint",
    headline: "Less admin. More billable work.",
    description:
      "Client enquiries, intake documents, and follow-ups move forward automatically—so your team spends time on the work clients pay for.",
    bullets: [
      "Document intake, summaries, and data entry",
      "CRM updates and next-step reminders",
      "Weekly pipeline and reporting snapshots",
    ],
    flow: [
      {
        label: "Client intake form",
        detail: "New enquiry lands in your inbox",
        icon: "mail",
      },
      {
        label: "Document agent",
        detail: "Summarises needs and key details",
        icon: "agent",
      },
      {
        label: "CRM updated",
        detail: "Record enriched and assigned",
        icon: "database",
      },
      {
        label: "Next step sent",
        detail: "Proposal or meeting link goes out",
        icon: "launch",
      },
    ],
    outcome: "Every enquiry moves forward without someone chasing it.",
  },
];

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Free audit",
    icon: "audit",
    description:
      "A 30-minute call to map where leads and hours are leaking.",
    detail:
      "You leave with two or three clear automation opportunities—whether or not we work together.",
  },
  {
    step: "02",
    title: "Blueprint",
    icon: "blueprint",
    description:
      "A clear plan: scope, timeline, and a fixed price. No surprises.",
    detail:
      "We choose the smallest system that solves the problem properly.",
  },
  {
    step: "03",
    title: "Build & integrate",
    icon: "build",
    description:
      "We build your APIs, workflows, and agents—and connect them to your tools.",
    detail: "You get a working system, not a slide deck.",
  },
  {
    step: "04",
    title: "Launch & tune",
    icon: "launch",
    description:
      "We ship, monitor, and refine until the results are boringly reliable.",
    detail: "Optional care plan for monitoring, tweaks, and new automations.",
  },
];

export const differentiators: Differentiator[] = [
  {
    icon: "target",
    title: "Practical, not hype",
    description:
      "We start from your bottlenecks and measure success in hours saved, faster replies, and more booked jobs.",
  },
  {
    icon: "plug",
    title: "Fits your tools",
    description:
      "No rip-and-replace. We connect the software your team already uses—and make it work together.",
  },
  {
    icon: "shield",
    title: "You own it",
    description:
      "Your automations run on proven open foundations—Python, FastAPI, Postgres—so you're never locked in.",
  },
  {
    icon: "pulse",
    title: "Reliable by design",
    description:
      "Monitoring, fallbacks, and clear docs come standard. When something needs attention, you'll know first.",
  },
];

// SAMPLE CONTENT — replace with verified client results before launch.
export const proofMetrics: ProofMetric[] = [
  {
    value: "−70%",
    label: "Response time",
    detail: "Instant replies to new leads, 24/7.",
    icon: "bolt",
  },
  {
    value: "12 hrs",
    label: "Saved per week",
    detail: "Manual admin, follow-ups, and reporting off your plate.",
    icon: "clock",
  },
  {
    value: "3.2×",
    label: "More booked leads",
    detail: "Faster follow-up turns interest into appointments.",
    icon: "chart",
  },
];

// SAMPLE TESTIMONIAL — replace with a real, attributed client quote before launch.
export const testimonial = {
  quote:
    "The system follows up with every new enquiry in seconds. It feels like we hired an extra front-desk person who never sleeps.",
  name: "Operations lead",
  role: "Local home-services company",
};

export const proofNote =
  "Illustrative outcomes based on typical automation engagements.";

export type StackItem = {
  name: string;
  role: string;
  logo: StackLogoName;
};

export const stack: StackItem[] = [
  { name: "Python", role: "Core logic", logo: "python" },
  { name: "FastAPI", role: "APIs & services", logo: "fastapi" },
  { name: "Postgres", role: "Reliable data", logo: "postgres" },
  { name: "n8n", role: "Workflow automation", logo: "n8n" },
  { name: "LangGraph", role: "Agent orchestration", logo: "langgraph" },
];

export const faqs = [
  {
    q: "What does a project cost?",
    a: "Every project is scoped around the outcome you need. After the free audit you get a fixed-price proposal, so you know the full cost before anything starts—no hourly surprises.",
  },
  {
    q: "How long until it's live?",
    a: "Most focused projects go live in 2–4 weeks. Larger systems are shipped in stages, so you start getting value from the first automation while we build the rest.",
  },
  {
    q: "Do I need to replace my current software?",
    a: "No. We build around the tools you already use—your CRM, calendars, inboxes, spreadsheets, payment systems, and more. If something needs replacing, we'll explain why and offer the simpler path first.",
  },
  {
    q: "Is my business data safe?",
    a: "Yes. We follow least-privilege access, encrypt data in transit and at rest, and keep your data in infrastructure you control. We don't use your business data to train public AI models.",
  },
  {
    q: "What happens after launch?",
    a: "You get documentation, a walkthrough, and a monitoring setup. Many clients choose a simple monthly care plan for monitoring, tweaks, and new automations as the business grows.",
  },
  {
    q: "I'm not technical—will this be easy to use?",
    a: "That's the point. We handle the engineering and hand over something that fits your day-to-day workflow. If your team can use email and a calendar, they can use what we build.",
  },
] as const;
