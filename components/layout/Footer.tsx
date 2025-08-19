import Link from "next/link";

const footerNav = {
  Services: [
    { href: "/services", label: "All Services" },
    { href: "/services#weddings", label: "Weddings" },
    { href: "/services#airport", label: "Airport" },
    { href: "/services#events", label: "Events" },
  ],
  Company: [
    { href: "/corporate", label: "Corporate" },
    { href: "/fleet", label: "Fleet" },
    { href: "/cities", label: "Cities" },
  ],
  Support: [
    { href: "/faq", label: "FAQ" },
    { href: "/book", label: "Book" },
    { href: "/quote", label: "Get a Quote" },
  ],
};

export function Footer() {
  return (
    <footer className="mt-24 border-t border-brand-medium-gray/30 bg-brand-charcoal/60 backdrop-blur">
      <div className="container-custom py-16 grid gap-12 md:grid-cols-5">
        <div className="md:col-span-2 space-y-4 max-w-sm">
          <h3 className="text-xl font-semibold tracking-tight">
            Aurel Transfers
          </h3>
          <p className="text-sm text-brand-light-gray leading-relaxed space-y-1">
            Premium European chauffeur journeys focused on Spain (Madrid &
            Barcelona) with intercity coverage and corporate/event logistics.
          </p>
          <div className="text-xs text-brand-medium-gray space-y-1 pt-2">
            <p>
              <span className="font-semibold text-brand-light-gray">
                Spain HQ:
              </span>{" "}
              +34 91 123 45 67 · hola@aureltransfers.com
            </p>
            <p className="text-[11px]">
              Barcelona Ops: +34 93 234 56 78 · barcelona@aureltransfers.com
            </p>
          </div>
          <p className="text-[11px] text-brand-medium-gray">
            © {new Date().getFullYear()} Aurel Transfers. All rights reserved.
          </p>
        </div>
        {Object.entries(footerNav).map(([group, links]) => (
          <div key={group} className="space-y-4">
            <h4 className="text-sm font-semibold tracking-wide uppercase text-brand-medium-gray">
              {group}
            </h4>
            <ul className="space-y-2 text-sm">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-brand-light-gray hover:text-electric-blue transition"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
}
