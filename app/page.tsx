import { ScrollVideoBackdrop } from "@/components/background/ScrollVideoBackdrop";
import { Differentiators } from "@/components/landing/Differentiators";
import { Faq } from "@/components/landing/Faq";
import { FinalCta } from "@/components/landing/FinalCta";
import { Hero } from "@/components/landing/Hero";
import { Process } from "@/components/landing/Process";
import { Proof } from "@/components/landing/Proof";
import { Services } from "@/components/landing/Services";
import { StackStrip } from "@/components/landing/StackStrip";
import { TrustStrip } from "@/components/landing/TrustStrip";
import { UseCases } from "@/components/landing/UseCases";
import { faqs, services } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export default function Home() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: siteConfig.name,
      description: siteConfig.description,
      email: siteConfig.email,
      slogan: siteConfig.tagline,
      knowsAbout: [
        "AI automation",
        "Custom API development",
        "AI agents",
        "Workflow automation",
        "FastAPI",
        "n8n",
        "LangGraph",
        "PostgreSQL",
      ],
      makesOffer: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          description: service.description,
        },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
        },
      })),
    },
  ];

  return (
    <>
      <ScrollVideoBackdrop />
      <main className="relative z-10 flex-1">
        <Hero />
        <TrustStrip />
        <Services />
        <UseCases />
        <Process />
        <Differentiators />
        <Proof />
        <StackStrip />
        <Faq />
        <FinalCta />
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
