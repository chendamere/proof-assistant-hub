/**
 * Probe stepwise bubble of i1/m1 Os toward Bb then into arms for thm154 fail2.
 * One just() per line; prints ASAP.
 */
import { just, ensure, checkPath } from './ch19-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const p = (s: string) => ensure(s);

const A = p(
  `,i \\Pne j, i \\Oc i_1, m \\Oc m_1, Rc(i_1; m_1), i_1 \\Os, m_1 \\Os, j \\Oc j_0, m \\Oc m_0, Rc(j_0; m_0), \\Bb{if(j_0 \\Pe m_0)}{, j_0 \\Os, m_0 \\Os, \\Tc c_1,}{, j_0 \\Os, m_0 \\Os, \\Tc c_2,},`
);
const B = p(
  `,i \\Pne j, i \\Oc i_1, m \\Oc m_1, Rc(i_1; m_1), j \\Oc j_0, m \\Oc m_0, Rc(j_0; m_0), \\Bb{if(j_0 \\Pe m_0)}{, j_0 \\Os, m_0 \\Os, i_1 \\Os, m_1 \\Os, \\Tc c_1,}{, j_0 \\Os, m_0 \\Os, i_1 \\Os, m_1 \\Os, \\Tc c_2,},`
);

// Bubble one Os at a time past j Oc, m Oc, Rc
const steps = [
  ['A', A],
  [
    's1 i1 past jOc',
    p(
      `,i \\Pne j, i \\Oc i_1, m \\Oc m_1, Rc(i_1; m_1), m_1 \\Os, j \\Oc j_0, i_1 \\Os, m \\Oc m_0, Rc(j_0; m_0), \\Bb{if(j_0 \\Pe m_0)}{, j_0 \\Os, m_0 \\Os, \\Tc c_1,}{, j_0 \\Os, m_0 \\Os, \\Tc c_2,},`
    ),
  ],
  [
    's2 i1 past mOc',
    p(
      `,i \\Pne j, i \\Oc i_1, m \\Oc m_1, Rc(i_1; m_1), m_1 \\Os, j \\Oc j_0, m \\Oc m_0, i_1 \\Os, Rc(j_0; m_0), \\Bb{if(j_0 \\Pe m_0)}{, j_0 \\Os, m_0 \\Os, \\Tc c_1,}{, j_0 \\Os, m_0 \\Os, \\Tc c_2,},`
    ),
  ],
  [
    's3 i1 past Rc',
    p(
      `,i \\Pne j, i \\Oc i_1, m \\Oc m_1, Rc(i_1; m_1), m_1 \\Os, j \\Oc j_0, m \\Oc m_0, Rc(j_0; m_0), i_1 \\Os, \\Bb{if(j_0 \\Pe m_0)}{, j_0 \\Os, m_0 \\Os, \\Tc c_1,}{, j_0 \\Os, m_0 \\Os, \\Tc c_2,},`
    ),
  ],
  [
    's4 push i1 into Bb',
    p(
      `,i \\Pne j, i \\Oc i_1, m \\Oc m_1, Rc(i_1; m_1), m_1 \\Os, j \\Oc j_0, m \\Oc m_0, Rc(j_0; m_0), \\Bb{if(j_0 \\Pe m_0)}{, j_0 \\Os, m_0 \\Os, i_1 \\Os, \\Tc c_1,}{, j_0 \\Os, m_0 \\Os, i_1 \\Os, \\Tc c_2,},`
    ),
  ],
  [
    's5 m1 past jOc',
    p(
      `,i \\Pne j, i \\Oc i_1, m \\Oc m_1, Rc(i_1; m_1), j \\Oc j_0, m_1 \\Os, m \\Oc m_0, Rc(j_0; m_0), \\Bb{if(j_0 \\Pe m_0)}{, j_0 \\Os, m_0 \\Os, i_1 \\Os, \\Tc c_1,}{, j_0 \\Os, m_0 \\Os, i_1 \\Os, \\Tc c_2,},`
    ),
  ],
  [
    's6 m1 past mOc',
    p(
      `,i \\Pne j, i \\Oc i_1, m \\Oc m_1, Rc(i_1; m_1), j \\Oc j_0, m \\Oc m_0, m_1 \\Os, Rc(j_0; m_0), \\Bb{if(j_0 \\Pe m_0)}{, j_0 \\Os, m_0 \\Os, i_1 \\Os, \\Tc c_1,}{, j_0 \\Os, m_0 \\Os, i_1 \\Os, \\Tc c_2,},`
    ),
  ],
  [
    's7 m1 past Rc',
    p(
      `,i \\Pne j, i \\Oc i_1, m \\Oc m_1, Rc(i_1; m_1), j \\Oc j_0, m \\Oc m_0, Rc(j_0; m_0), m_1 \\Os, \\Bb{if(j_0 \\Pe m_0)}{, j_0 \\Os, m_0 \\Os, i_1 \\Os, \\Tc c_1,}{, j_0 \\Os, m_0 \\Os, i_1 \\Os, \\Tc c_2,},`
    ),
  ],
  ['B push m1', B],
] as const;

for (let i = 0; i < steps.length - 1; i++) {
  const [la, a] = steps[i]!;
  const [lb, b] = steps[i + 1]!;
  const t0 = Date.now();
  const j = just(154, a, b);
  const der = matchesDerivedBbTransition(a, b);
  console.log(`${i}: ${la}→${lb}: ${j ?? 'FAIL'}${der ? ' [der]' : ''} (${Date.now() - t0}ms)`);
}
