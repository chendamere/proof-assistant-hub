/**
 * Validate mid-path for thm154 hop2 (Os bubble+push), then hop3/4/7/8.
 */
import { just, ensure, stepsFor, fingerprint } from './ch19-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const p = (s: string) => ensure(s);
const check = (label: string, a: string, b: string) => {
  const der = matchesDerivedBbTransition(a, b);
  if (der) {
    console.log(`OK  ${label}: derived`);
    return true;
  }
  const j = just(154, a, b);
  console.log(`${j ? 'OK ' : 'FAIL'} ${label}: ${j ?? 'no'}`);
  return !!j;
};

const s = stepsFor(154, 'flat');
const A = p(s[2]!); // before Os push
const B = p(s[3]!); // after Os push

const head = `,i \\Pne j, i \\Oc i_1, m \\Oc m_1, Rc(i_1; m_1),`;
const bb = `\\Bb{if(j_0 \\Pe m_0)}{, j_0 \\Os, m_0 \\Os, \\Tc c_1,}{ j_0 \\Os, m_0 \\Os, \\Tc c_2,}`;
const bbI = `\\Bb{if(j_0 \\Pe m_0)}{, j_0 \\Os, m_0 \\Os, i_1 \\Os, \\Tc c_1,}{ j_0 \\Os, m_0 \\Os, i_1 \\Os, \\Tc c_2,}`;
const bbIM = `\\Bb{if(j_0 \\Pe m_0)}{, j_0 \\Os, m_0 \\Os, i_1 \\Os, m_1 \\Os, \\Tc c_1,}{ j_0 \\Os, m_0 \\Os, i_1 \\Os, m_1 \\Os, \\Tc c_2,}`;

const mids = [
  ['start=book2', A],
  ['swap Os', p(`${head} m_1 \\Os, i_1 \\Os, j \\Oc j_0, m \\Oc m_0, Rc(j_0; m_0), ${bb}`)],
  ['i1/jOc', p(`${head} m_1 \\Os, j \\Oc j_0, i_1 \\Os, m \\Oc m_0, Rc(j_0; m_0), ${bb}`)],
  ['i1/mOc', p(`${head} m_1 \\Os, j \\Oc j_0, m \\Oc m_0, i_1 \\Os, Rc(j_0; m_0), ${bb}`)],
  ['i1/Rc', p(`${head} m_1 \\Os, j \\Oc j_0, m \\Oc m_0, Rc(j_0; m_0), i_1 \\Os, ${bb}`)],
  ['push i1', p(`${head} m_1 \\Os, j \\Oc j_0, m \\Oc m_0, Rc(j_0; m_0), ${bbI}`)],
  ['m1/jOc', p(`${head} j \\Oc j_0, m_1 \\Os, m \\Oc m_0, Rc(j_0; m_0), ${bbI}`)],
  ['m1/mOc', p(`${head} j \\Oc j_0, m \\Oc m_0, m_1 \\Os, Rc(j_0; m_0), ${bbI}`)],
  ['m1/Rc', p(`${head} j \\Oc j_0, m \\Oc m_0, Rc(j_0; m_0), m_1 \\Os, ${bbI}`)],
  ['push m1=book3', B],
];

console.log('=== hop2 midpath ===');
console.log('start fp match book2', fingerprint(mids[0]![1]!) === fingerprint(A));
console.log('end fp match book3', fingerprint(mids[mids.length - 1]![1]!) === fingerprint(B));
let ok = true;
for (let i = 0; i < mids.length - 1; i++) {
  if (!check(`${mids[i]![0]}→${mids[i + 1]![0]}`, mids[i]![1]!, mids[i + 1]![1]!)) ok = false;
}
console.log('hop2', ok ? 'PASS' : 'FAIL');

console.log('\n=== remaining fails after hop2 ===');
// Simulate: if hop2 cleared, check 3,4,7,8 with just
for (const i of [3, 4, 7, 8]) {
  const j = just(154, s[i]!, s[i + 1]!);
  console.log(`hop ${i}: ${j ?? 'FAIL'}`);
  if (!j) {
    console.log(' L', fingerprint(s[i]!));
    console.log(' R', fingerprint(s[i + 1]!));
  }
}
