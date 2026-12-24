// Prints the pubDate for the next article: 8 AM India time on the day after the
// latest article, counting drafts and upcoming ones. If that has already
// passed, it is the next 8 AM still to come. Run from the repo root:
//   node .agents/skills/web-article/scripts/next-date.mjs [--skip <slug>]
// --skip leaves out the article that is being given a new date.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const DAY = 24 * 60 * 60 * 1000;
const INDIA = 5.5 * 60 * 60 * 1000;

/** The calendar day in India, as UTC midnight of the same date. */
const indiaDay = (time) => Math.floor((time + INDIA) / DAY) * DAY;
const eightAm = (day) => day + 8 * 60 * 60 * 1000 - INDIA;

export function nextDate(pubDates, now = Date.now()) {
  const today = indiaDay(now);
  const soonest = eightAm(today) > now ? today : today + DAY;
  const day = Math.max(soonest, ...pubDates.map((date) => indiaDay(date) + DAY));
  return `${new Date(day).toISOString().slice(0, 10)}T08:00:00+05:30`;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const dir = "apps/web/src/content/articles";
  const at = process.argv.indexOf("--skip");
  const skip = at > 0 ? process.argv[at + 1] : undefined;
  const dates = readdirSync(dir)
    .filter((name) => /\.mdx?$/.test(name) && name.replace(/\.mdx?$/, "") !== skip)
    .map((name) => {
      const value = readFileSync(join(dir, name), "utf8").match(/^pubDate:\s*["']?([^"'\s]+)/m)?.[1];
      const time = Date.parse(value);
      if (Number.isNaN(time)) throw new Error(`${name} has no readable pubDate`);
      return time;
    });
  console.log(nextDate(dates));
}
