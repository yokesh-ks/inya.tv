import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { sceneNames } from "./components/scenes/names";

const articles = defineCollection({
  loader: glob({ base: "./src/content/articles", pattern: "**/*.{md,mdx}" }),
  schema: z.object({
    /** The question, as the heading on the page. */
    title: z.string(),
    /** The search phrase version of the title, for the browser tab and Google. */
    seoTitle: z.string().max(60).optional(),
    /** Shown in Google results and link previews. */
    description: z.string().max(160),
    /** The short answer, shown right under the heading. */
    answer: z.string(),
    /** The reel's opening line. It is the home page headline while this is the newest article. */
    hook: z.string().max(90),
    /** When the reel goes out, with the India offset: 2026-12-26T08:00:00+05:30 */
    pubDate: z.coerce.date(),
    factsChecked: z.coerce.date(),
    /** The reel's own Instagram link. Leave out until it is posted. */
    reelUrl: z.url().optional(),
    /** Cartoon for the home page and beside the text. */
    scene: z.enum(sceneNames),
    /** 1200x630 link preview picture in public/. */
    ogImage: z.string().startsWith("/").optional(),
    sources: z
      .array(z.object({ title: z.string(), publisher: z.string(), url: z.url() }))
      .min(1),
    draft: z.boolean().default(false),
  }),
});

export const collections = { articles };
