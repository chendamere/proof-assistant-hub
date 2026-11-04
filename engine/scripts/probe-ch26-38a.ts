import { just, ensure, fingerprint, hypFor, stepsFor } from './ch26-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

function j(thm: number, a: string, b: string, hyp: ReturnType<typeof hypFor> = null) {
  const A = ensure(a);
  const B = ensure(b);
  if (fingerprint(A) === fingerprint(B)) return 'identity';
  if (matchesDerivedBbTransition(A, B)) return 'derived';
  return just(thm, A, B, hyp) ?? 'FAIL';
}

const base = stepsFor(38, 'base');
console.log('base n', base.length);

// Fail 4: Pc -> Ps (create-copy?)
const L4 = base[4]!;
const R4 = base[5]!;
console.log('fail4', j(38, L4, R4));
console.log('L', fingerprint(L4));
console.log('R', fingerprint(R4));

// Try mid: one at a time
const m4 = [
  fingerprint(L4),
  ',r_1 \\Pne r_2,r_1 \\nPc r_2,r_1 \\Pu,r_10 \\Pu,r_1 \\Ps r_10,r_2 \\Pu,r_20 \\Pu,r_2 \\Pc r_20,Cpo(r_10),Cpo(r_20),',
  fingerprint(R4),
];
console.log('path4');
for (let i = 0; i < m4.length - 1; i++) console.log(i, j(38, m4[i]!, m4[i + 1]!));

// Fail 6: Cpo(r10)->Cpo(r1) via Ps
const L6 = base[6]!;
const R6 = base[7]!;
console.log('\nfail6', j(38, L6, R6));
console.log('L', fingerprint(L6));
console.log('R', fingerprint(R6));
const m6 = [
  fingerprint(L6),
  ',r_1 \\Pne r_2,r_1 \\nPc r_2,r_1 \\Pu,r_10 \\Pu,r_2 \\Pu,r_20 \\Pu,r_1 \\Ps r_10,Cpo(r_1),r_2 \\Ps r_20,Cpo(r_20),',
  fingerprint(R6),
];
console.log('path6');
for (let i = 0; i < m6.length - 1; i++) console.log(i, j(38, m6[i]!, m6[i + 1]!));

// Fail 10: drop nPs / reorder
const L10 = base[10]!;
const R10 = base[11]!;
console.log('\nfail10', j(38, L10, R10));
console.log('L', fingerprint(L10));
console.log('R', fingerprint(R10));
