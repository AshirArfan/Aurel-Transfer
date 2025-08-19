import Image from "next/image";
import Link from "next/link";
import { getCity } from "@/lib/marketingData";
import type { Metadata } from "next";

interface Props {
  params: { slug: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const city = getCity(params.slug);
  if (!city) return { title: "City Not Found | Aurel Transfers" };
  return {
    title: `${city.name} Chauffeur Service | Aurel Transfers`,
    description: city.description,
  };
}

export default function CityPage({ params }: Props) {
  const city = getCity(params.slug);
  if (!city) {
    return (
      <main className="container-custom py-32 text-center space-y-6">
        <h1 className="hero-title text-4xl">City Not Found</h1>
        <p className="text-brand-light-gray">
          Please return to the cities page.
        </p>
        <Link href="/cities" className="btn-primary inline-block">
          All Cities
        </Link>
      </main>
    );
  }
  return (
    <main className="space-y-24">
      <section className="relative h-[50vh] w-full overflow-hidden">
        <Image
          src={city.heroImage}
          alt={city.name}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-end">
          <div className="container-custom pb-16 space-y-4">
            <p className="text-xs uppercase tracking-wider text-electric-blue/80">
              {city.country}
            </p>
            <h1 className="text-5xl md:text-6xl font-semibold tracking-tight">
              {city.name}
            </h1>
            <p className="max-w-2xl text-brand-light-gray text-lg">
              {city.description}
            </p>
            <div className="flex gap-4 pt-4">
              <Link href="/book" className="btn-primary">
                Book a Ride
              </Link>
              <Link href="/quote" className="btn-secondary">
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="container-custom grid gap-16 md:grid-cols-3 items-start">
        <div className="md:col-span-2 space-y-12">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight">
              Why Choose Us in {city.name}
            </h2>
            <ul className="grid gap-3 text-sm text-brand-light-gray">
              {city.highlights.map((h) => (
                <li key={h} className="flex gap-2 items-start">
                  <span className="mt-1 w-1.5 h-1.5 rounded-full bg-electric-blue" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight">
              Popular Routes
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="text-brand-medium-gray">
                    <th className="py-2 pr-4 font-medium">From</th>
                    <th className="py-2 pr-4 font-medium">To</th>
                    <th className="py-2 pr-4 font-medium">Approx. Duration</th>
                    <th className="py-2 pr-4 font-medium">Est. From*</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-medium-gray/20">
                  {city.popularRoutes.map((r) => (
                    <tr key={`${r.from}-${r.to}`}>
                      <td className="py-2 pr-4">{r.from}</td>
                      <td className="py-2 pr-4">{r.to}</td>
                      <td className="py-2 pr-4">{r.duration}</td>
                      <td className="py-2 pr-4">
                        {r.estimatedPrice
                          ? `£${(r.estimatedPrice / 100).toFixed(0)}`
                          : "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="text-[10px] text-brand-medium-gray mt-2">
                *Indicative starting prices for standard executive sedan. Actual
                quote may vary.
              </p>
            </div>
          </div>
          {city.testimonials && city.testimonials.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold tracking-tight">
                Client Feedback
              </h2>
              <ul className="space-y-3">
                {city.testimonials.map((t) => (
                  <li
                    key={t.author}
                    className="p-4 rounded-xl bg-brand-charcoal border border-brand-medium-gray/30"
                  >
                    <p className="text-sm leading-relaxed">“{t.text}”</p>
                    <p className="text-xs text-brand-medium-gray mt-2">
                      — {t.author}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {city.famousPlaces && city.famousPlaces.length > 0 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-semibold tracking-tight">
                Lugares Destacados
              </h2>
              <div className="grid gap-6 md:grid-cols-2">
                {city.famousPlaces.map((p) => (
                  <div
                    key={p.name}
                    className="group relative rounded-2xl overflow-hidden bg-brand-charcoal/60 border border-brand-medium-gray/30 hover:border-electric-blue/60 transition"
                  >
                    <div className="relative h-40 w-full">
                      <Image
                        src={p.image}
                        alt={p.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width:768px) 100vw, 50vw"
                      />
                      <div className="absolute inset-0 bg-black/50" />
                      <div className="absolute inset-x-0 bottom-0 p-4 space-y-1">
                        <h3 className="text-sm font-semibold tracking-tight">
                          {p.name}
                        </h3>
                        <p className="text-[11px] text-brand-light-gray line-clamp-2">
                          {p.blurb}
                        </p>
                        {p.estFromAirport && (
                          <p className="text-[10px] text-electric-blue/90">
                            From airport: £{(p.estFromAirport / 100).toFixed(0)}
                            +
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {city.intercity && city.intercity.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold tracking-tight">
                Intercity Estimates
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="text-brand-medium-gray">
                      <th className="py-2 pr-4 font-medium">To</th>
                      <th className="py-2 pr-4 font-medium">
                        Approx. Duration
                      </th>
                      <th className="py-2 pr-4 font-medium">Est. From*</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-brand-medium-gray/20">
                    {city.intercity.map((r) => (
                      <tr key={r.to}>
                        <td className="py-2 pr-4">{r.to}</td>
                        <td className="py-2 pr-4">{r.duration}</td>
                        <td className="py-2 pr-4">
                          {r.estimatedPrice
                            ? `£${(r.estimatedPrice / 100).toFixed(0)}`
                            : "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="text-[10px] text-brand-medium-gray mt-2">
                  *Executive sedan baseline. Contact us for luxury or group
                  vehicle pricing.
                </p>
              </div>
            </div>
          )}
        </div>
        <aside className="space-y-6 sticky top-24">
          <div className="p-6 rounded-2xl bg-brand-charcoal border border-brand-medium-gray/30 space-y-4">
            <h3 className="text-lg font-semibold">Plan A Journey</h3>
            <p className="text-sm text-brand-light-gray">
              Start a booking or get a quote for your next trip in {city.name}.
            </p>
            <div className="flex flex-col gap-3">
              <Link href="/book" className="btn-primary text-center">
                Book Now
              </Link>
              <Link href="/quote" className="btn-secondary text-center">
                Get a Quote
              </Link>
            </div>
          </div>
          {city.contact && (
            <div className="p-6 rounded-2xl bg-brand-charcoal/80 backdrop-blur border border-brand-medium-gray/30 space-y-3">
              <h3 className="text-lg font-semibold">Local Contact</h3>
              <p className="text-sm text-brand-light-gray">
                Direct support for {city.name} region.
              </p>
              <ul className="text-xs text-brand-light-gray space-y-1">
                {city.contact.phone && (
                  <li>
                    <span className="text-brand-medium-gray">Phone:</span>{" "}
                    {city.contact.phone}
                  </li>
                )}
                {city.contact.email && (
                  <li>
                    <span className="text-brand-medium-gray">Email:</span>{" "}
                    {city.contact.email}
                  </li>
                )}
              </ul>
            </div>
          )}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-brand-charcoal to-brand-gray border border-brand-medium-gray/30 space-y-4">
            <h3 className="text-lg font-semibold">Need Intercity?</h3>
            <p className="text-sm text-brand-light-gray">
              We also operate premium city-to-city routes from {city.name}.
              Enjoy door-to-door comfort.
            </p>
            <Link
              href="/services"
              className="text-electric-blue text-sm font-medium hover:underline"
            >
              Explore Services →
            </Link>
          </div>
        </aside>
      </section>
      <CTASection />
    </main>
  );
}

function CTASection() {
  return (
    <section className="container-custom text-center space-y-6 pb-32">
      <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
        Ready To Travel?
      </h2>
      <p className="text-brand-light-gray">
        Instant quotes and seamless booking for premium journeys.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link href="/quote" className="btn-secondary">
          Get a Quote
        </Link>
        <Link href="/book" className="btn-primary">
          Book a Ride
        </Link>
      </div>
    </section>
  );
}
