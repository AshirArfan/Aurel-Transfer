import Script from "next/script";
import CitiesInteractive from "@/components/cities/CitiesInteractive";
import { servedCities } from "@/lib/marketingData";

export const metadata = {
  title: "Cities We Serve | Aurel Transfers",
  description:
    "Discover global cities where our premium chauffeur service operates.",
};

export default function CitiesIndex() {
  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Service Cities",
    itemListElement: servedCities.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      url: `https://www.aureltransfers.com/cities/${c.slug}`,
    })),
  };
  return (
    <main className="container-custom py-24 space-y-24">
      <Script
        id="cities-list-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }}
      />
      <header className="max-w-3xl mx-auto text-center space-y-6">
        <h1 className="hero-title text-5xl md:text-6xl">Cities</h1>
        <p className="text-brand-light-gray text-lg md:text-xl">
          Premium coverage across key Spanish hubs with expanding intercity
          reach.
        </p>
      </header>
      <CitiesInteractive cities={servedCities} />
      <section className="text-center space-y-4 max-w-xl mx-auto">
        <h2 className="text-2xl font-semibold tracking-tight">
          Need Another City?
        </h2>
        <p className="text-sm text-brand-light-gray">
          We arrange bespoke routes and on-demand coverage beyond published
          locations.
        </p>
        <div className="flex justify-center gap-3">
          <a href="/quote" className="btn-primary text-sm px-6 py-3">
            Request Quote
          </a>
          <a href="/book" className="btn-secondary text-sm px-6 py-3">
            Book Now
          </a>
        </div>
      </section>
    </main>
  );
}
