import { site } from "@/config/site";

/**
 * Attributes for an <a>. A link to another website gets UTM tags, so that site
 * can tell the visit came from here, and opens in a new tab. Anything else is
 * returned unchanged, including mailto: and tel: links. Our own profiles get no
 * tags, so every link points at the one address search engines index.
 */
export function linkProps(href: string) {
  const url = new URL(href, site.url);
  if (!/^https?:$/.test(url.protocol) || url.origin === new URL(site.url).origin) {
    return { href };
  }
  if (!site.profiles.includes(url.href)) {
    url.searchParams.set("utm_source", site.name);
    url.searchParams.set("utm_medium", "referral");
  }
  return { href: url.href, target: "_blank", rel: "noopener" };
}
