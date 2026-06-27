import { Globe2 } from "lucide-react";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <section className="w-full max-w-2xl space-y-6">
        <div className="flex size-11 items-center justify-center rounded-lg border bg-card">
          <Globe2 className="size-5" aria-hidden="true" />
        </div>

        <div className="space-y-3">
          <p className="text-sm font-medium text-muted-foreground">
            Atlas is starting here.
          </p>
          <h1 className="text-4xl font-semibold tracking-normal text-balance">
            What happened overnight in global macro markets?
          </h1>
          <p className="max-w-xl text-base leading-7 text-muted-foreground">
            This project is initialized as a clean Next.js application. Features
            will be added deliberately as the product and learning plan become
            clearer.
          </p>
        </div>
      </section>
    </main>
  );
}
