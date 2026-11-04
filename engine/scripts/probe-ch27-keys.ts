import fs from 'fs';
import { theorems } from '../../src/data/theorems';

const table = JSON.parse(fs.readFileSync('proof-steps-table.json', 'utf8')) as Record<string, string[]>;
const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8')).proofs as Record<
  string,
  unknown
>;
for (const k of Object.keys(table)) {
  if (k.includes('Recursive_Function_Rcpo::')) {
    const m = k.match(/::(\d+)::/);
    const n = m ? parseInt(m[1]!, 10) : -1;
    if (n >= 63 && n <= 75) console.log('flat', n, k.slice(0, 100), 'len', table[k]!.length);
  }
}
console.log('---ind---');
for (const k of Object.keys(ind)) {
  if (k.includes('Recursive_Function_Rcpo::')) {
    const m = k.match(/::(\d+)::/);
    const n = m ? parseInt(m[1]!, 10) : -1;
    if (n >= 63 && n <= 75) console.log('ind', n, k.slice(0, 120));
  }
}
console.log('---thm ids 65-75---');
for (const t of theorems) {
  const m = t.id.match(/recursive-function-rcpo-(\d+)-/);
  if (!m) continue;
  const n = parseInt(m[1]!, 10);
  if (n >= 65 && n <= 75) console.log(n, t.id, t.leftSide.slice(0, 60), '=>', t.rightSide.slice(0, 60));
}
