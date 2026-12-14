import type { Metadata } from "next";

import { CrossLinks } from "@/components/cross-links";
import { Hero } from "@/components/hero";
import { pageMetadata } from "@/lib/metadata";
import { pages } from "@/lib/site";

export const metadata: Metadata = pageMetadata(pages.home);

export default function Home() {
  return (
    <main id="top" className="flex-1">
      <Hero />
      <CrossLinks
        heading="Where to go next"
        links={[
          {
            href: pages.why.path,
            label: "Why cybersecurity programs fail",
            body: "The terrain attackers actually use, and the figures that sit behind the climb.",
          },
          {
            href: pages.services.path,
            label: "Our security services",
            body: "Fractional leadership first. Focused work when it belongs on the route.",
          },
          {
            href: pages.about.path,
            label: "Who this relationship is for",
            body: "Organizations that need senior judgment, and what changes when someone owns the program.",
          },
          {
            href: pages.contact.path,
            label: "Request a conversation",
            body: "A short note is enough. Tell us what you are trying to protect.",
          },
        ]}
      />
    </main>
  );
}
