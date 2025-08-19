import Link from "next/link";

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  if (!items.length) return null;
  return (
    <nav aria-label="Breadcrumb" className="text-xs mb-6">
      <ol className="flex flex-wrap items-center gap-1 text-brand-medium-gray">
        {items.map((c, i) => (
          <li key={i} className="flex items-center gap-1">
            {c.href && i < items.length - 1 ? (
              <Link
                href={c.href}
                className="hover:text-electric-blue transition"
              >
                {c.label}
              </Link>
            ) : (
              <span className="text-brand-light-gray">{c.label}</span>
            )}
            {i < items.length - 1 && <span className="opacity-50">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
