"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import { servedCities } from "@/lib/marketingData";

interface Props {
  cities?: typeof servedCities;
}

export default function CitiesInteractive({ cities = servedCities }: Props) {
  const [q, setQ] = useState("");
  const normalized = q.trim().toLowerCase();
  const filtered = useMemo(
    () =>
      !normalized
        ? cities
        : cities.filter(
            (c) =>
              c.name.toLowerCase().includes(normalized) ||
              c.country.toLowerCase().includes(normalized) ||
              c.highlights.some((h) => h.toLowerCase().includes(normalized))
          ),
    [normalized, cities]
  );

  return (
    <>
      <div className="max-w-xl mx-auto">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search city, country or highlight..."
          aria-label="Search cities"
          className="w-full px-4 py-3 rounded-xl bg-brand-charcoal/60 border border-brand-medium-gray/40 focus:border-electric-blue focus:outline-none text-sm"
        />
        {normalized && (
          <p className="mt-2 text-[11px] text-brand-medium-gray">
            {filtered.length} match{filtered.length === 1 ? "" : "es"}
          </p>
        )}
      </div>
      <section className="grid gap-10 md:grid-cols-2 xl:grid-cols-3">
        {filtered.length === 0 && (
          <div className="col-span-full text-center py-16 border border-dashed border-brand-medium-gray/40 rounded-2xl text-sm text-brand-medium-gray">
            No cities match your search.
          </div>
        )}
        {filtered.map((c) => {
          const routeCount = c.popularRoutes.length;
          const minPrice = Math.min(
            ...c.popularRoutes
              .map((r) => r.estimatedPrice || 0)
              .filter((n) => n > 0)
          );
          return (
            <Link
              key={c.slug}
              href={`/cities/${c.slug}`}
              className="group relative p-8 rounded-2xl bg-brand-charcoal/60 border border-brand-medium-gray/30 hover:border-electric-blue/60 transition flex flex-col"
            >
              <div className="space-y-3 mb-4">
                <h2 className="text-xl font-semibold tracking-tight group-hover:text-electric-blue transition">
                  {c.name}
                </h2>
                <p className="text-xs uppercase tracking-wider text-electric-blue/80">
                  {c.country}
                </p>
                <p className="text-sm text-brand-light-gray leading-relaxed line-clamp-3">
                  {c.description}
                </p>
              </div>
              <ul className="mt-auto flex flex-wrap gap-2 text-[10px] text-electric-blue/90">
                {c.highlights.slice(0, 4).map((h) => (
                  <li
                    key={h}
                    className="px-2 py-1 rounded-full bg-electric-blue/10 border border-electric-blue/30"
                  >
                    {h}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-3 text-[11px] text-brand-medium-gray">
                <span className="px-2 py-1 rounded-md bg-black/30 border border-brand-medium-gray/30">
                  {routeCount} route{routeCount === 1 ? "" : "s"}
                </span>
                {minPrice && minPrice < Infinity && (
                  <span className="px-2 py-1 rounded-md bg-black/30 border border-brand-medium-gray/30 text-electric-blue/90">
                    From £{(minPrice / 100).toFixed(0)}
                  </span>
                )}
                {c.contact?.phone && (
                  <span className="px-2 py-1 rounded-md bg-black/30 border border-brand-medium-gray/30">
                    {c.contact.phone}
                  </span>
                )}
              </div>
              <span className="mt-6 text-xs font-semibold text-electric-blue">
                View details →
              </span>
            </Link>
          );
        })}
      </section>
    </>
  );
}
