import { just, fingerprint } from './ch24-lab';
import fs from 'fs';

const base = [
  ',i \\Pu,R(i),Del(j),',
  ',i \\Pu,Del(j),',
  ',i \\Pu,i \\Pu,Del(j),',
  ',i \\Pu,i \\Pu,R(i),Del(j),',
  ',i \\Pu,i \\Pu,Del(j),R(i),', // reorder R past
  ',i \\Pu,Del(j),R(i),', // undup
];
console.log('base2:');
for (let i = 0; i < base.length - 1; i++) {
  console.log(i, just(32, base[i]!, base[i + 1]!) ?? 'FAIL');
}

const alt = [
  ',i \\Pu,R(i),Del(j),',
  ',i \\Pu,Del(j),',
  ',i \\Pu,i \\Pu,Del(j),',
  ',i \\Pu,Del(j),i \\Pu,',
  ',i \\Pu,Del(j),i \\Pu,R(i),',
  ',i \\Pu,Del(j),R(i),',
];
console.log('\nalt:');
for (let i = 0; i < alt.length - 1; i++) {
  console.log(i, just(32, alt[i]!, alt[i + 1]!) ?? 'FAIL');
}

const table = JSON.parse(fs.readFileSync('proof-steps-table.json', 'utf8'));
const k = Object.keys(table).find((x) => x.includes('Delete_Node') && x.includes('::32::'))!;
const steps = table[k] as string[];
console.log('\nall steps', steps.length);
for (let i = 0; i < steps.length - 1; i++) {
  const j = just(32, steps[i]!, steps[i + 1]!);
  if (!j) console.log('FAIL', i, fingerprint(steps[i]!), '=>', fingerprint(steps[i + 1]!));
}
