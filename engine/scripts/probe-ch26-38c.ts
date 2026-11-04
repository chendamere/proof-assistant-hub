import { just, ensure, fingerprint } from './ch26-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

function j(a: string, b: string) {
  const A = ensure(a);
  const B = ensure(b);
  if (fingerprint(A) === fingerprint(B)) return 'identity';
  if (matchesDerivedBbTransition(A, B)) return 'derived';
  return just(38, A, B) ?? 'FAIL';
}

const L10 =
  ',r_1 \\Pne r_2,r_1 \\Ps r_10,r_2 \\Ps r_20,r_10 \\Pu,r_20 \\Pu,r_1 \\Pu,r_1 \\nPc r_2,r_1 \\nPs r_2,Cpo(r_1),r_2 \\Pu,Cpo(r_2),';
const drop =
  ',r_1 \\Pne r_2,r_1 \\Ps r_10,r_2 \\Ps r_20,r_10 \\Pu,r_20 \\Pu,r_1 \\Pu,r_1 \\nPc r_2,Cpo(r_1),r_2 \\Pu,Cpo(r_2),';
const R10 =
  ',r_1 \\Pne r_2,r_1 \\Ps r_10,r_2 \\Ps r_20,r_10 \\Pu,r_20 \\Pu,r_1 \\nPc r_2,r_1 \\Pu,Cpo(r_1),r_2 \\Pu,Cpo(r_2),';

console.log('drop', j(L10, drop));
console.log('reorder', j(drop, R10));
console.log('path', j(L10, drop), j(drop, R10));
