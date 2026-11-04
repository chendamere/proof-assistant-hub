import { just, fingerprint } from './ch24-lab';

const base = [
  ',i \\Pu,R(i),Del(j),',
  ',i \\Pu,Del(j),',
  ',i \\Pu,i \\Pu,Del(j),',
  ',i \\Pu,i \\Pu,R(i),Del(j),',
  ',i \\Pu,Del(j),i \\Pu,R(i),',
  ',i \\Pu,Del(j),R(i),',
];
console.log('base:');
for (let i = 0; i < base.length - 1; i++) {
  console.log(i, just(32, base[i]!, base[i + 1]!) ?? 'FAIL');
}

// then branch fails from baseline: In/Pn reorder
const thenFails = [
  [
    ',i \\nPu,i \\On,\\In \\Ps i,R(i),Del(j),',
    ',i \\nPu,i \\On,\\In \\Pn i,R(i),Del(j),',
  ],
  [
    ',i \\nPu,i \\On,\\In \\Pn i,R(i),Del(j),',
    ',i \\nPu,i \\On,\\In \\Pn i,Del(j),R(i),',
  ],
];
// Get actual steps from table
import fs from 'fs';
const table = JSON.parse(fs.readFileSync('proof-steps-table.json', 'utf8'));
const keys = Object.keys(table).filter((k) => k.startsWith('Theorems_of_Delete_Node_Function::32::'));
console.log('keys', keys.length, keys.map((k) => k.slice(0, 80)));
for (const k of keys) {
  const steps = table[k];
  console.log('\n', k.slice(0, 60), 'len', Array.isArray(steps) ? steps.length : typeof steps);
}
