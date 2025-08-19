import { testimonials } from "@/lib/marketingData";

export function TestimonialsSection() {
  if (!testimonials.length) return null;
  return (
    <section
      className="container-custom py-24 space-y-12"
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-2xl space-y-4">
        <h2
          id="testimonials-heading"
          className="text-3xl md:text-4xl font-semibold tracking-tight"
        >
          Trusted By Discerning Travelers
        </h2>
        <p className="text-brand-light-gray text-sm md:text-base">
          Real feedback from clients who rely on our consistency, discretion,
          and service standards.
        </p>
      </div>
      <div className="grid gap-6 md:gap-8 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t) => (
          <figure
            key={t.author + t.text.slice(0, 8)}
            className="p-6 rounded-2xl bg-brand-charcoal/70 border border-brand-medium-gray/30 flex flex-col"
          >
            <blockquote className="text-sm leading-relaxed text-brand-light-gray flex-1">
              “{t.text}”
            </blockquote>
            <figcaption className="pt-4 text-xs font-medium tracking-wide text-electric-blue/90 uppercase">
              {t.author}
              {t.role && (
                <span className="text-brand-medium-gray normal-case font-normal ml-1">
                  • {t.role}
                </span>
              )}{" "}
              {t.company && (
                <span className="text-brand-medium-gray normal-case font-normal">
                  / {t.company}
                </span>
              )}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
