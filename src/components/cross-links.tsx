import Link from "next/link";

export function CrossLinks({
  heading,
  links,
}: {
  heading: string;
  links: { href: string; label: string; body: string }[];
}) {
  return (
    <section className="border-t border-border bg-secondary/60">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <h2 className="font-heading text-3xl leading-tight font-medium tracking-tight sm:text-4xl">
          {heading}
        </h2>
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="block border border-border bg-background p-6 transition-colors hover:border-foreground/30 md:p-7"
              >
                <p className="font-heading text-xl font-medium text-foreground">
                  {link.label}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {link.body}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
