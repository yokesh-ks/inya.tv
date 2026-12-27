import { site } from "@/config/site";

/** Structured data for the brand. Every page points at the same ids. */
export const organizationId = `${site.url}/#organization`;
export const websiteId = `${site.url}/#website`;

export const organization = {
  "@type": "Organization",
  "@id": organizationId,
  name: site.name,
  alternateName: site.otherNames,
  url: `${site.url}/`,
  logo: new URL(site.logo, site.url).href,
  description: site.description,
  sameAs: site.profiles,
  founder: { "@type": "Person", name: site.maker.name, url: site.maker.url, sameAs: site.maker.profiles },
};

export const website = {
  "@type": "WebSite",
  "@id": websiteId,
  name: site.name,
  alternateName: site.otherNames,
  url: `${site.url}/`,
  description: site.description,
  publisher: { "@id": organizationId },
};
