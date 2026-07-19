import { CalendarClock, Globe2 } from "lucide-react";

import { MarketSection } from "@/components/market-section";
import {
  briefingMeta,
  briefingPoints,
  marketSections,
} from "@/data/market-snapshot";

export default function Home() {
  return (
    <main className="min-h-screen bg-muted/30 px-5 py-6 sm:px-8 lg:px-10">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
        <header className="rounded-lg border bg-card p-5 shadow-sm">
          <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-lg border bg-background">
                  <Globe2 className="size-5" aria-hidden="true" />
                </div>
                <p className="text-sm font-medium text-muted-foreground">
                  Global Macro
                </p>
              </div>

              <div className="space-y-2">
                <h1 className="text-3xl font-semibold tracking-normal text-balance">
                  {briefingMeta.title}
                </h1>
                <p className="max-w-3xl text-base leading-7 text-muted-foreground">
                  {briefingMeta.question}
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 rounded-md border bg-background px-3 py-2 text-sm text-muted-foreground">
              <CalendarClock className="size-4" aria-hidden="true" />
              {briefingMeta.timestamp}
            </div>
          </div>
        </header>

        <section className="grid gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(320px,0.8fr)]">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {marketSections.map((section) => (
              <MarketSection key={section.title} section={section} />
            ))}
          </div>

          <aside className="rounded-lg border bg-card p-5 shadow-sm">
            <div className="space-y-1">
              <h2 className="text-base font-semibold">Overnight Summary</h2>
              <p className="text-sm leading-6 text-muted-foreground">
                Cross-asset read-throughs from the sample snapshot.
              </p>
            </div>

            <div className="mt-5 space-y-4">
              {briefingPoints.map((point) => (
                <div
                  key={point.label}
                  className="border-t pt-4 first:border-t-0 first:pt-0"
                >
                  <p className="text-xs font-semibold uppercase tracking-normal text-muted-foreground">
                    {point.label}
                  </p>
                  <p className="mt-1 text-sm leading-6">{point.text}</p>
                </div>
              ))}
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}
