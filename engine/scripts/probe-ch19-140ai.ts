import { just, stepsFor, fingerprint, checkPath } from './ch19-lab';

const s = stepsFor(140, 'flat');
const L = s[19]!;
const R = s[20]!;

console.log('bare drop path');
const p = [
  `, i_2 \\Pu, j_2 \\Pu, i_2 \\Pe j_2,`,
  `, i_2 \\Pu, i_2 \\Pe j_2, j_2 \\Pu,`,
  `, i_2 \\Pu, j_2 \\Pu, j_2 \\Pu,`,
  `, i_2 \\Pu, j_2 \\Pu,`,
];
console.log(checkPath(140, p, null, true));

console.log('nPe drop');
const q = [
  `, i_2 \\Pu, j_2 \\nPu, i_2 \\nPe j_2,`,
  `, i_2 \\Pu, i_2 \\nPe j_2, j_2 \\nPu,`,
  `, i_2 \\Pu, j_2 \\nPu, j_2 \\nPu,`,
  `, i_2 \\Pu, j_2 \\nPu,`,
];
console.log(checkPath(140, q, null, true));

console.log('nPu Pu Pe drop');
const r = [
  `, i_2 \\nPu, j_2 \\Pu, i_2 \\Pe j_2,`,
  `, i_2 \\Pe j_2, i_2 \\nPu, j_2 \\Pu,`,
  // reverse of pe copy path is hard; via Pe-sym and 62 on j?
  `, j_2 \\Pu, i_2 \\Pe j_2, i_2 \\nPu,`,
];
console.log('r0→1', just(140, r[0]!, r[1]!));
console.log(
  'via 62 swap names',
  just(140, `, j_2 \\Pu, i_2 \\Pu,`, `, j_2 \\Pu, j_2 \\Pe i_2,`)
);

// Full 19: drop Pe in three arms via mid paths, then reverse subst i2→i1
let cur = L;
const go = (a: string, b: string, lab: string) => {
  const a2 = cur.includes(a) ? a : a.replace(', }', ',}');
  const b2 = b.replace(', }', cur.includes(a) ? ', }' : ',}');
  if (!cur.includes(a2)) {
    console.log(lab, 'MISSING');
    return false;
  }
  const nxt = cur.replace(a2, b2);
  const j = just(140, cur, nxt);
  console.log(lab, j);
  if (!j) return false;
  cur = nxt;
  return true;
};

console.log('\n--- full 19 ---');
// tt
go(
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\Pu, i_2 \\Pe j_2, }',
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, i_2 \\Pe j_2, j_2 \\Pu, }',
  'tt bub'
);
go(
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, i_2 \\Pe j_2, j_2 \\Pu, }',
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\Pu, j_2 \\Pu, }',
  'tt rev62'
);
go(
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\Pu, j_2 \\Pu, }',
  '{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\Pu, j_2 \\Pu, }',
  'tt drop dup'
);
