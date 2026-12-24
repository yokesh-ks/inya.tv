import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { site } from "@/config/site";
import { articlePath, getArticles } from "@/lib/articles";

export async function GET(context: APIContext) {
  const articles = await getArticles();
  return rss({
    title: site.name,
    description: site.description,
    site: context.site!,
    items: articles.map((article) => ({
      title: article.data.title,
      description: article.data.description,
      pubDate: article.data.pubDate,
      link: articlePath(article),
    })),
  });
}
