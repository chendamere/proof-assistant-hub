import { just, ensure, checkPath } from './ch19-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const p = (s: string) => ensure(s);
const step = (l: string, a: string, b: string) => {
  const j = just(154, a, b);
  console.log(`${l}: ${j ?? 'FAIL'}${matchesDerivedBbTransition(a, b) ? ' [der]' : ''}`);
  return !!j;
};

const A = p(
  `,i \\Pne j, i \\Oc i_1, m \\Oc m_1, Rc(i_1; m_1), i_1 \\Os, m_1 \\Os, j \\Oc j_0, m \\Oc m_0, Rc(j_0; m_0), \\Bb{if(j_0 \\Pe m_0)}{, j_0 \\Os, m_0 \\Os, \\Tc c_1,}{, j_0 \\Os, m_0 \\Os, \\Tc c_2,},`
);
const B = p(
  `,i \\Pne j, i \\Oc i_1, m \\Oc m_1, Rc(i_1; m_1), j \\Oc j_0, m \\Oc m_0, Rc(j_0; m_0), \\Bb{if(j_0 \\Pe m_0)}{, j_0 \\Os, m_0 \\Os, i_1 \\Os, m_1 \\Os, \\Tc c_1,}{, j_0 \\Os, m_0 \\Os, i_1 \\Os, m_1 \\Os, \\Tc c_2,},`
);

step('A→B', A, B);
step('A→B der', A, B);

// push Os one at a time / both
const m1 = p(
  `,i \\Pne j, i \\Oc i_1, m \\Oc m_1, Rc(i_1; m_1), m_1 \\Os, j \\Oc j_0, m \\Oc m_0, Rc(j_0; m_0), \\Bb{if(j_0 \\Pe m_0)}{, j_0 \\Os, m_0 \\Os, i_1 \\Os, \\Tc c_1,}{, j_0 \\Os, m_0 \\Os, i_1 \\Os, \\Tc c_2,},`
);
const m2 = p(
  `,i \\Pne j, i \\Oc i_1, m \\Oc m_1, Rc(i_1; m_1), j \\Oc j_0, m \\Oc m_0, Rc(j_0; m_0), \\Bb{if(j_0 \\Pe m_0)}{, j_0 \\Os, m_0 \\Os, i_1 \\Os, m_1 \\Os, \\Tc c_1,}{, j_0 \\Os, m_0 \\Os, i_1 \\Os, m_1 \\Os, \\Tc c_2,},`
);
step('A→m1 push i1 Os', A, m1);
step('m1→m2/B push m1 Os', m1, B);
step('A→m2', A, m2);

// move Os adjacent to Bb first
const a1 = p(
  `,i \\Pne j, i \\Oc i_1, m \\Oc m_1, Rc(i_1; m_1), j \\Oc j_0, m \\Oc m_0, Rc(j_0; m_0), i_1 \\Os, m_1 \\Os, \\Bb{if(j_0 \\Pe m_0)}{, j_0 \\Os, m_0 \\Os, \\Tc c_1,}{, j_0 \\Os, m_0 \\Os, \\Tc c_2,},`
);
step('A→a1 bubble Os to Bb', A, a1);
step('a1→B', a1, B);
console.log('a1→B der', matchesDerivedBbTransition(a1, B));

// stepwise bubble
const path = [
  A,
  p(`,i \\Pne j, i \\Oc i_1, m \\Oc m_1, Rc(i_1; m_1), i_1 \\Os, j \\Oc j_0, m_1 \\Os, m \\Oc m_0, Rc(j_0; m_0), \\Bb{if(j_0 \\Pe m_0)}{, j_0 \\Os, m_0 \\Os, \\Tc c_1,}{, j_0 \\Os, m_0 \\Os, \\Tc c_2,},`),
  p(`,i \\Pne j, i \\Oc i_1, m \\Oc m_1, Rc(i_1; m_1), j \\Oc j_0, i_1 \\Os, m_1 \\Os, m \\Oc m_0, Rc(j_0; m_0), \\Bb{if(j_0 \\Pe m_0)}{, j_0 \\Os, m_0 \\Os, \\Tc c_1,}{, j_0 \\Os, m_0 \\Os, \\Tc c_2,},`),
  p(`,i \\Pne j, i \\Oc i_1, m \\Oc m_1, Rc(i_1; m_1), j \\Oc j_0, m \\Oc m_0, i_1 \\Os, m_1 \\Os, Rc(j_0; m_0), \\Bb{if(j_0 \\Pe m_0)}{, j_0 \\Os, m_0 \\Os, \\Tc c_1,}{, j_0 \\Os, m_0 \\Os, \\Tc c_2,},`),
  a1,
  B,
];
const f = checkPath(154, path, null, true);
console.log('path', f < 0 ? 'OK' : 'broke ' + f);
