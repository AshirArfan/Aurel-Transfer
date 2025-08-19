import Script from "next/script";
import { LazyReveal } from "@/components/util/useIntersection";

export const metadata = {
  title: "Corporate & Partnership Programs | Aurel Transfers",
  description:
    "Corporate mobility solutions, events logistics, hotel & TMC partnerships, and fleet collaboration opportunities with Aurel Transfers.",
};

const partnerSegments = [
  {
    key: "travel-management",
    title: "Travel Management & Procurement",
    tagline: "Policy‑aligned global chauffeur program",
    description:
      "Centralized reporting, negotiated rate frameworks, SLA monitoring, and consolidated billing for enterprise travel programs.",
    benefits: [
      "Consolidated Invoicing",
      "Spend & CO₂ Visibility",
      "24/7 Control Center",
      "Global Service Consistency",
    ],
  },
  {
    key: "events-agencies",
    title: "Events & Roadshow Agencies",
    tagline: "Seamless multi‑vehicle coordination",
    description:
      "Dedicated dispatcher, route sequencing, manifest management, and real‑time change handling for complex programs.",
    benefits: [
      "Live Manifest Portal",
      "Route Optimization",
      "On‑Site Coordinator",
      "Scalable Fleet Mix",
    ],
  },
  {
    key: "hotels-concierge",
    title: "Hotels & Concierge Desks",
    tagline: "White‑label guest experience",
    description:
      "Luxury arrivals & departures with branded meet & greet, flight tracking, and priority booking allocation.",
    benefits: [
      "Commission & Revenue Share",
      "Branded Guest Experience",
      "Priority Allocation",
      "Flight Monitoring",
    ],
  },
  {
    key: "fleet-partners",
    title: "Fleet Operator Partners",
    tagline: "High‑quality utilization & yield",
    description:
      "Partner with us to increase utilization of premium vehicles & chauffeurs meeting our quality and compliance standards.",
    benefits: [
      "Steady Demand Flow",
      "Clear Quality Standards",
      "Prompt Settlement",
      "Performance Feedback",
    ],
  },
];

const programValues = [
  {
    title: "Unified Global Standard",
    body: "Audited partners, documented SOPs, and brand‑consistent passenger care across cities.",
  },
  {
    title: "Data & Insights",
    body: "Actionable dashboards on utilization, spend, on‑time performance, and sustainability metrics.",
  },
  {
    title: "Secure & Compliant",
    body: "Insurance verification, background checks, and GDPR‑aligned data handling routines.",
  },
  {
    title: "Scalable Operations",
    body: "From single executive transfers to large multi‑day delegations with dedicated coordination.",
  },
];

export default function CorporatePage() {
  const partnersLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Corporate Chauffeur & Partnership Segments",
    itemListElement: partnerSegments.map((s, i) => ({
      "@type": "Service",
      position: i + 1,
      name: s.title,
      serviceType: s.key,
      description: s.description,
      areaServed: "Global",
      provider: { "@type": "Organization", name: "Aurel Transfers" },
    })),
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.aureltransfers.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Corporate",
        item: "https://www.aureltransfers.com/corporate",
      },
    ],
  };
  return (
    <main className="container-custom py-24 space-y-28">
      <Script
        id="corp-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(partnersLd) }}
      />
      <Script
        id="corp-breadcrumbs"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <header className="space-y-8 max-w-4xl mx-auto text-center">
        <p className="uppercase tracking-widest text-electric-blue text-sm">
          Corporate & Partnerships
        </p>
        <h1 className="hero-title text-5xl md:text-6xl">
          Strategic Mobility Solutions
        </h1>
        <p className="text-brand-light-gray text-lg md:text-xl leading-relaxed">
          Enterprise‑grade chauffeur programs, event logistics excellence,
          hospitality collaboration, and high‑quality fleet utilization — built
          on data, reliability, and premium standards.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#contact" className="btn-primary">
            Partner With Us
          </a>
          <a href="/services" className="btn-secondary">
            Explore Services
          </a>
        </div>
      </header>

      <section className="space-y-12">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-center">
          Who We Work With
        </h2>
        <div className="grid gap-10 md:gap-14 md:grid-cols-2 xl:grid-cols-4">
          {partnerSegments.map((seg) => (
            <LazyReveal key={seg.key}>
              <article className="flex flex-col h-full rounded-2xl border border-brand-medium-gray/30 bg-brand-charcoal/60 p-6 hover:border-electric-blue/60 transition">
                <div className="space-y-3 mb-4">
                  <h3 className="text-xl font-semibold tracking-tight">
                    {seg.title}
                  </h3>
                  <p className="text-sm text-electric-blue/90 leading-relaxed">
                    {seg.tagline}
                  </p>
                  <p className="text-sm text-brand-light-gray leading-relaxed">
                    {seg.description}
                  </p>
                </div>
                <ul className="grid gap-2 text-[11px] text-brand-light-gray">
                  {seg.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <span className="mt-0.5 inline-block w-1.5 h-1.5 rounded-full bg-electric-blue" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </LazyReveal>
          ))}
        </div>
      </section>

      <section className="space-y-12">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-center">
          Program Pillars
        </h2>
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {programValues.map((v) => (
            <LazyReveal key={v.title}>
              <div className="p-8 rounded-2xl bg-gradient-to-br from-brand-charcoal to-brand-gray border border-brand-medium-gray/30 space-y-3 h-full">
                <h3 className="text-lg font-semibold">{v.title}</h3>
                <p className="text-sm text-brand-light-gray leading-relaxed">
                  {v.body}
                </p>
              </div>
            </LazyReveal>
          ))}
        </div>
      </section>

      <section className="space-y-10">
        <div className="max-w-3xl space-y-4 mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
            Fleet Collaboration
          </h2>
          <p className="text-brand-light-gray text-sm md:text-base leading-relaxed">
            Own or operate a premium chauffeur fleet that meets elevated
            standards? Plug into our demand network. We provide clear SLA
            frameworks, ride allocation, and performance feedback to optimize
            utilization and yield while maintaining brand integrity.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            "Quality & Compliance Vetting",
            "Performance Scorecards",
            "Predictable Settlement",
          ].map((item) => (
            <div
              key={item}
              className="p-6 rounded-xl bg-brand-charcoal border border-brand-medium-gray/30 text-sm text-brand-light-gray"
            >
              <span className="block font-semibold text-white mb-2">
                {item}
              </span>
              <p className="text-xs leading-relaxed opacity-80">
                {item === "Quality & Compliance Vetting"
                  ? "Safety, insurance, licensing, and chauffeur standards onboarding."
                  : item === "Performance Scorecards"
                  ? "Transparent metrics: on‑time %, passenger feedback, service recovery."
                  : "Timely payments with clear reconciliation and digital invoicing."}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="contact"
        className="text-center space-y-8 max-w-3xl mx-auto pb-8"
      >
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
          Start a Conversation
        </h2>
        <p className="text-brand-light-gray text-lg">
          Ready to explore a partnership? Reach out and our corporate solutions
          team will respond promptly.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="mailto:partnerships@aureltransfers.com"
            className="btn-primary"
          >
            Email Partnerships
          </a>
          <a href="/book" className="btn-secondary">
            Book a Ride
          </a>
        </div>
      </section>
    </main>
  );
}
