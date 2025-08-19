import { serviceOfferings } from "@/lib/marketingData";
import { ServiceCard, DualCTA } from "@/components/marketing/Cards";
import Script from "next/script";
import { Suspense } from "react";

export const metadata = {
  title: "Services | Aurel Transfers",
  description:
    "Explore premium chauffeur service types: airport, point to point, hourly, city to city, events, corporate programs.",
};

export default function ServicesPage() {
  const listLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Chauffeur Services",
    itemListElement: serviceOfferings.map((s, idx) => ({
      "@type": "Service",
      position: idx + 1,
      name: s.title,
      description: s.description,
      areaServed: "Global",
      serviceType: s.key,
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
        name: "Services",
        item: "https://www.aureltransfers.com/services",
      },
    ],
  };
  return (
    <main className="container-custom py-24 space-y-24">
      <Script
        id="services-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(listLd) }}
      />
      <Script
        id="services-breadcrumbs"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <header className="space-y-6 max-w-3xl mx-auto">
        <h1 className="hero-title text-5xl md:text-6xl">Services</h1>
        <p className="text-brand-light-gray text-lg md:text-xl">
          Tailored chauffeur solutions for every journey type – from seamless
          airport arrivals to complex corporate roadshows.
        </p>
      </header>
      <section className="grid gap-10 md:gap-14 md:grid-cols-2 xl:grid-cols-3">
        <Suspense
          fallback={Array.from({ length: serviceOfferings.length || 3 }).map(
            (_, i) => (
              <div
                key={i}
                className="animate-pulse h-72 rounded-2xl bg-brand-charcoal/40 border border-brand-medium-gray/20"
              />
            )
          )}
        >
          {serviceOfferings.map((s) => (
            <ServiceCard key={s.key} service={s} />
          ))}
        </Suspense>
      </section>
      <ValueProps />
      <section className="text-center space-y-6 max-w-2xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
          Ready To Book?
        </h2>
        <p className="text-brand-light-gray">
          Begin your premium journey planning now.
        </p>
        <DualCTA className="justify-center" />
      </section>
    </main>
  );
}

function ValueProps() {
  const items = [
    {
      title: "Professional Chauffeurs",
      body: "Hand‑selected, trained, and performance‑monitored for consistent excellence.",
    },
    {
      title: "Consistent Global Standard",
      body: "Unified service quality across cities with centralized oversight.",
    },
    {
      title: "Transparent Pricing",
      body: "Upfront rates with clear breakdowns – no hidden surprises.",
    },
  ];
  return (
    <section className="grid gap-10 md:grid-cols-3">
      {items.map((i) => (
        <div
          key={i.title}
          className="p-8 rounded-2xl bg-gradient-to-br from-brand-charcoal to-brand-gray border border-brand-medium-gray/30"
        >
          <h3 className="text-lg font-semibold mb-3">{i.title}</h3>
          <p className="text-sm text-brand-light-gray leading-relaxed">
            {i.body}
          </p>
        </div>
      ))}
    </section>
  );
}
