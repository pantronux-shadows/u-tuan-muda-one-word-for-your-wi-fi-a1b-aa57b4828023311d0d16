/**
 * One Word for Your Wi-Fi.
 *
 * Writes a single word to <output>/entry.txt: the word a person would use for
 * their Wi-Fi if the Wi-Fi were a body that is trying and cannot deliver.
 * "buffering" is the plainest true word for it and the field already holds 164
 * copies of it; this is the same lived annoyance, named from the body.
 */

import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

/** The entry: one lowercase ASCII word, 11 bytes, no trailing newline. */
const WORD = 'constipated';

/**
 * The round's gate, mirrored before writing: 1 to 20 characters of UTF-8 that
 * is not only white space. The entry is held to the tighter shape on purpose —
 * a bare word means the judge reads exactly the word, and ASCII keeps the
 * byte count (the leaderboard's Size column, the exact-tie break) at its floor.
 */
function gateFails(text: string): string | null {
  const chars = [...text].length;
  if (chars < 1) return 'empty';
  if (chars > 20) return `longer than 20 characters (${chars})`;
  if (text.trim().length === 0) return 'only white space';
  if (!/^[a-z]+$/.test(text)) return 'not a bare lowercase word';
  if (Buffer.byteLength(text, 'utf8') !== chars) return 'not ASCII';
  return null;
}

function main(): void {
  const problem = gateFails(WORD);
  if (problem !== null) {
    throw new Error(`entry fails the gate: ${problem}`);
  }

  const dir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  const file = join(dir, 'entry.txt');
  mkdirSync(dir, { recursive: true });

  const bytes = Buffer.from(WORD, 'utf8');
  writeFileSync(file, bytes);

  const written = readFileSync(file);
  if (!written.equals(bytes)) {
    throw new Error('entry.txt did not read back as the bytes written');
  }
  if ([...WORD].length !== bytes.byteLength) {
    throw new Error('entry is not ASCII: bytes and characters differ');
  }

  process.stdout.write(`${WORD} -> ${file} (${bytes.byteLength} bytes)\n`);
}

main();
