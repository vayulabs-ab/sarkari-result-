import Link from "next/link";
import { siteUrl } from "@/lib/site-config";

export interface BreadcrumbItem {
  label: string;
  href?: string; // unprefixed path; omitted for the current (last) page
}

/** Visual breadcrumb trail. Pair with `breadcrumbJsonLd` for the matching structured data. */
export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs text-ink-muted">
      <ol className="flex flex-wrap items-center gap-1">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-1">
            {i > 0 && <span aria-hidden>/</span>}
            {item.href ? (
              <Link href={item.href} className="hover:text-primary-dark hover:underline">
                {item.label}
              </Link>
            ) : (
              <span className="text-ink" aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** `items` must carry absolute, already-localized hrefs for the JSON-LD variant. */
export function breadcrumbJsonLd(items: { label: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      item: siteUrl(item.href),
    })),
  };
}
