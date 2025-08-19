import { fleetVehicles } from "@/lib/marketingData";
import { LanguageSwitcher } from "@/components/i18n/LanguageSwitcher";
import { t } from "@/lib/i18n";
import Script from "next/script";

export default function HomePage({ searchParams }: any) {
  const lang = (searchParams?.lang || "en").toLowerCase();
  // Determine lowest starting price among fleet (in pounds)
  const minStarting = fleetVehicles
    .filter((v) => typeof v.startingPrice === "number")
    .map((v) => v.startingPrice as number)
    .reduce((acc, n) => (acc === 0 || n < acc ? n : acc), 0);
  const minPriceDisplay = minStarting
    ? (minStarting / 100).toFixed(0)
    : undefined;

  const ratingLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Aurel Transfers",
  };
  return (
    <main className="flex-1">
      <Script
        id="org-basic"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ratingLd) }}
      />
      <Hero lang={lang} minPrice={minPriceDisplay} />
    </main>
  );
}

function Hero({ lang, minPrice }: { lang: string; minPrice?: string }) {
  return (
    <section className="h-screen relative flex items-center justify-center bg-gradient-hero px-6">
      <div className="absolute top-4 right-4">
        <LanguageSwitcher />
      </div>
      <div className="max-w-5xl text-center space-y-8">
        <p className="uppercase tracking-widest text-electric-blue text-sm md:text-base fade-in-up stagger-1">
          {t(lang, "hero_tag")}
        </p>
        <h1 className="hero-title fade-in-up stagger-2">
          {t(lang, "hero_h1")}
        </h1>
        <p className="text-brand-light-gray text-lg md:text-xl fade-in-up stagger-3 max-w-2xl mx-auto">
          {t(lang, "hero_sub")}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center fade-in-up stagger-3">
          <a href="/book" className="btn-primary min-w-[160px] text-center">
            {t(lang, "cta_book")}
          </a>
          <a href="/quote" className="btn-secondary min-w-[160px] text-center">
            {t(lang, "cta_quote")}
          </a>
        </div>
        {minPrice && (
          <p className="pt-2 text-sm text-brand-light-gray fade-in-up stagger-3">
            {lang === "es" ? "Desde" : "From"} £{minPrice}
          </p>
        )}
      </div>
    </section>
  );
}
