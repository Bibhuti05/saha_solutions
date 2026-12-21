// Central site configuration — edit here to update links and navigation.
export const siteConfig = {
  name: "Saha Solutions",
  shortName: "Saha",
  tagline: "AI systems for local business",
  description:
    "Saha Solutions builds custom APIs, AI workflows, and AI agents for small and local businesses—automating busywork and winning back hours with Python, FastAPI, Postgres, n8n, and LangGraph.",
  // Live scheduling link (Cal ID).
  bookingUrl: "https://cal.id/saha-solutions",
  // TODO: Replace with your real inbox before launch.
  email: "hello@sahasolutions.com",
  nav: [
    { label: "Services", href: "/#services" },
    { label: "Use cases", href: "/#use-cases" },
    { label: "Process", href: "/#process" },
    { label: "Stack", href: "/#stack" },
    { label: "FAQ", href: "/#faq" },
  ],
} as const;
