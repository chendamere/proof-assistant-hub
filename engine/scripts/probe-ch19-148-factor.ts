import { just, ensure, stepsFor, hypFor } from './ch19-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const hyp = hypFor(148);
const s = stepsFor(148, 'then');
const A = s[20]!;
const B = s[21]!;
console.log('A', ensure(A));
console.log('B', ensure(B));
console.log('just', just(148, A, B, hyp));
console.log('derived', matchesDerivedBbTransition(ensure(A), ensure(B)));

// factor one atom at a time from both arms
const fals = ', \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
const true0 = ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\Pu, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,';

const mids = [
  // factor In Ps only
  ',\\In \\Ps i_1, \\Bb{if(j_1 \\Pu)}{,i_1 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\Pu, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},',
  // factor i_1 Pne i_2
  ',\\In \\Ps i_1, i_1 \\Pne i_2, \\Bb{if(j_1 \\Pu)}{,i_1 \\nPu, j_1 \\Pne j_2, j_1 \\Pu, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},',
  // factor j_1 Pne j_2
  ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{,i_1 \\nPu, j_1 \\Pu, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},',
];

let cur = A;
for (let i = 0; i < mids.length; i++) {
  const j = just(148, cur, mids[i]!, hyp);
  const d = matchesDerivedBbTransition(ensure(cur), ensure(mids[i]!));
  console.log(`→m${i}`, j ?? 'FAIL', 'derived', d);
  if (j || d) cur = mids[i]!;
  else {
    // try alternate forms
    break;
  }
}
console.log('cur→B', just(148, cur, B, hyp), matchesDerivedBbTransition(ensure(cur), ensure(B)));

// Also test case focus 24→25→26
console.log('\n=== case ===');
console.log('24→25', just(148, s[24]!, s[25]!, hyp));
console.log('25→26', just(148, s[25]!, s[26]!, hyp));
console.log('derived 24→25', matchesDerivedBbTransition(ensure(s[24]!), ensure(s[25]!)));
console.log('derived 25→26', matchesDerivedBbTransition(ensure(s[25]!), ensure(s[26]!)));

// clean mid without Rq<1> garbage
const cleanPush =
  ',\\Bb{if(j_1 \\Pu)}{, i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
console.log('24→cleanPush', just(148, s[24]!, cleanPush, hyp), matchesDerivedBbTransition(ensure(s[24]!), ensure(cleanPush)));
console.log('cleanPush→26', just(148, cleanPush, s[26]!, hyp), matchesDerivedBbTransition(ensure(cleanPush), ensure(s[26]!)));

// dup
console.log('\n=== dup ===');
const dA = s[26]!;
const dB = s[27]!;
const d1 = dA.replace('i_1 \\nPu, j_1 \\nPu, i_1 \\On', 'i_1 \\nPu, i_1 \\nPu, j_1 \\nPu, i_1 \\On');
const d2 = d1.replace('i_1 \\nPu, i_1 \\nPu, j_1 \\nPu, i_1 \\On', 'i_1 \\nPu, i_1 \\nPu, j_1 \\nPu, j_1 \\nPu, i_1 \\On');
const d3 = d2.replace('i_1 \\nPu, i_1 \\nPu, j_1 \\nPu, j_1 \\nPu,', 'i_1 \\nPu, j_1 \\nPu, i_1 \\nPu, j_1 \\nPu,');
console.log('dA→d1', just(148, dA, d1, hyp));
console.log('d1→d2', just(148, d1, d2, hyp));
console.log('d2→dB', just(148, d2, dB, hyp));
