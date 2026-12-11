// Pre-builds the responsive AVIF variants the custom image loader (lib/imageLoader.ts) points at.
// Run after `next build` (output: "export" -> ./out). Sources: image files in public/, plus generated
// pictures that only exist in out/ (the blog and work share cards used as post covers).
// Variants are cached in .cache/img keyed by source mtime+size+width+quality, so reruns only encode what changed.
import sharp from "sharp";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, statSync, copyFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative, extname } from "node:path";

const WIDTHS = [128, 200, 256, 384, 640, 828, 1200, 1920]; // images.imageSizes + deviceSizes in next.config
const QUALITIES = [75, 85]; // next/image quality; AVIF is encoded 33 lower, which matches the file sizes Vercel served (measured 11 Dec 2026)
const OUT = "out";
const CACHE = ".cache/img";
const WORKERS = Number(process.env.IMG_WORKERS || 3);
sharp.concurrency(Number(process.env.SHARP_THREADS || 2));
sharp.cache(false);

function* walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else yield p;
  }
}

const sources = []; // { file, url }
for (const f of walk("public")) {
  if (/\.(jpe?g|png|webp)$/i.test(f)) sources.push({ file: f, url: "/" + relative("public", f).split("\\").join("/") });
}
for (const f of walk(OUT)) {
  const url = "/" + relative(OUT, f).split("\\").join("/");
  if (/^\/(blog|work)\/[^/]+\/opengraph-image$/.test(url)) sources.push({ file: f, url });
}

const jobs = [];
for (const s of sources) {
  const st = statSync(s.file);
  const meta = await sharp(s.file, { failOn: "none" }).metadata().catch((e) => {
    console.warn(`skip (unreadable): ${s.url}: ${e.message.split("\n")[0]}`);
    return {};
  });
  if (!meta.width) continue;
  const srcW = meta.width || 0;
  const made = new Map(); // effective width+quality -> first job's target, so duplicates are copied not re-encoded
  for (const q of QUALITIES) {
    for (const w of WIDTHS) {
      const eff = srcW ? Math.min(w, srcW) : w;
      const target = join(OUT, "_i", `w${w}q${q}`, s.url.slice(1) + ".avif");
      const key = `${eff}:${q}`;
      jobs.push({ s, st, w, q, eff, target, key, first: !made.has(key) });
      if (!made.has(key)) made.set(key, target);
    }
  }
  // link duplicates to the first encode of the same size
  for (const j of jobs.filter((j) => j.s === s)) j.dupOf = made.get(j.key);
}

let done = 0, encoded = 0, cached = 0, bytes = 0, failed = [];
const queue = jobs.filter((j) => j.first);
const dups = jobs.filter((j) => !j.first);

async function run(j) {
  const id = createHash("sha1").update(`${j.s.url}|${j.st.mtimeMs}|${j.st.size}|${j.eff}|${j.q}|vercel`).digest("hex");
  const c = join(CACHE, id.slice(0, 2), id + ".avif");
  mkdirSync(dirname(j.target), { recursive: true });
  if (existsSync(c)) { copyFileSync(c, j.target); cached++; }
  else {
    try {
      mkdirSync(dirname(c), { recursive: true });
      await sharp(j.s.file, { failOn: "none" }).rotate().resize({ width: j.eff, withoutEnlargement: true }).avif({ quality: j.q - 33, effort: 4 }).toFile(c);
      copyFileSync(c, j.target); encoded++;
    } catch (e) { failed.push(`${j.s.url} w${j.w} q${j.q}: ${e.message}`); return; }
  }
  bytes += statSync(j.target).size;
  if (++done % 200 === 0) console.log(`  ${done}/${queue.length} (encoded ${encoded}, cached ${cached})`);
}
await Promise.all(Array.from({ length: WORKERS }, async () => { while (queue.length) await run(queue.shift()); }));
for (const j of dups) if (existsSync(j.dupOf)) { mkdirSync(dirname(j.target), { recursive: true }); copyFileSync(j.dupOf, j.target); }

console.log(`images: ${sources.length} sources, ${jobs.length} variants (${done} unique: ${encoded} encoded, ${cached} cached), ${(bytes / 1048576).toFixed(0)} MB unique`);
if (failed.length) { console.error("FAILED:\n" + failed.join("\n")); process.exit(1); }
