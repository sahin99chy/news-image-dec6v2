// News-image Dec 6 v2 entry program.
// Copies the pre-rendered entry.png (built in this session from render/page.html)
// into the grader's output directory. Node 22 stdlib only: no network, no clock,
// no randomness — the same bytes come out of every run.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? 'out';
mkdirSync(outDir, { recursive: true });

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');
const bytes = readFileSync(source);

// Guard: the file must really be a PNG before it is copied anywhere.
const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!bytes.subarray(0, 8).equals(pngMagic)) {
  throw new Error('entry.png is not a PNG');
}

// Guard: the bounty caps the image at 1 MiB (1048576 bytes).
if (bytes.length > 1048576) {
  throw new Error(`entry.png is ${bytes.length} bytes, over the 1 MiB cap`);
}

copyFileSync(source, join(outDir, 'entry.png'));
