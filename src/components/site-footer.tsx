import Link from "next/link";

import { Mark } from "@/components/mark";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 md:flex-row md:items-end md:justify-between">
        <div className="max-w-md space-y-4">
          <div className="flex items-center gap-3">
            <Mark variant="onDark" className="h-9 w-16" />
            <p className="font-heading text-xl tracking-tight sm:text-2xl">{site.legalName}</p>
          </div>
          <p className="text-sm leading-relaxed text-primary-foreground/70">
            {site.tagline}
          </p>
        </div>
        <nav className="space-y-2 text-sm" aria-label="Footer">
          <Link
            href="/why"
            className="block text-primary-foreground/80 underline-offset-4 hover:text-primary-foreground hover:underline"
          >
            Why cybersecurity programs fail
          </Link>
          <Link
            href="/services"
            className="block text-primary-foreground/80 underline-offset-4 hover:text-primary-foreground hover:underline"
          >
            Our security services
          </Link>
          <Link
            href="/about"
            className="block text-primary-foreground/80 underline-offset-4 hover:text-primary-foreground hover:underline"
          >
            Who this relationship is for
          </Link>
          <Link
            href="/contact"
            className="block text-primary-foreground/80 underline-offset-4 hover:text-primary-foreground hover:underline"
          >
            Request a conversation
          </Link>
          <Link
            href="/overview"
            className="block text-primary-foreground/80 underline-offset-4 hover:text-primary-foreground hover:underline"
          >
            Cybersecurity Overview
          </Link>
          <a
            href={`mailto:${site.email}`}
            className="block text-primary-foreground underline-offset-4 hover:underline"
          >
            {site.email}
          </a>
          <p className="text-primary-foreground/60">
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
        </nav>
      </div>
    </footer>
  );
}
