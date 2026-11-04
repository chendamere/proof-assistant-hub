import { just, fingerprint, stepsFor } from './ch24-lab';

const s = stepsFor(23, 'flat');

// hop3: move j nPn m past Oc/On/Pn
const A3 = s[3]!;
const B3 = s[4]!;
console.log('hop3', fingerprint(A3));
console.log(' ->', fingerprint(B3));
// bubble nPn one step at a time
const items = ['m \\nPs j', 'j \\nPn m', 'j \\Oc k', 'k \\On', 'j \\Pn k', 'Del(j)', 'k \\Os'];
function join(a: string[]) {
  return ',' + a.join(',') + ',';
}
let cur = ['m \\nPs j', 'j \\nPn m', 'j \\Oc k', 'k \\On', 'j \\Pn k', 'Del(j)', 'k \\Os'];
const target = ['m \\nPs j', 'j \\Oc k', 'k \\On', 'j \\Pn k', 'j \\nPn m', 'Del(j)', 'k \\Os'];
// bubble j nPn m from idx 1 to idx 4
for (let pos = 1; pos < 4; pos++) {
  const next = cur.slice();
  [next[pos], next[pos + 1]] = [next[pos + 1]!, next[pos]!];
  const j = just(23, join(cur), join(next));
  console.log(`swap ${pos}`, cur[pos], '<->', cur[pos + 1], '=>', j ?? 'FAIL');
  if (!j) break;
  cur = next;
}
console.log('at target?', fingerprint(join(cur)) === fingerprint(join(target)));

// hop4: add m nPs k
const A4 = B3;
const B4 = s[5]!;
console.log('\nhop4 add m nPs k', just(23, A4, B4));
const mids4 = [
  ',m \\nPs j,j \\Oc k,k \\On,j \\Pn k,j \\nPn m,m \\nPs k,m \\nPs k,Del(j),k \\Os,',
  ',m \\nPs j,j \\Oc k,k \\On,j \\Pn k,j \\nPn m,Del(j),m \\nPs k,k \\Os,',
];
for (const M of mids4) console.log('4', just(23, A4, M), just(23, M, B4));

// Via 160/Pnm? or nPn related
import { theorems } from '../../src/data/theorems';
for (const r of theorems) {
  const t = r.leftSide + r.rightSide;
  if (/nPn/.test(t) && /nPs/.test(t) && t.length < 160) {
    console.log(r.id, r.leftSide, '=>', r.rightSide);
  }
}
