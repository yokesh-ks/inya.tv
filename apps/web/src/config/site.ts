const instagram = {
  handle: "@inya.tv",
  url: "https://www.instagram.com/inya.tv/",
};

/**
 * Empty at the root of the old subdomain. Set SITE_BASE=/inyatv to build for
 * www.ingeniousclan.com/inyatv.
 */
export const base = (process.env.SITE_BASE ?? "").replace(/\/+$/, "");

/** A root-relative path, under the base the site is served from. */
export const withBase = (path: string) => `${base}${path}`;

export const site = {
  /** The one place the domain is set. Canonical links, sitemap and RSS all use it. */
  url: base ? `https://www.ingeniousclan.com${base}` : "https://inya.tv.ingeniousclan.com",
  name: "inya.tv",
  /** Other ways people write the name, so search engines match them too. */
  otherNames: ["Inya TV", "inyatv", "@inya.tv"],
  /** For search engines. The logo on the pages is src/assets/logo.svg. */
  logo: "/icon-512.png",
  title: "inya.tv: short 3D reels about how tech really works",
  description:
    "Short 3D reels about how tech really works, one problem at a time. Watch on Instagram or read the story behind each reel.",
  instagram,
  /** inya.tv's own profiles. Add Threads, X or YouTube here once they exist. */
  profiles: [instagram.url],
  maker: {
    name: "Yokesh",
    url: "https://www.yokesh.in/",
    profiles: ["https://github.com/yokesh-ks"],
  },
  /** Keep the www in these: the address without it returns an error. */
  company: { name: "Ingenious Clan", url: "https://www.ingeniousclan.com/" },
  legal: [
    { label: "Privacy Policy", url: "https://www.ingeniousclan.com/privacy" },
    { label: "Terms of Service", url: "https://www.ingeniousclan.com/terms" },
  ],
};
