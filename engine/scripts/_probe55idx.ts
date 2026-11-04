import fs from 'fs';
import { fingerprint, dumpFails, stepsFor } from './ch27-lab.ts';

const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8')).proofs as Record<
  string,
  Array<{ base: string[]; then: string[] }>
>;
const key = Object.keys(ind).find((k) => k.includes('::55::'));
console.log('key', key);
const proofs = ind[key!]!;
console.log('nproofs', proofs.length);
for (let i = 0; i < proofs.length; i++) {
  const t = proofs[i]!.then;
  console.log(i, 'then n=' + t.length, fingerprint(t[0]!).slice(0, 120));
  console.log('  last', fingerprint(t[t.length - 1]!).slice(0, 120));
}
console.log('--- dumpFails ---');
for (const p of [0, 1, 2, 3]) {
  dumpFails(55, 'then', p);
}
