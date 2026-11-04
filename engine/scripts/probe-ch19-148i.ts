import { just, ensure, hypFor } from './ch19-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const TH = 148;
const hyp = hypFor(148);
const step = (l: string, a: string, b: string) => {
  const j = just(TH, a, b, hyp);
  const d = matchesDerivedBbTransition(ensure(a), ensure(b));
  console.log(`${l}: ${j ?? 'FAIL'}${d ? ' [derived]' : ''}`);
  return !!j;
};

// FAIL 20: reorder true then factor
{
  console.log('=== FAIL 20 ===');
  const fals =
    ', \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  const wrap = (t: string) => `,\\Bb{if(j_1 \\Pu)}{${t}}{${fals}},`;
  const a =
    ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\Pu, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,';
  const m1 =
    ',\\In \\Ps i_1, i_1 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\Pu, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,';
  const m2 =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, j_1 \\Pu, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,';
  const m3 =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\Pu, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,';
  const fact =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{,i_1 \\nPu, j_1 \\Pu, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
  step('A→m1', wrap(a), wrap(m1));
  step('m1→m2', wrap(m1), wrap(m2));
  step('m2→m3', wrap(m2), wrap(m3));
  step('m3→fact', wrap(m3), fact);
}

// FAIL 24: unfactor + add j_1 nPu in false, clean (no Rq<1>)
{
  console.log('\n=== FAIL 24 clean unfactor ===');
  const A =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
  // add j_1 nPu in false while still factored
  const mAdd =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
  const mid2 =
    ',\\Bb{if(j_1 \\Pu)}{, i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
  const branch =
    ', j_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  const branch2 =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  step('A→mAdd', A, mAdd);
  step('A→mid2 direct unfactor', A, mid2);
  step('mAdd→mid2', mAdd, mid2);
  step('mid2→branch focus', mid2, branch);
  step('branch→branch2', branch, branch2);
  step('mid2→branch2', mid2, branch2);
}

// FAIL 26 dup
{
  console.log('\n=== FAIL 26-28 ===');
  const A =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  const m1 =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  const m2 =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\nPu, j_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  const B =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu,i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  step('A→m1', A, m1);
  step('m1→m2', m1, m2);
  step('m2→B', m2, B);

  // transfer first pair to i2/j2 via 138 — need adjacency
  const t1 =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, j_1 \\nPu,i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  step('B→t1', B, t1);
  const t2 =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, i_2 \\nPu, j_1 \\Pne j_2, j_1 \\nPu,i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  step('t1→t2 138i', t1, t2);
  const t3 =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, i_2 \\nPu, j_1 \\Pne j_2, j_1 \\nPu, j_2 \\nPu, i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  // hmm need j transfer: j_1 Pne j_2, j_1 nPu → j_2 nPu. Currently after t2: i2 nPu, j1 Pne, j1 nPu
  const t2b =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, j_1 \\nPu,i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  step('t2→t2b', t2, t2b);
  const t2c =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, j_2 \\nPu,i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  step('t2b→t2c 138j', t2b, t2c);
}

// FAIL 32 Ps→Pn
{
  console.log('\n=== FAIL 32 fold Ps→Pn ===');
  const A =
    ',\\In \\Ps i_1,i_1 \\nPu,i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2,Rc(i_1; j_1), Rc(i_2; j_2),';
  const B =
    ',i_1 \\nPu,i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, \\In \\Pn i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,Rc(i_1; j_1), Rc(i_2; j_2),';
  step('direct', A, B);
  const m1 =
    ',i_1 \\nPu, \\In \\Ps i_1,i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2,Rc(i_1; j_1), Rc(i_2; j_2),';
  step('A→m1 bubble nPu', A, m1);
  const m2 =
    ',i_1 \\nPu,i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,Rc(i_1; j_1), Rc(i_2; j_2),';
  step('m1→m2 pack', m1, m2);
  step('m2→B Ps→Pn', m2, B);
}
