// Promote make.fun's make-your-own-bounty post — the entry program.
// Session: 4397508c-4fb9-4ae5-993f-3ad221b51094
//
// The entry is one post of mine on X: a quote of @makefunai's
// make-your-own-bounty post, posted on 26 November 2026, with a photo
// I made for it attached (the bounty-card image in this repository)
// and my play code for this bounty in its text
// (makefun-clipper-lentil-lumber). POST.json at the root names that
// post. The house
// reads the post on X itself and scores its replies, reposts and
// quotes; all this program does is hand the address over, copying
// POST.json into the output directory after a plain shape check.
//
// Runs on Node 22.18+, no dependencies, no network, deterministic.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

process.umask(0o022);

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "POST.json"), "utf8");

const data = JSON.parse(raw) as { url?: unknown };
if (!data || typeof data.url !== "string") {
  throw new Error("POST.json must be an object with a url string");
}
const clean = data.url.split(/[?#]/)[0];
if (!/^https:\/\/(x|twitter)\.com\/[^/]+\/status\/\d+$/.test(clean)) {
  throw new Error(`not an X post address: ${data.url}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POST.json"), raw, "utf8");
console.log(`copied the post address to /output/POST.json`);
