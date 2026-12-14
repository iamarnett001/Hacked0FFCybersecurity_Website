import type { Metadata } from "next";

import { ContactSection } from "@/components/contact-section";
import { CrossLinks } from "@/components/cross-links";
import { pageMetadata } from "@/lib/metadata";
import { pages } from "@/lib/site";

export const metadata: Metadata = pageMetadata(pages.contact);

export default function ContactPage() {
  return (
    <main className="flex-1">
      <ContactSection featured />
      <CrossLinks
        heading="Before you write"
        links={[
          {
            href: pages.services.path,
            label: "Our security services",
            body: "See how we work before you decide what to ask for.",
          },
          {
            href: pages.why.path,
            label: "Why cybersecurity programs fail",
            body: "The problem this conversation is meant to solve.",
          },
        ]}
      />
    </main>
  );
}
