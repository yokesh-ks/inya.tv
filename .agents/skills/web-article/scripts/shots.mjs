// Takes an article's pictures from the local site. Run from the repo root:
//   node .agents/skills/web-article/scripts/shots.mjs <article-slug> <review-folder>
// Writes the 1200x630 link preview to apps/web/public/og/<slug>.png, and the
// article as a wide screen and a phone show it to the review folder.
// Set CHROME to use a particular browser.
import { execFile, spawn } from "node:child_process";
import { existsSync, globSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { promisify } from "node:util";

const [slug, review] = process.argv.slice(2);
if (!slug || !review) throw new Error("Usage: shots.mjs <article-slug> <review-folder>");
const web = resolve("apps/web");
if (!globSync(`${web}/src/content/articles/${slug}.{md,mdx}`).length) throw new Error(`No article called ${slug}`);

// The video pipeline (HyperFrames) already keeps a headless Chrome here.
const chrome = [
  process.env.CHROME,
  ...globSync(join(homedir(), ".cache/{hyperframes/chrome,puppeteer}/chrome-headless-shell/*/*/chrome-headless-shell")),
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
].find((path) => path && existsSync(path));
if (!chrome) throw new Error("No Chrome found. Run a HyperFrames snapshot once, or set CHROME.");

const profile = mkdtempSync(join(tmpdir(), "web-article-"));
// --ignore-lock starts a server of our own beside any that is already open. Without
// it, Astro moves the server to the background here and it outlives this script.
const server = spawn(process.execPath, ["node_modules/astro/bin/astro.mjs", "dev", "--port", "4390", "--ignore-lock"], {
  cwd: web,
  env: { ...process.env, NO_COLOR: "1", ASTRO_TELEMETRY_DISABLED: "1" },
});

/** The address Astro prints, since it moves to another port when 4390 is taken. */
const address = new Promise((done, fail) => {
  let output = "";
  const read = (chunk) => {
    output += chunk;
    const url = output.match(/http:\/\/localhost:\d+/)?.[0];
    if (url) done(url);
  };
  server.stdout.on("data", read);
  server.stderr.on("data", read);
  server.on("exit", () => fail(new Error(`The local site did not start:\n${output}`)));
  setTimeout(() => fail(new Error(`The local site took over a minute to start:\n${output}`)), 60_000).unref();
});

async function shoot(url, file, width, height) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  await promisify(execFile)(chrome, [
    "--headless",
    `--user-data-dir=${profile}`,
    "--no-first-run",
    "--hide-scrollbars",
    `--window-size=${width},${height}`,
    "--virtual-time-budget=8000",
    `--screenshot=${file}`,
    url,
  ], { timeout: 60_000 });
  const png = readFileSync(file);
  const size = `${png.readUInt32BE(16)}x${png.readUInt32BE(20)}`;
  if (size !== `${width}x${height}`) throw new Error(`${file} is ${size}, not ${width}x${height}`);
  console.log(`${file} (${size})`);
}

try {
  const site = await address;
  mkdirSync(resolve(review), { recursive: true });
  await shoot(`${site}/og/${slug}/`, join(web, "public/og", `${slug}.png`), 1200, 630);
  await shoot(`${site}/articles/${slug}/`, resolve(review, "wide.png"), 1280, 4200);
  await shoot(`${site}/articles/${slug}/`, resolve(review, "phone.png"), 500, 5200);
} finally {
  server.kill();
  rmSync(profile, { recursive: true, force: true });
}
