import { just, hypFor, ensure, stepsFor } from './ch19-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const hyp = hypFor(148);
const step = (l: string, a: string, b: string) => {
  const j = just(148, a, b, hyp);
  console.log(`${l}: ${j ?? 'FAIL'}`);
  return !!j;
};

const u2 =
  ',\\Bb{if(j_1 \\Pu)}{, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\nPu, i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
const mid2 =
  ',\\Bb{if(j_1 \\Pu)}{, i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';

// reorder true first (false fixed as u2 false)
{
  console.log('=== u2→mid2 true reorder ===');
  const fals =
    ', \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\nPu, i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  const wrap = (t: string) => `,\\Bb{if(j_1 \\Pu)}{${t}}{${fals}},`;
  const t0 = ', \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,';
  const t1 = ', \\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,';
  const t2 = ', \\In \\Ps i_1, i_1 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,';
  const t3 = ', i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,';
  step('t0→t1', wrap(t0), wrap(t1));
  step('t1→t2', wrap(t1), wrap(t2));
  step('t2→t3', wrap(t2), wrap(t3));
}

// then false reorder
{
  console.log('=== false reorder ===');
  const tru =
    ', i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,';
  const wrap = (f: string) => `,\\Bb{if(j_1 \\Pu)}{${tru}}{${f}},`;
  const f0 = ', \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\nPu, i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  const f1 = ', \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\nPu, j_1 \\Pne j_2, i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  const f2 = ', \\In \\Ps i_1, j_1 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  const f3 = ', j_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  step('f0→f1', wrap(f0), wrap(f1));
  step('f1→f2', wrap(f1), wrap(f2));
  step('f2→f3', wrap(f2), wrap(f3));
  step('f3=mid2?', wrap(f3), mid2);
}

// fail 29 bubble
{
  console.log('\n=== fail29 ===');
  const A = ', j_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  const B =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  const r1 = ',\\In \\Ps i_1, j_1 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  const r2 = ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\nPu, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  const r3 = ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\nPu,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  step('A→r1', A, r1);
  step('r1→r2', r1, r2);
  step('r2→r3', r2, r3);
  step('r3→B', r3, B);
}

// fail 30 dup
{
  console.log('\n=== fail30 dup ===');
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
}

// fail 31 transfer
{
  console.log('\n=== fail31 transfer ===');
  const A =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu,i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  const B =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, j_2 \\nPu,i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  const t1 =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, j_1 \\nPu,i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  const t2 =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, i_2 \\nPu, j_1 \\Pne j_2, j_1 \\nPu,i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  const t3 =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, j_1 \\nPu,i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  const t4 =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, j_2 \\nPu,i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  step('A→t1', A, t1);
  step('t1→t2 138', t1, t2);
  step('t2→t3', t2, t3);
  step('t3→t4/B 138j', t3, B);
}
