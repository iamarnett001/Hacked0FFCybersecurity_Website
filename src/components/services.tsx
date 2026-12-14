import { leadership, services } from "@/lib/site";

export function Services({ featured = false }: { featured?: boolean }) {
  const Title = featured ? "h1" : "h2";
  const Subtitle = featured ? "h2" : "h3";

  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <div className="max-w-2xl">
          <p className="text-[11px] font-medium tracking-[0.28em] uppercase text-muted-foreground">
            How we work
          </p>
          <Title className="mt-4 font-heading text-3xl leading-tight font-medium tracking-tight sm:text-4xl">
            Fractional leadership first. Focused work when it belongs.
          </Title>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            Retain a senior cybersecurity counterpart who has already walked
            this terrain. We can take the full climb with you or only the parts
            you need.
          </p>
        </div>

        <article className="mt-14 border border-border bg-secondary/50 p-8 md:p-10">
          <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-muted-foreground">
            Primary offering
          </p>
          <Subtitle className="mt-3 font-heading text-3xl font-medium tracking-tight">
            {leadership.title}
          </Subtitle>
          <p className="mt-2 text-sm font-medium text-foreground/80">
            {leadership.offer}
          </p>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            {leadership.promise}
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            {leadership.outcomes.map((outcome) => (
              <li
                key={outcome}
                className="flex gap-3 text-sm leading-relaxed text-foreground"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
                />
                {outcome}
              </li>
            ))}
          </ul>
        </article>

        <ol className="mt-4 space-y-0 divide-y divide-border border-y border-border">
          {services.map((service) => (
            <li
              key={service.number}
              className="grid gap-8 py-10 lg:grid-cols-[8rem_minmax(0,1fr)_minmax(0,1fr)] lg:gap-12"
            >
              <p className="font-heading text-3xl text-accent-foreground/70">
                {service.number}
              </p>
              <div>
                <Subtitle className="font-heading text-2xl font-medium tracking-tight">
                  {service.title}
                </Subtitle>
                <p className="mt-2 text-sm font-medium text-foreground/80">
                  {service.offer}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {service.promise}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-muted-foreground">
                  What you walk away with
                </p>
                <ul className="mt-4 space-y-3">
                  {service.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex gap-3 text-sm leading-relaxed text-foreground"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
                      />
                      {outcome}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
