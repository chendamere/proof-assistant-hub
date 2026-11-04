import { just, ensure, fingerprint, stepsFor } from './ch19-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const p = (s: string) => ensure(s);
const s = stepsFor(148, 'flat');
const L = p(s[16]!);
const R = p(s[17]!);

const check = (lab: string, a: string, b: string) => {
  if (fingerprint(a) === fingerprint(b)) {
    console.log('OK', lab, 'id');
    return true;
  }
  if (matchesDerivedBbTransition(a, b)) {
    console.log('OK', lab, 'der');
    return true;
  }
  const j = just(148, a, b);
  console.log(j ? 'OK' : 'FAIL', lab, j ?? '');
  return !!j;
};

console.log('L', fingerprint(L));
console.log('R', fingerprint(R));

// Path A: drop dups first, then Pu→InPn
const mids = [
  L,
  // drop trailing Pne dups (reverse thm133 twice)
  p(`,i_1 \\Pu,i_1 \\Pne i_2,j_1 \\Pne j_2,Rc(i_1; j_1),Rc(i_2; j_2),`),
  // Pu → In Pn
  R,
];
console.log('end', fingerprint(mids[2]!) === fingerprint(R));
for (let i = 0; i < mids.length - 1; i++) check(`A${i}`, mids[i]!, mids[i + 1]!);

// Path B: Pu→InPn keeping dups, then drop
const midsB = [
  L,
  p(`,\\In \\Pn i_1,i_1 \\Pne i_2,j_1 \\Pne j_2,Rc(i_1; j_1),Rc(i_2; j_2),i_1 \\Pne i_2,j_1 \\Pne j_2,`),
  R,
];
console.log('\nPath B');
for (let i = 0; i < midsB.length - 1; i++) check(`B${i}`, midsB[i]!, midsB[i + 1]!);

// Mini
console.log('\nmini');
check('Pu→InPn', p(`,i_1 \\Pu,`), p(`,\\In \\Pn i_1,`));
check(
  'drop both Pne',
  p(`,i_1 \\Pu,i_1 \\Pne i_2,j_1 \\Pne j_2,Rc(i_1; j_1),Rc(i_2; j_2),i_1 \\Pne i_2,j_1 \\Pne j_2,`),
  p(`,i_1 \\Pu,i_1 \\Pne i_2,j_1 \\Pne j_2,Rc(i_1; j_1),Rc(i_2; j_2),`)
);
check(
  'drop one Pne',
  p(`,i_1 \\Pu,i_1 \\Pne i_2,j_1 \\Pne j_2,Rc(i_1; j_1),Rc(i_2; j_2),i_1 \\Pne i_2,j_1 \\Pne j_2,`),
  p(`,i_1 \\Pu,i_1 \\Pne i_2,j_1 \\Pne j_2,Rc(i_1; j_1),Rc(i_2; j_2),j_1 \\Pne j_2,`)
);
check(
  'drop i1 Pne only at end',
  p(`,i_1 \\Pu,i_1 \\Pne i_2,j_1 \\Pne j_2,Rc(i_1; j_1),Rc(i_2; j_2),i_1 \\Pne i_2,`),
  p(`,i_1 \\Pu,i_1 \\Pne i_2,j_1 \\Pne j_2,Rc(i_1; j_1),Rc(i_2; j_2),`)
);
