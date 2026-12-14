import type { Metadata } from "next";

import { CrossLinks } from "@/components/cross-links";
import { WhyItMatters } from "@/components/why-it-matters";
import { pageMetadata } from "@/lib/metadata";
import { pages } from "@/lib/site";

export const metadata: Metadata = pageMetadata(pages.why);

export default function WhyPage() {
  return (
    <main className="flex-1">
      <WhyItMatters featured />
      <CrossLinks
        heading="What to do with this"
        links={[
          {
            href: pages.services.path,
            label: "Our security services",
            body: "See how fractional leadership and focused work change the terrain.",
          },
          {
            href: pages.contact.path,
            label: "Request a conversation",
            body: "Tell us what you are trying to protect and we will propose a next step.",
          },
        ]}
      />
    </main>
  );
}
