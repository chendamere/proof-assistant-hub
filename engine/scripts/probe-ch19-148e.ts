import { just, ensure, stepsFor, hypFor } from './ch19-lab';

const TH = 148;
function step(label: string, a: string, b: string, hyp = hypFor(148)) {
  const j = just(TH, a, b, hyp);
  console.log(`${label}: ${j ?? 'FAIL'}`);
  return !!j;
}

// --- then@0: bubble nPu ---
{
  console.log('\n=== then@0 ===');
  const A = ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),';
  const B = ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2),';
  const m1 = ',\\In \\Ps i_1, i_1 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),';
  const m2 = ',\\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),';
  const m3 = ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2),';
  step('A→m1', A, m1);
  step('m1→m2', m1, m2);
  step('m2→m3', m2, m3);
  step('m3→B', m3, B);
  step('A→B direct', A, B);
}

// --- then@5: reorder nPu in true arm only ---
{
  console.log('\n=== then@5 ===');
  const A =
    ',\\Bb{if(j_1 \\Pu)}{, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, j_1 \\Pu, Rc(i_2; j_2),}{, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
  const B =
    ',\\Bb{if(j_1 \\Pu)}{,i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\Pu, Rc(i_2; j_2),}{, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
  step('direct', A, B);
  // mid: only move within true — maybe need focus then reorder
  const m1 =
    ',\\Bb{if(j_1 \\Pu)}{, \\In \\Ps i_1, i_1 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\Pu, Rc(i_2; j_2),}{, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
  step('A→m1', A, m1);
  step('m1→B', m1, B);
}

// --- then@8: introduce goal in true arm (like base@4) ---
{
  console.log('\n=== then@8 goal intro in arm ===');
  const A =
    ',\\Bb{if(j_1 \\Pu)}{,i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, j_2 \\Pu,}{, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
  const B =
    ',\\Bb{if(j_1 \\Pu)}{,i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, j_2 \\Pu, i_1 \\Pne i_2, j_1 \\Pne j_2,}{, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
  // reuse base path inside true arm
  const t0 = ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, j_2 \\Pu,';
  const t1 = ',i_1 \\nPu, \\In \\Ps i_1, j_1 \\Pne j_2, i_1 \\Pne i_2, j_2 \\Pu,'; // maybe
  // Inside arm after context stripped conceptually:
  const armA = ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, j_2 \\Pu,';
  const armM1 = ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, j_2 \\Pu, i_1 \\Pne i_2,';
  const armM2 = ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, j_2 \\Pu, i_1 \\Pne i_2, j_1 \\Pne j_2,';
  step('arm 133 i?', armA, armM1);
  step('arm 133 j?', armM1, armM2);
  // Try full Bb with one mid from base path adapted
  const m =
    ',\\Bb{if(j_1 \\Pu)}{,i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\Pne i_2, j_1 \\Pne j_2, j_2 \\Pu,}{, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
  step('A→dup i in arm', A, m);
}

// --- then@17 dup nPu ---
{
  console.log('\n=== then@17 dup nPu ===');
  const A =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  const B =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu,i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  step('direct', A, B);
  // null-56 style dup?
  const m1 =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  step('dup i nPu', A, m1);
  const m2 =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, j_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  step('dup j nPu', A, m2);
}

// --- then@18 transfer via 137 ---
{
  console.log('\n=== then@18 ===');
  const A =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu,i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  const B =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, j_2 \\nPu,i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  step('direct', A, B);
  const m1 =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, j_1 \\nPu,i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  step('i1→i2 nPu', A, m1);
  const m2 =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_2 \\nPu,i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  step('j1→j2 nPu', A, m2);
}

// hyp check for 24→25
{
  console.log('\n=== hyp 24→25 ===');
  const s = stepsFor(148, 'then');
  const hyp = {
    leftSide: ',\\In \\Pn i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),',
    rightSide:
      ',\\In \\Pn i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,',
  };
  console.log('with fixed hyp', just(148, s[24]!, s[25]!, hyp));
  console.log('with current hyp', just(148, s[24]!, s[25]!, hypFor(148)));
}
