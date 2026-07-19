import { ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react";

import type {
  MarketItem,
  MarketMoveDirection,
  MarketSection as MarketSectionData,
} from "@/data/market-snapshot";
import { cn } from "@/lib/utils";

type MarketSectionProps = {
  section: MarketSectionData;
};

const directionStyles: Record<MarketMoveDirection, string> = {
  up: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  down: "bg-red-50 text-red-700 ring-red-200",
  flat: "bg-muted text-muted-foreground ring-border",
};

function DirectionIcon({ direction }: { direction: MarketMoveDirection }) {
  if (direction === "up") {
    return <ArrowUpRight className="size-3.5" aria-hidden="true" />;
  }

  if (direction === "down") {
    return <ArrowDownRight className="size-3.5" aria-hidden="true" />;
  }

  return <ArrowRight className="size-3.5" aria-hidden="true" />;
}

function MarketRow({ item }: { item: MarketItem }) {
  return (
    <li className="grid grid-cols-[1fr_auto_auto] items-center gap-3 border-t py-3 first:border-t-0">
      <div className="min-w-0">
        <p className="truncate text-sm font-medium">{item.name}</p>
        {item.note ? (
          <p className="truncate text-xs text-muted-foreground">{item.note}</p>
        ) : null}
      </div>

      <p className="text-right text-sm tabular-nums text-muted-foreground">
        {item.level}
      </p>

      <p
        className={cn(
          "inline-flex min-w-20 items-center justify-end gap-1 rounded-md px-2 py-1 text-sm font-medium tabular-nums ring-1",
          directionStyles[item.direction],
        )}
      >
        <DirectionIcon direction={item.direction} />
        {item.change}
      </p>
    </li>
  );
}

export function MarketSection({ section }: MarketSectionProps) {
  return (
    <section className="rounded-lg border bg-card p-4 shadow-sm">
      <div className="space-y-1">
        <h2 className="text-base font-semibold">{section.title}</h2>
        <p className="text-sm leading-6 text-muted-foreground">
          {section.description}
        </p>
      </div>

      <ul className="mt-4">
        {section.items.map((item) => (
          <MarketRow key={item.name} item={item} />
        ))}
      </ul>
    </section>
  );
}
