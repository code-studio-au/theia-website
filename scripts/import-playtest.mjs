import { readFile, writeFile } from 'node:fs/promises';
import { playtestSnapshot } from '../src/lib/playtest.mjs';

const [input, ...extra] = process.argv.slice(2);
if (!input || extra.length) throw new Error('Usage: npm run progress:import -- <aggregate.json>');

const snapshot = playtestSnapshot.parse(JSON.parse(await readFile(input, 'utf8')));
const output = new URL('../src/data/playtest-progress.json', import.meta.url);
await writeFile(output, JSON.stringify(snapshot, null, 2) + '\n');
console.log(`Imported Seven Roads ${snapshot.realm} results for client ${snapshot.client} on ${snapshot.tested}.`);
