// Entry program for the make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261208-2000), Node 22, standard library only.
//
// The entry itself is the X post named in POSTS.json at the repository root.
// This program only copies POSTS.json to /output/POSTS.json and exits 0,
// which is all the bounty asks the program to do; nothing it writes is scored.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(BOT_DIR, 'POSTS.json');

// Fail loudly on a malformed list instead of handing in a broken entry:
// the file must be {"posts": [...]} with 1 to 4 X post addresses.
const parsed: unknown = JSON.parse(readFileSync(source, 'utf8'));
const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error('POSTS.json must name 1 to 4 posts');
  process.exit(1);
}
for (const post of posts) {
  if (typeof post !== 'string' || !/^https:\/\/(x|twitter)\.com\/[^/]+\/status\/\d+$/.test(post)) {
    console.error(`not an X post address: ${String(post)}`);
    process.exit(1);
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(source, join(OUTPUT_DIR, 'POSTS.json'));
for (const post of posts) console.log(post);
console.log(`handed in ${posts.length} post(s)`);
