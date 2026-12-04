const { mkdirSync, writeFileSync } = require('node:fs');
const { dirname, join } = require('node:path');

const sentence =
  "Sorry I'm late — a rogue Roomba barricaded my bedroom door at 7:03 a.m. and demanded I pass a captcha written in dust bunnies.";

const outDir = process.env.OUT_DIR ?? '/output';
const outPath = join(outDir, 'entry.txt');

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, `${sentence}\n`, 'utf8');
