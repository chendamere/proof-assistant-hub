import { just, hypFor, stepsFor } from './ch19-lab';

const TH = 148;
const hyp = hypFor(148);
const step = (l: string, a: string, b: string) => {
  const j = just(TH, a, b, hyp);
  console.log(`${l}: ${j ?? 'FAIL'}`);
  return !!j;
};

// then@5 full path inside Bb
{
  console.log('=== then@5 path ===');
  const fals =
    ', \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  const wrap = (t: string) => `,\\Bb{if(j_1 \\Pu)}{${t}}{${fals}},`;
  const a = ', \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, j_1 \\Pu, Rc(i_2; j_2),';
  const m1 = ', \\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, j_1 \\Pu, Rc(i_2; j_2),';
  const m2 = ', \\In \\Ps i_1, i_1 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\Pu, Rc(i_2; j_2),';
  const m3 = ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\Pu, Rc(i_2; j_2),';
  step('A→m1', wrap(a), wrap(m1));
  step('m1→m2', wrap(m1), wrap(m2));
  step('m2→m3', wrap(m2), wrap(m3));
}

// then@8 goal intro — mirror base path inside true arm
{
  console.log('\n=== then@8 path ===');
  const fals =
    ', \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  const wrap = (t: string) => `,\\Bb{if(j_1 \\Pu)}{${t}}{${fals}},`;
  // start: ,i_1 nPu, In Ps i_1, i_1 Pne i_2, j_1 Pne j_2, j_2 Pu,
  // want:  ,i_1 nPu, In Ps i_1, i_1 Pne i_2, j_1 Pne j_2, j_2 Pu, i_1 Pne i_2, j_1 Pne j_2,
  const path = [
    ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, j_2 \\Pu,',
    ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\Pne i_2, j_1 \\Pne j_2, j_2 \\Pu,', // 133
    ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pne i_2, j_2 \\Pu,', // 82
    ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\Pne j_2, i_1 \\Pne i_2, j_2 \\Pu,', // 133
    ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pne i_2, j_1 \\Pne j_2, j_2 \\Pu,', // 82
    ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pne i_2, j_2 \\Pu, j_1 \\Pne j_2,', // 105
    ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, j_2 \\Pu, i_1 \\Pne i_2, j_1 \\Pne j_2,', // 105
  ];
  for (let i = 0; i < path.length - 1; i++) {
    step(`p${i}→${i + 1}`, wrap(path[i]!), wrap(path[i + 1]!));
  }
}

// then@11 factor common prefix
{
  console.log('\n=== then@11 ===');
  const s = stepsFor(148, 'then');
  step('direct', s[11]!, s[12]!);
  // try mid: push false-side prefix out? or use commonArm helpers
}

// then@15/16 case
{
  console.log('\n=== then@15-16 ===');
  const s = stepsFor(148, 'then');
  step('15→16', s[15]!, s[16]!);
  step('16→17', s[16]!, s[17]!);
  // Maybe split 15→16: first push into arms without branch append
  const mid =
    ',\\Bb{if(j_1 \\Pu)}{, i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
  step('15→mid (no branch)', s[15]!, mid);
  step('mid→16', mid, s[16]!);
  step('mid→17', mid, s[17]!);
}

// then@17-18
{
  console.log('\n=== then@17-18 ===');
  const A =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  const B =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu,i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  const m1 =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  const m2 =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\nPu, j_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  const m3 =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, j_1 \\nPu, i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  step('A→m1', A, m1);
  step('m1→m2', m1, m2);
  step('m2→m3/B', m2, B);

  const C =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_2 \\nPu, j_2 \\nPu,i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  // transfer first nPu pair using 138 — need adjacency
  const t1 =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, j_1 \\nPu,i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  step('B→t1 move i nPu to Pne', B, t1);
  const t2 =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, i_2 \\nPu, j_1 \\Pne j_2, j_1 \\nPu,i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  step('t1→t2 138', t1, t2);
}
