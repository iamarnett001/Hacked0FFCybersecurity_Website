import { site } from "@/lib/site";

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.legalName,
    url: `https://${site.domain}`,
    logo: `https://${site.domain}/icon.svg`,
    email: site.email,
    contactPoint: {
      "@type": "ContactPoint",
      email: site.email,
      contactType: "customer service",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
