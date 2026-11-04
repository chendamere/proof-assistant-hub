import { just, ensure, fingerprint, stepsFor } from './ch26-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

function j(a: string, b: string) {
  const A = ensure(a);
  const B = ensure(b);
  if (fingerprint(A) === fingerprint(B)) return 'identity';
  if (matchesDerivedBbTransition(A, B)) return 'derived';
  return just(38, A, B) ?? 'FAIL';
}

const base = stepsFor(38, 'base');
const L10 = fingerprint(base[10]!);
const R10 = fingerprint(base[11]!);
console.log('L10', L10);
console.log('R10', R10);

// Drop nPs: need adjacency with nPc?
const mids = [
  // reorder nPs next to nPc then drop via connectivity
  ',r_1 \\Pne r_2,r_1 \\Ps r_10,r_2 \\Ps r_20,r_10 \\Pu,r_20 \\Pu,r_1 \\Pu,r_1 \\nPc r_2,Cpo(r_1),r_1 \\nPs r_2,r_2 \\Pu,Cpo(r_2),',
  ',r_1 \\Pne r_2,r_1 \\Ps r_10,r_2 \\Ps r_20,r_10 \\Pu,r_20 \\Pu,r_1 \\Pu,r_1 \\nPc r_2,r_2 \\Pu,Cpo(r_1),r_1 \\nPs r_2,Cpo(r_2),',
  ',r_1 \\Pne r_2,r_1 \\Ps r_10,r_2 \\Ps r_20,r_10 \\Pu,r_20 \\Pu,r_1 \\nPc r_2,r_1 \\Pu,r_1 \\nPs r_2,Cpo(r_1),r_2 \\Pu,Cpo(r_2),',
  R10,
];
let cur = L10;
console.log('from L10');
for (const m of mids) {
  const r = j(cur, m);
  console.log(r, '->', m.slice(0, 80));
  if (r !== 'FAIL') cur = m;
}

// connectivity drop nPs from nPc?
console.log(
  'drop nPs bare',
  j(',r_1 \\nPc r_2,r_1 \\nPs r_2,', ',r_1 \\nPc r_2,')
);
console.log(
  'add nPs from nPc',
  j(',r_1 \\nPc r_2,', ',r_1 \\nPc r_2,r_1 \\nPs r_2,')
);
