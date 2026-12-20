import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import type { ShoppingRecommendation } from "@/lib/shopping/bathroom-recommendations";

export function ResultShoppingRecommendations({ items }: { items: readonly ShoppingRecommendation[] }) {
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="shopping-recommendations" className="mt-12 border-t border-[var(--line)] pt-8">
      <h2 id="shopping-recommendations" className="text-3xl">Shop a similar look</h2>
      <p className="mt-3 max-w-2xl leading-7 text-[var(--muted)]">
        Explore similar finishes and fixtures from US retailers. Confirm measurements and compatibility before buying. Each retailer lists current pricing and availability.
      </p>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.url} className="surface flex min-w-0 flex-col p-5">
            <p className="text-xs font-bold text-[var(--accent)]">{item.category}</p>
            <h3 className="mt-2 text-base font-bold">{item.title}</h3>
            <p className="mb-4 mt-2 text-sm leading-6 text-[var(--muted)]">{item.reason}</p>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${item.title} at ${item.retailer} (opens in a new tab)`}
              className="focus-ring mt-auto inline-flex min-h-11 w-fit items-center gap-2 rounded-lg border border-[var(--line)] px-3 text-sm font-bold text-[var(--accent)] hover:border-[var(--accent)]"
            >
              View at {item.retailer}
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
