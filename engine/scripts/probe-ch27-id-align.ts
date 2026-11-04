import { theorems } from '../../src/data/theorems';
import fs from 'fs';

const table = JSON.parse(fs.readFileSync('proof-steps-table.json', 'utf8')) as Record<string, string[]>;
const r = theorems.filter((t) => t.id.startsWith('recursive-function-rcpo-'));
const keys = Object.keys(table).filter((k) => k.startsWith('Recursive_Function_Rcpo::'));
const norm = (s: string) => s.replace(/\s+/g, '');

for (const d of [1, 2, 68, 69, 70, 71]) {
  const key = keys.find((k) => k.startsWith(`Recursive_Function_Rcpo::${d}::`));
  const left = key?.split('::')[2]?.split('⟺')[0];
  const idExact = r.find((t) => t.id.match(new RegExp(`rcpo-${d}-`)));
  console.log('display', d, 'left', left?.slice(0, 60));
  console.log('  id', d, idExact?.id, idExact?.leftSide?.slice(0, 60));
  console.log(
    '  sameLeft',
    norm(left ?? '').includes(norm((idExact?.leftSide ?? '').replace(/^,|,$/g, '')))
  );
}

// position check: can display 70 use id 69?
console.log('\nid69 pos', 26 * 100000 + 69 + 1);
console.log('display70 cutoff', 26 * 100000 + 70);
console.log('id69 available?', 26 * 100000 + 69 + 1 < 26 * 100000 + 70);
console.log('id68 available?', 26 * 100000 + 68 + 1 < 26 * 100000 + 70);
