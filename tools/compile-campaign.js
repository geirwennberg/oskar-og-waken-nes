import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { basename, join, resolve } from 'node:path';
import { encodeLevel, LEVEL_BINARY_VERSION } from './level-binary.js';

const args = process.argv.slice(2);
function arg(name, fallback) {
  const index = args.indexOf(name);
  return index < 0 ? fallback : args[index + 1];
}
const levelsDirectory = resolve(arg('--levels', 'levels'));
const outputDirectory = resolve(arg('--output', 'build/levels'));
const index = JSON.parse(await readFile(join(levelsDirectory, 'index.json'), 'utf8'));
await mkdir(outputDirectory, { recursive: true });
const manifest = [];
for (const entry of index.levels) {
  const level = JSON.parse(await readFile(join(levelsDirectory, entry.file), 'utf8'));
  const bytes = encodeLevel(level);
  const filename = `${level.id}.oowl`;
  await writeFile(join(outputDirectory, filename), bytes);
  manifest.push({ id: level.id, title: level.title, file: filename, bytes: bytes.length, sha256: createHash('sha256').update(bytes).digest('hex') });
  console.log(`${basename(filename)} ${bytes.length} bytes`);
}
await writeFile(join(outputDirectory, 'index.json'), `${JSON.stringify({ format: 'OOWL', version: LEVEL_BINARY_VERSION, levels: manifest }, null, 2)}\n`);
console.log(`Compiled ${manifest.length} levels to ${outputDirectory}`);
