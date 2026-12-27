import { chmodSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const MONDAY_EXCUSE =
  "I'm taking forever this Monday because I'm distilling your cup drop by drop out of my own drip tray.";

function validateLine(raw: string): string {
  const line = raw.trim();
  if (line.length === 0 || line.length > 160) {
    throw new Error(`Entry must be 1..160 chars, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error('Entry must be a single line without line breaks');
  }
  return line;
}

function run(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  if (!existsSync(outDir)) {
    mkdirSync(outDir, { recursive: true });
  }

  const text = validateLine(MONDAY_EXCUSE);
  const outFile = join(outDir, 'entry.txt');
  writeFileSync(outFile, text, { encoding: 'utf8', mode: 0o644 });
  chmodSync(outFile, 0o644);
}

run();
