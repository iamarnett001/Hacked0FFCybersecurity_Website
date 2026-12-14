import type { Metadata } from "next";

import { site } from "@/lib/site";

export function pageMetadata(page: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url =
    page.path === "/" ? `https://${site.domain}` : `https://${site.domain}${page.path}`;
  const title = `${page.title} | ${site.legalName}`;

  return {
    title,
    description: page.description,
    alternates: { canonical: page.path },
    openGraph: {
      title,
      description: page.description,
      url,
      type: "website",
    },
  };
}
