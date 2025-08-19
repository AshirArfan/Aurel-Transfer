import { fleetVehicles } from "@/lib/marketingData";
import { FleetCard, DualCTA } from "@/components/marketing/Cards";
import Script from "next/script";
import { Suspense } from "react";

export const metadata = {
  title: "Our Fleet | Aurel Transfers",
  description:
    "Explore the premium chauffeur fleet: executive sedans, luxury SUVs, vans, and minibuses.",
};

// Using loose type for searchParams to align with Next.js app router inference in current version.
export default function FleetPage({ searchParams }: any) {
  const pageSize = 6; // simple pagination size
  const page = Math.max(1, parseInt(searchParams?.page || "1", 10));
  const category = (searchParams?.category as string) || "";
  const capacity = parseInt(searchParams?.capacity || "0", 10) || 0;
  const luxury = (searchParams?.luxury as string) || "";
  const filtered = fleetVehicles.filter((v) => {
    if (category && v.category.toLowerCase() !== category.toLowerCase())
      return false;
    if (capacity && v.passengers < capacity) return false;
    if (luxury && v.luxuryLevel?.toLowerCase() !== luxury.toLowerCase())
      return false;
    return true;
  });
  const start = (page - 1) * pageSize;
  const vehiclesSlice = filtered.slice(start, start + pageSize);
  const totalPages = Math.ceil(filtered.length / pageSize) || 1;
  const listLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Chauffeur Fleet",
    itemListElement: vehiclesSlice.map((v, idx) => ({
      "@type": "Vehicle",
      position: start + idx + 1,
      name: v.name,
      vehicleSeatingCapacity: v.passengers,
      vehicleModelDate: "2024",
      description: v.description,
      image: v.image,
      brand: v.category,
    })),
  };
  return (
    <main className="container-custom py-24 space-y-24">
      <Script
        id="fleet-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(listLd) }}
      />
      <header className="space-y-6 text-center max-w-3xl mx-auto">
        <h1 className="hero-title text-5xl md:text-6xl">Our Fleet</h1>
        <p className="text-brand-light-gray text-lg md:text-xl">
          Curated premium vehicles combining safety, comfort, and discreet
          luxury.
        </p>
      </header>
      <Filters current={{ category, capacity, luxury }} />
      <section className="grid gap-10 md:gap-14 md:grid-cols-2 xl:grid-cols-3">
        <Suspense
          fallback={Array.from({ length: vehiclesSlice.length || 3 }).map(
            (_, i) => (
              <div
                key={i}
                className="animate-pulse h-80 rounded-2xl bg-brand-charcoal/40 border border-brand-medium-gray/20"
              />
            )
          )}
        >
          {vehiclesSlice.map((v) => (
            <FleetCard key={v.id} vehicle={v} />
          ))}
        </Suspense>
      </section>
      {totalPages > 1 && (
        <Pagination
          current={page}
          total={totalPages}
          extraParams={{ category, capacity, luxury }}
        />
      )}
      <section className="text-center space-y-6 max-w-2xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
          Travel Beyond Expectations
        </h2>
        <p className="text-brand-light-gray">
          Ready for a refined chauffeur experience? Get an instant quote or
          begin booking now.
        </p>
        <DualCTA className="justify-center" />
      </section>
    </main>
  );
}

function Pagination({
  current,
  total,
  extraParams,
}: {
  current: number;
  total: number;
  extraParams: { category: string; capacity: number; luxury: string };
}) {
  if (total <= 1) return null;
  const pages = Array.from({ length: total }, (_, i) => i + 1);
  const queryBase = new URLSearchParams();
  if (extraParams.category) queryBase.set("category", extraParams.category);
  if (extraParams.capacity)
    queryBase.set("capacity", String(extraParams.capacity));
  if (extraParams.luxury) queryBase.set("luxury", extraParams.luxury);
  return (
    <nav
      className="flex items-center justify-center gap-2"
      aria-label="Fleet pages"
    >
      {pages.map((p) => {
        const qs = new URLSearchParams(queryBase);
        if (p !== 1) qs.set("page", String(p));
        const href = qs.toString() ? `/fleet?${qs.toString()}` : "/fleet";
        return (
          <a
            key={p}
            href={href}
            className={
              "px-3 py-1.5 rounded-md text-xs font-semibold transition border " +
              (p === current
                ? "bg-electric-blue text-white border-electric-blue"
                : "bg-brand-charcoal border-brand-medium-gray/40 text-brand-light-gray hover:border-electric-blue/60")
            }
            aria-current={p === current ? "page" : undefined}
          >
            {p}
          </a>
        );
      })}
    </nav>
  );
}

function Filters({
  current,
}: {
  current: { category: string; capacity: number; luxury: string };
}) {
  const categories = Array.from(new Set(fleetVehicles.map((v) => v.category)));
  const luxuryLevels = Array.from(
    new Set(fleetVehicles.map((v) => v.luxuryLevel).filter(Boolean))
  ) as string[];
  function buildHref(
    params: Partial<{ category: string; capacity: number; luxury: string }>
  ) {
    const qs = new URLSearchParams();
    const merged = { ...current, ...params };
    if (merged.category) qs.set("category", merged.category);
    if (merged.capacity) qs.set("capacity", String(merged.capacity));
    if (merged.luxury) qs.set("luxury", merged.luxury);
    const s = qs.toString();
    return s ? `/fleet?${s}` : "/fleet";
  }
  return (
    <form className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between p-6 rounded-2xl bg-brand-charcoal/50 border border-brand-medium-gray/30">
      <div className="flex flex-wrap gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-xs uppercase tracking-wide text-brand-medium-gray">
            Category
          </label>
          <div className="flex gap-2 flex-wrap">
            <a
              href={buildHref({ category: "" })}
              className={
                "px-3 py-1 rounded-full border border-brand-medium-gray/40 text-xs tracking-wide text-brand-light-gray bg-brand-charcoal hover:border-electric-blue/60 transition " +
                (!current.category
                  ? "bg-electric-blue text-black border-electric-blue"
                  : "")
              }
            >
              All
            </a>
            {categories.map((c) => (
              <a
                key={c}
                href={buildHref({ category: c })}
                className={
                  "px-3 py-1 rounded-full border border-brand-medium-gray/40 text-xs tracking-wide text-brand-light-gray bg-brand-charcoal hover:border-electric-blue/60 transition " +
                  (current.category === c
                    ? "bg-electric-blue text-black border-electric-blue"
                    : "")
                }
              >
                {c}
              </a>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs uppercase tracking-wide text-brand-medium-gray">
            Min Capacity
          </label>
          <div className="flex gap-2 flex-wrap">
            {[0, 3, 5, 6, 8, 12].map((cap) => (
              <a
                key={cap}
                href={buildHref({ capacity: cap })}
                className={
                  "px-3 py-1 rounded-full border border-brand-medium-gray/40 text-xs tracking-wide text-brand-light-gray bg-brand-charcoal hover:border-electric-blue/60 transition " +
                  (current.capacity === cap
                    ? "bg-electric-blue text-black border-electric-blue"
                    : "")
                }
              >
                {cap === 0 ? "Any" : cap + "+"}
              </a>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs uppercase tracking-wide text-brand-medium-gray">
            Luxury Level
          </label>
          <div className="flex gap-2 flex-wrap">
            <a
              href={buildHref({ luxury: "" })}
              className={
                "px-3 py-1 rounded-full border border-brand-medium-gray/40 text-xs tracking-wide text-brand-light-gray bg-brand-charcoal hover:border-electric-blue/60 transition " +
                (!current.luxury
                  ? "bg-electric-blue text-black border-electric-blue"
                  : "")
              }
            >
              All
            </a>
            {luxuryLevels.map((l) => (
              <a
                key={l}
                href={buildHref({ luxury: l })}
                className={
                  "px-3 py-1 rounded-full border border-brand-medium-gray/40 text-xs tracking-wide text-brand-light-gray bg-brand-charcoal hover:border-electric-blue/60 transition " +
                  (current.luxury === l
                    ? "bg-electric-blue text-black border-electric-blue"
                    : "")
                }
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="text-right text-[11px] text-brand-medium-gray">
        <p>
          Filters are applied instantly. Pagination reflects filtered results.
        </p>
        <a href="/fleet" className="text-electric-blue hover:underline">
          Reset all
        </a>
      </div>
    </form>
  );
}
