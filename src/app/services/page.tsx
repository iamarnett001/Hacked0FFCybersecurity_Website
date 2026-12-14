import type { Metadata } from "next";

import { CrossLinks } from "@/components/cross-links";
import { Services } from "@/components/services";
import { pageMetadata } from "@/lib/metadata";
import { pages } from "@/lib/site";

export const metadata: Metadata = pageMetadata(pages.services);

export default function ServicesPage() {
  return (
    <main className="flex-1">
      <Services featured />
      <CrossLinks
        heading="Related reading"
        links={[
          {
            href: pages.why.path,
            label: "Why cybersecurity programs fail",
            body: "Why tools without ownership are not a program, and what the figures show.",
          },
          {
            href: pages.about.path,
            label: "Who this relationship is for",
            body: "The organizations this work is built for, and what changes for them.",
          },
        ]}
      />
    </main>
  );
}
