import Image from "next/image";
import Link from "next/link";
import type { FleetVehicle, ServiceOffering } from "@/lib/marketingData";

// Shared CTA buttons block
export function DualCTA({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col sm:flex-row gap-4 ${className}`}>
      <Link href="/quote" className="btn-secondary">
        Get a Quote
      </Link>
      <Link href="/book" className="btn-primary">
        Book a Ride
      </Link>
    </div>
  );
}

// Fleet vehicle card (list usage)
export function FleetCard({ vehicle }: { vehicle: FleetVehicle }) {
  return (
    <article className="group flex flex-col rounded-2xl overflow-hidden border border-brand-medium-gray/30 bg-brand-charcoal/60 backdrop-blur-sm hover:border-electric-blue/60 transition">
      <div className="relative h-56 w-full overflow-hidden">
        <Image
          src={vehicle.image}
          alt={vehicle.name}
          fill
          placeholder="blur"
          blurDataURL="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0nMTAwJScgaGVpZ2h0PSc1MCUnIHhtbG5zPSdodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2Zyc+PHJlY3Qgd2lkdGg9JzEwMCUnIGhlaWdodD0nNTAlJyBmaWxsPSIjMTMxMzEzIi8+PC9zdmc+"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw"
        />
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          <span className="text-[11px] px-3 py-1 rounded-full bg-black/60 backdrop-blur text-white tracking-wide">
            {vehicle.category}
          </span>
          {vehicle.luxuryLevel && (
            <span className="text-[10px] px-2 py-1 rounded-full bg-electric-blue/80 text-black font-semibold tracking-wide shadow">
              {vehicle.luxuryLevel}
            </span>
          )}
        </div>
      </div>
      <div className="flex-1 flex flex-col p-6 space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold tracking-tight">
            {vehicle.name}
          </h2>
          <p className="text-xs text-brand-medium-gray uppercase tracking-wide">
            {vehicle.passengers} pax • {vehicle.luggage} luggage
          </p>
        </div>
        <p className="text-sm text-brand-light-gray leading-relaxed flex-1">
          {vehicle.description}
        </p>
        <ul className="flex flex-wrap gap-2 text-[11px] text-electric-blue/90">
          {vehicle.features.map((f) => (
            <li
              key={f}
              className="px-2.5 py-1 rounded-full bg-electric-blue/10 border border-electric-blue/30"
            >
              {f}
            </li>
          ))}
        </ul>
        <div className="pt-2 flex items-center justify-between">
          {vehicle.startingPrice && (
            <span className="text-[11px] text-brand-medium-gray">
              From £{(vehicle.startingPrice / 100).toFixed(0)}
            </span>
          )}
          <Link
            href="/book"
            className="inline-block btn-primary px-5 py-2 text-xs font-semibold"
          >
            Book This Vehicle
          </Link>
        </div>
      </div>
    </article>
  );
}

export function ServiceCard({ service }: { service: ServiceOffering }) {
  return (
    <article className="flex flex-col rounded-2xl border border-brand-medium-gray/30 bg-brand-charcoal/60 p-6 hover:border-electric-blue/60 transition">
      <div className="space-y-3 mb-4">
        <h2 className="text-xl font-semibold tracking-tight">
          {service.title}
        </h2>
        <p className="text-sm text-electric-blue/90 leading-relaxed">
          {service.tagline}
        </p>
        <p className="text-sm text-brand-light-gray leading-relaxed">
          {service.description}
        </p>
      </div>
      <ul className="grid gap-2 text-[11px] text-brand-light-gray">
        {service.benefits.map((b) => (
          <li key={b} className="flex items-start gap-2">
            <span className="mt-0.5 inline-block w-1.5 h-1.5 rounded-full bg-electric-blue" />
            <span>{b}</span>
          </li>
        ))}
      </ul>
      <div className="pt-6 mt-auto">
        <Link
          href="/book"
          className="inline-block btn-primary px-5 py-2 text-xs font-semibold"
        >
          Book Now
        </Link>
      </div>
    </article>
  );
}
