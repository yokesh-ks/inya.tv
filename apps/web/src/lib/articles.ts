import { getCollection, type CollectionEntry } from "astro:content";
import { site, withBase } from "@/config/site";

/**
 * Published articles, newest first. The site is static, so "published" means
 * pubDate had passed when the site was built. `npm run dev` also shows drafts
 * and upcoming articles.
 */
export async function getArticles() {
  const articles = await getCollection(
    "articles",
    ({ data }) => import.meta.env.DEV ||
      (!data.draft && data.pubDate.valueOf() <= Date.now()),
  );
  return articles.sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
}

export function articlePath(article: CollectionEntry<"articles">) {
  return withBase(`/articles/${article.id}/`);
}

/** Links to the reel once `reelUrl` is set, and to the profile until then. */
export function reelLink(article: CollectionEntry<"articles">) {
  const { reelUrl } = article.data;
  return reelUrl
    ? { href: reelUrl, label: "Watch the reel on Instagram" }
    : { href: site.instagram.url, label: "See our reels on Instagram" };
}
