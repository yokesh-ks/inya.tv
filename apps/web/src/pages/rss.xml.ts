import rss from "@astrojs/rss";
import { site } from "@/config/site";
import { articlePath, getArticles } from "@/lib/articles";

export async function GET() {
  const articles = await getArticles();
  return rss({
    title: site.name,
    description: site.description,
    site: `${site.url}/`,
    items: articles.map((article) => ({
      title: article.data.title,
      description: article.data.description,
      pubDate: article.data.pubDate,
      link: articlePath(article),
    })),
  });
}
