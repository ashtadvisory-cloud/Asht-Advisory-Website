import { CONTACT_INFO } from "@/constants/contact";
import { SERVICES } from "@/constants/services";
import { SEO_CONFIG } from "@/constants/seo";
import { SITE_CONFIG } from "@/constants/site";
import { absoluteUrl, BASE_URL } from "@/lib/seo";
import { stripPlaceholderBrackets } from "@/lib/utils";

export function JsonLd() {
  const business = {
    "@type": "AccountingService",
    name: SITE_CONFIG.name,
    alternateName: SITE_CONFIG.brandText,
    description: SEO_CONFIG.description,
    url: BASE_URL,
    logo: SITE_CONFIG.logoPath ? absoluteUrl(SITE_CONFIG.logoPath) : undefined,
    image: SITE_CONFIG.logoPath ? absoluteUrl(SITE_CONFIG.logoPath) : undefined,
    telephone: CONTACT_INFO.phoneHref.replace("tel:", ""),
    email: stripPlaceholderBrackets(CONTACT_INFO.email),
    address: CONTACT_INFO.addresses.map(({ street, locality, region, postalCode }) => ({
      "@type": "PostalAddress",
      streetAddress: street,
      addressLocality: locality,
      addressRegion: region,
      postalCode,
      addressCountry: "IN",
    })),
    knowsAbout: SERVICES.map((service) => service.name),
  };

  // WebSite.name tells search engines which site name to show above the result.
  const website = {
    "@type": "WebSite",
    name: SITE_CONFIG.name,
    alternateName: SITE_CONFIG.brandText,
    url: BASE_URL,
  };

  const data = { "@context": "https://schema.org", "@graph": [business, website] };

  return (
    <script
      type="application/ld+json"
      // Escaping "<" prevents any value from closing the script element early.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
