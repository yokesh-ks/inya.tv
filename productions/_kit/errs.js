// node _kit/errs.js <work dir>: serve video/ and print browser errors from the scene.
const http = require("http"), fs = require("fs"), path = require("path");
const root = path.resolve(process.argv[2], "video");
const { createRequire } = require("module");
let chromium;
for (const base of [process.cwd(), path.resolve(__dirname, "../.."), path.resolve(__dirname, "../../apps/web"), require("os").homedir() + "/.npm/_npx/9833c18b2d85bc59"]) {
  try { chromium = createRequire(base + "/x.js")("playwright").chromium; break; } catch {}
}
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split("?")[0])); fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { "content-type": f.endsWith(".html") ? "text/html" : f.endsWith(".js") ? "text/javascript" : "application/octet-stream" }); r.end(d); }); });
srv.listen(0, async () => {
  if (!chromium) { // no playwright: syntax-check the module scripts instead
    const m = [...html.matchAll(/<script type="module">([\s\S]*?)<\/script>/g)];
    m.forEach((s, i) => { fs.writeFileSync(path.join(require("os").tmpdir(), `scene${i}.mjs`), s[1]); try { require("child_process").execFileSync("node", ["--check", path.join(require("os").tmpdir(), `scene${i}.mjs`)], { stdio: "pipe" }); console.log("syntax ok", i); } catch (e) { console.log(String(e.stderr)); } });
    console.log("NO PLAYWRIGHT"); srv.close(); return;
  }
  const b = await chromium.launch({ channel: "chrome" }).catch(() => chromium.launch());
  const p = await b.newPage();
  p.on("pageerror", e => console.log("PAGEERROR", e.message));
  p.on("console", m => { if (m.type() === "error") console.log("CONSOLE", m.text()); });
  await p.goto(`http://localhost:${srv.address().port}/index.html`);
  await p.waitForTimeout(8000); await b.close(); srv.close();
});
