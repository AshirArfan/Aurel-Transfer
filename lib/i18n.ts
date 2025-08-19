export const dict: Record<string, Record<string, string>> = {
  en: {
    hero_tag: "Luxury Worldwide Chauffeur Service",
    hero_h1: "Arrive In Excellence",
    hero_sub:
      "Seamless airport & city transfers, hand‑picked chauffeurs, and a meticulously maintained premium fleet at your command.",
    cta_book: "Book a Ride",
    cta_quote: "Get a Quote",
    services_title: "Service Categories",
    fleet_preview_title: "Featured Fleet",
    coverage_title: "Global Coverage & Popular Routes",
    rating_label: "Client Rated",
    partners_title: "Trusted By Teams & Brands",
    secondary_cta_events: "Explore Events",
    secondary_cta_corporate: "Corporate Programs",
  },
  es: {
    hero_tag: "Servicio Global de Chauffeur de Lujo",
    hero_h1: "Llegue con Excelencia",
    hero_sub:
      "Traslados aeroportuarios y urbanos sin fricciones, chóferes seleccionados y una flota premium impecablemente mantenida.",
    cta_book: "Reservar",
    cta_quote: "Obtener Precio",
    services_title: "Categorías de Servicio",
    fleet_preview_title: "Flota Destacada",
    coverage_title: "Cobertura Global y Rutas Populares",
    rating_label: "Valorado por Clientes",
    partners_title: "Con la Confianza de Equipos y Marcas",
    secondary_cta_events: "Eventos",
    secondary_cta_corporate: "Programas Corporativos",
  },
};

export function t(lang: string, key: string): string {
  const d = dict[lang as keyof typeof dict] || dict.en;
  return d[key] || key;
}
