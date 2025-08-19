import { faqs } from "@/lib/marketingData";
import Script from "next/script";

export const metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about Aurel Transfers chauffeur services.",
};

export default function FAQPage() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
  const categories = Array.from(
    new Set(faqs.map((f) => f.category || "General"))
  );
  return (
    <main className="container-custom py-24 space-y-16">
      <Script
        id="faq-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <header className="space-y-6 max-w-3xl">
        <h1 className="hero-title text-5xl md:text-6xl">FAQs</h1>
        <p className="text-brand-light-gray text-lg">
          Quick answers to help you plan, book, and manage your journey.
        </p>
      </header>
      <div className="space-y-12">
        {categories.map((cat) => (
          <section
            key={cat}
            className="space-y-6"
            aria-labelledby={`cat-${cat}`}
          >
            <h2
              id={`cat-${cat}`}
              className="text-2xl font-semibold tracking-tight"
            >
              {cat}
            </h2>
            <ul className="space-y-4">
              {faqs
                .filter((f) => (f.category || "General") === cat)
                .map((f) => (
                  <li
                    key={f.id}
                    className="p-5 rounded-2xl bg-brand-charcoal/60 border border-brand-medium-gray/30"
                  >
                    <details className="group">
                      <summary className="cursor-pointer list-none flex justify-between items-start gap-4">
                        <span className="font-medium text-sm md:text-base tracking-tight">
                          {f.question}
                        </span>
                        <span className="text-electric-blue text-xs mt-1 group-open:rotate-45 transition-transform">
                          +
                        </span>
                      </summary>
                      <div className="mt-3 text-sm text-brand-light-gray leading-relaxed">
                        {f.answer}
                      </div>
                    </details>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
