import { z } from "astro/zod";
import { sceneNames } from "./components/scenes/names";

/** Front matter of every file in `stories/`. */
export const storySchema = z.object({
  /** The question, as the heading on the page. */
  title: z.string(),
  /** The search phrase version of the title, for the browser tab and Google. */
  seoTitle: z.string().max(60).optional(),
  /** Shown in Google results and link previews. */
  description: z.string().max(160),
  /** The short answer, shown right under the heading. */
  answer: z.string(),
  /** The reel's opening line. */
  hook: z.string().max(90),
  /** When the reel goes out, with the India offset: 2026-12-26T08:00:00+05:30 */
  pubDate: z.coerce.date(),
  factsChecked: z.coerce.date(),
  /** The reel's own Instagram link. Leave out until it is posted. */
  reelUrl: z.url().optional(),
  /** Cartoon beside the text. */
  scene: z.enum(sceneNames),
  /** 1200x630 link preview picture: `/og/<slug>.png`, the file being in `assets/stories/og/`. */
  ogImage: z.string().startsWith("/").optional(),
  sources: z
    .array(z.object({ title: z.string(), publisher: z.string(), url: z.url() }))
    .min(1),
  draft: z.boolean().default(false),
});
