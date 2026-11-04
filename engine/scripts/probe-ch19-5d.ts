import { checkPath, fingerprint, stepsFor, just } from './ch19-lab';

const s = stepsFor(5, 'flat');
const L = s[3]!;
const R = s[4]!;
let cur = L;
const path = [cur];
for (const [a, b] of [
  ['{, j_0 \\Pu, i_0 \\Pe j_0,}', '{, i_0 \\Pe j_0, j_0 \\Pu,}'],
  ['{, i_0 \\Pe j_0, j_0 \\Pu,}', '{, i_0 \\Pe j_0, i_0 \\Pu,}'],
  ['{, i_0 \\Pe j_0, i_0 \\Pu,}', '{, i_0 \\Pu, i_0 \\Pe j_0,}'],
  ['{, i_0 \\Pu, i_0 \\Pe j_0,}', '{, i_0 \\Pu, j_0 \\Pu,}'],
  ['{, i_0 \\Pu, j_0 \\Pu,}', '{, j_0 \\Pu, i_0 \\Pu,}'],
] as const) {
  if (!cur.includes(a)) throw new Error('miss ' + a);
  cur = cur.replace(a, b);
  path.push(cur);
}
console.log(checkPath(5, path, null, true));
console.log('end', fingerprint(cur) === fingerprint(R));

// thm7 - PeCopy reverse: L has nPe in both arms; R replaces false nPe with nPu
const s7 = stepsFor(7, 'flat');
const L7 = s7[2]!;
const R7 = s7[3]!;
console.log('\n7 L', L7);
console.log('7 R', R7);
console.log('direct', just(7, L7, R7));
// true arm has i0 nPe; false has j0 Pu, i0 nPe → want j0 Pu, i0 nPu
// PeCopy reverse: drop false nPe using true arm witness? Or convert nPe→nPu
const cands = [
  L7.replace('{, j_0 \\Pu, i_0 \\nPe j_0,}', '{, i_0 \\nPe j_0, j_0 \\Pu,}'),
  L7.replace('{, j_0 \\Pu, i_0 \\nPe j_0,}', '{, j_0 \\Pu, i_0 \\nPu,}'),
  L7.replace('{, j_0 \\Pu, i_0 \\nPe j_0,}', '{, j_0 \\Pu,}'),
  L7.replace(
    '\\Bb{if(i_0 \\Pu)}{, i_0 \\nPe j_0,}{, j_0 \\Pu, i_0 \\nPe j_0,}',
    '\\Bb{if(i_0 \\Pu)}{, i_0 \\nPe j_0,}{, j_0 \\Pu,}'
  ),
];
for (const m of cands) {
  console.log('L→m', just(7, L7, m));
  console.log('m→R', just(7, m, R7));
}
