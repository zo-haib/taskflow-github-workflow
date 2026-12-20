import { ArrowRight, ListChecks } from "lucide-react";
import { siteConfig } from "@/constants/site";

export default function Home() {
  return (
    <>
      <header className="border-b border-border">
        <div className="mx-auto flex h-16 w-full max-w-5xl items-center px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-lg bg-brand text-brand-foreground">
              <ListChecks className="size-5" aria-hidden="true" />
            </span>
            <span className="text-lg font-semibold tracking-tight">
              {siteConfig.name}
            </span>
          </div>
        </div>
      </header>

      <main className="flex flex-1 items-center">
        <section className="mx-auto w-full max-w-3xl px-4 py-16 text-center sm:px-6 sm:py-24 lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Welcome to {siteConfig.name}
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-pretty text-muted sm:text-lg sm:leading-8">
            {siteConfig.description}
          </p>
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand px-6 text-base font-medium text-brand-foreground transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              Get Started
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      </main>
    </>
  );
}
