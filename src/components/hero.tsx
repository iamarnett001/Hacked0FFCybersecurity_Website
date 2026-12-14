import Link from "next/link";

import { Mark } from "@/components/mark";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-28 lg:py-32">
        {/* Right edge matches The Brief. Positioned in this content shell, not the viewport. */}
        <Mark
          variant="wash"
          className="pointer-events-none absolute top-16 right-6 h-[12rem] w-[24rem] sm:top-20 sm:h-[14rem] sm:w-[28rem] lg:h-[16rem] lg:w-[32rem]"
        />
        <div className="relative grid gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)] lg:items-end">
          <div className="space-y-8">
            <div className="space-y-3">
              <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-accent">
                Fractional cybersecurity leadership
              </p>
              <p className="text-sm text-primary-foreground/70">
                For organizations that need a senior counterpart. Not another product
              </p>
            </div>
            <h1 className="font-heading text-4xl leading-[1.12] font-medium tracking-tight text-balance sm:text-5xl lg:text-6xl">
              {site.tagline}
            </h1>
            <p className="max-w-xl text-base leading-relaxed whitespace-pre-wrap text-primary-foreground/75 sm:text-lg">
              {site.positioning}
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/contact"
                className="inline-flex h-11 items-center justify-center rounded-md bg-primary-foreground px-5 text-sm font-medium text-primary transition-colors hover:bg-primary-foreground/90"
              >
                Request a conversation
              </Link>
              <Link
                href="/services"
                className="inline-flex h-11 items-center justify-center rounded-md border border-primary-foreground/80 bg-transparent px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-foreground/10"
              >
                See how we work
              </Link>
            </div>
          </div>
          <aside className="border border-primary-foreground/15 bg-primary-foreground/5 p-6 backdrop-blur-sm md:p-8">
            <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-accent">
              The brief
            </p>
            <p className="mt-4 font-heading text-2xl leading-snug text-primary-foreground">
              The view is the program you can finally see. The climb is how you get there.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-primary-foreground/70">
              Organizations of every size face the same sophisticated attacks.
              What changes the climb and how good the view is depends on the
              routes you take. Having a guide you trust who has been there before
              makes all the difference.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
