import type { Metadata } from "next";

import { Audience } from "@/components/audience";
import { CrossLinks } from "@/components/cross-links";
import { Outcomes } from "@/components/outcomes";
import { pageMetadata } from "@/lib/metadata";
import { pages } from "@/lib/site";

export const metadata: Metadata = pageMetadata(pages.about);

export default function AboutPage() {
  return (
    <main className="flex-1">
      <Audience featured />
      <Outcomes />
      <CrossLinks
        heading="Next steps"
        links={[
          {
            href: pages.services.path,
            label: "Our security services",
            body: "Fractional leadership, or only the work that belongs on your route.",
          },
          {
            href: pages.contact.path,
            label: "Request a conversation",
            body: "A focused conversation. Not a demo.",
          },
        ]}
      />
    </main>
  );
}
