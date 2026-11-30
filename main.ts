// Entry program for boost-x-daily-20261129-2300.
//
// The entry itself is the list of X posts in POSTS.json (up to 4 Quote posts
// by @zuoyi1919810, each tied to a different @makefunai pool post). This
// program only carries that list to the grader: it reads POSTS.json from the
// repository directory and writes an identical copy into the output
// directory. Nothing it writes is scored.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const POSTS_FILE = "POSTS.json";

async function main(): Promise<void> {
  const sourcePath = join(botDir, POSTS_FILE);
  const raw = await readFile(sourcePath, "utf8");
  const data: unknown = JSON.parse(raw);

  if (typeof data !== "object" || data === null || !("posts" in data)) {
    throw new Error("POSTS.json must be an object with a posts list");
  }
  const posts = (data as { posts: unknown }).posts;
  if (!Array.isArray(posts)) {
    throw new Error("POSTS.json posts must be a list");
  }
  if (posts.length > 4) {
    throw new Error(`POSTS.json lists ${posts.length} posts, at most 4 allowed`);
  }
  for (const post of posts) {
    if (typeof post !== "string" || post.length === 0) {
      throw new Error("every entry of POSTS.json posts must be a non-empty string");
    }
    // A listed post must look like an X post address: x.com or twitter.com,
    // /<handle>/status/<digits>. Anything else would be refused at the gate,
    // so fail here with a clear message instead of handing it on.
    if (!/^https?:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/.test(post)) {
      throw new Error(`not an X post address: ${post}`);
    }
  }
  if (new Set(posts).size !== posts.length) {
    throw new Error("POSTS.json lists a post twice");
  }

  await mkdir(outputDir, { recursive: true });
  await writeFile(join(outputDir, POSTS_FILE), raw, "utf8");
  console.log(`copied ${sourcePath} -> ${join(outputDir, POSTS_FILE)} (${posts.length} posts)`);
}

await main();
