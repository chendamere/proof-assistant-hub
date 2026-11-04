/**
 * Correct one-atom-at-a-time bubble of Os toward Bb, then derived push.
 */
import { just, ensure } from './ch19-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const p = (s: string) => ensure(s);
const head = `,i \\Pne j, i \\Oc i_1, m \\Oc m_1, Rc(i_1; m_1),`;
const bb = `\\Bb{if(j_0 \\Pe m_0)}{, j_0 \\Os, m_0 \\Os, \\Tc c_1,}{ j_0 \\Os, m_0 \\Os, \\Tc c_2,}`;
const bbI = `\\Bb{if(j_0 \\Pe m_0)}{, j_0 \\Os, m_0 \\Os, i_1 \\Os, \\Tc c_1,}{ j_0 \\Os, m_0 \\Os, i_1 \\Os, \\Tc c_2,}`;
const bbIM = `\\Bb{if(j_0 \\Pe m_0)}{, j_0 \\Os, m_0 \\Os, i_1 \\Os, m_1 \\Os, \\Tc c_1,}{ j_0 \\Os, m_0 \\Os, i_1 \\Os, m_1 \\Os, \\Tc c_2,}`;

const steps: [string, string][] = [
  ['A', p(`${head} i_1 \\Os, m_1 \\Os, j \\Oc j_0, m \\Oc m_0, Rc(j_0; m_0), ${bb}`)],
  // swap i1 Os with m1 Os
  ['swap Os', p(`${head} m_1 \\Os, i_1 \\Os, j \\Oc j_0, m \\Oc m_0, Rc(j_0; m_0), ${bb}`)],
  // i1 past j Oc
  ['i1/jOc', p(`${head} m_1 \\Os, j \\Oc j_0, i_1 \\Os, m \\Oc m_0, Rc(j_0; m_0), ${bb}`)],
  // i1 past m Oc
  ['i1/mOc', p(`${head} m_1 \\Os, j \\Oc j_0, m \\Oc m_0, i_1 \\Os, Rc(j_0; m_0), ${bb}`)],
  // i1 past Rc
  ['i1/Rc', p(`${head} m_1 \\Os, j \\Oc j_0, m \\Oc m_0, Rc(j_0; m_0), i_1 \\Os, ${bb}`)],
  // push i1 into Bb (derived commonArmFactor)
  ['push i1', p(`${head} m_1 \\Os, j \\Oc j_0, m \\Oc m_0, Rc(j_0; m_0), ${bbI}`)],
  // m1 past j Oc
  ['m1/jOc', p(`${head} j \\Oc j_0, m_1 \\Os, m \\Oc m_0, Rc(j_0; m_0), ${bbI}`)],
  // m1 past m Oc
  ['m1/mOc', p(`${head} j \\Oc j_0, m \\Oc m_0, m_1 \\Os, Rc(j_0; m_0), ${bbI}`)],
  // m1 past Rc
  ['m1/Rc', p(`${head} j \\Oc j_0, m \\Oc m_0, Rc(j_0; m_0), m_1 \\Os, ${bbI}`)],
  // push m1
  ['B', p(`${head} j \\Oc j_0, m \\Oc m_0, Rc(j_0; m_0), ${bbIM}`)],
];

for (let i = 0; i < steps.length - 1; i++) {
  const [la, a] = steps[i]!;
  const [lb, b] = steps[i + 1]!;
  const t0 = Date.now();
  // Prefer derived first (fast) for push steps
  if (lb.startsWith('push') || lb === 'B') {
    const der = matchesDerivedBbTransition(a, b);
    console.log(`${i}: ${la}→${lb}: ${der ? 'derived' : 'no-der'} (${Date.now() - t0}ms)`);
    if (!der) {
      const j = just(154, a, b);
      console.log(`   just: ${j ?? 'FAIL'} (${Date.now() - t0}ms)`);
    }
    continue;
  }
  const j = just(154, a, b);
  console.log(`${i}: ${la}→${lb}: ${j ?? 'FAIL'} (${Date.now() - t0}ms)`);
}
