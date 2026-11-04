import { just, stepsFor, checkPath } from './ch19-lab';

const s = stepsFor(5, 'flat');
const L = s[3]!;
const R = s[4]!;
console.log('direct', just(5, L, R));

const cands = [
  L.replace('{, j_0 \\Pu, i_0 \\Pe j_0,}', '{, i_0 \\Pe j_0, j_0 \\Pu,}'),
  L.replace('{, j_0 \\Pu, i_0 \\Pe j_0,}', '{, j_0 \\Pu, i_0 \\Pe j_0, i_0 \\Pu,}'),
  L.replace('{, j_0 \\Pu, i_0 \\Pe j_0,}', '{, j_0 \\Pu, j_0 \\Pu, i_0 \\Pe j_0,}'),
  L.replace('{, j_0 \\Pu, i_0 \\Pe j_0,}', '{, i_0 \\Pu, j_0 \\Pu,}'),
];
for (let i = 0; i < cands.length; i++) {
  const m = cands[i]!;
  console.log('L→m' + i, just(5, L, m));
  console.log('m' + i + '→R', just(5, m, R));
}

// path from compaction-like: Pe with Pu → reorder → Pe implies via 62 → drop Pe
const m1 = L.replace('{, j_0 \\Pu, i_0 \\Pe j_0,}', '{, i_0 \\Pe j_0, j_0 \\Pu,}');
const m2 = m1.replace('{, i_0 \\Pe j_0, j_0 \\Pu,}', '{, i_0 \\Pu, j_0 \\Pu,}');
const m3 = m2.replace('{, i_0 \\Pu, j_0 \\Pu,}', '{, j_0 \\Pu, i_0 \\Pu,}');
console.log('path', checkPath(5, [L, m1, m2, m3], null, true));
console.log('m3==R?', m3.replace(/\s+/g, '') === R.replace(/\s+/g, ''));
console.log('m3', m3);
console.log('R ', R);

// try dup j_0 Pu then 62
const a1 = L.replace('{, j_0 \\Pu, i_0 \\Pe j_0,}', '{, j_0 \\Pu, j_0 \\Pu, i_0 \\Pe j_0,}');
const a2 = a1.replace('{, j_0 \\Pu, j_0 \\Pu, i_0 \\Pe j_0,}', '{, j_0 \\Pu, i_0 \\Pu, i_0 \\Pe j_0,}');
const a3 = a2.replace('{, j_0 \\Pu, i_0 \\Pu, i_0 \\Pe j_0,}', '{, j_0 \\Pu, i_0 \\Pu,}');
console.log('alt path', checkPath(5, [L, a1, a2, a3], null, true));
console.log('a3 fp', a3);
console.log('R  fp', R);
