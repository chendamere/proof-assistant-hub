import { just, ensure, stepsFor, hypFor } from './ch19-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const hyp = hypFor(148);
const s = stepsFor(148, 'then');
const A = s[20]!;
const B = s[21]!;
const F =
  '{, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
const wrap = (t: string) => `,\\Bb{if(j_1 \\Pu)}{${t}}${F}`;

// Align true arm: move nPu after In Ps + Pne pairs (match false prefix)
const path = [
  A,
  wrap(', \\In \\Ps i_1, i_1 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\Pu, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,'),
  wrap(', \\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, j_1 \\Pu, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,'),
  wrap(', \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\Pu, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,'),
  // now both arms share prefix In Ps, i_1 Pne, j_1 Pne — factor all 3
  B,
];

for (let i = 0; i < path.length - 1; i++) {
  const a = path[i]!;
  const b = path[i + 1]!;
  const j = just(148, a, b, hyp);
  const d = matchesDerivedBbTransition(ensure(a), ensure(b));
  console.log(`${i}->${i + 1}: ${j ?? 'FAIL'} derived=${d}`);
}

// After align, try factor one-at-a-time
const aligned = path[3]!;
const f1 =
  ',\\In \\Ps i_1, \\Bb{if(j_1 \\Pu)}{, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\Pu, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
const f2 =
  ',\\In \\Ps i_1, i_1 \\Pne i_2, \\Bb{if(j_1 \\Pu)}{, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\Pu, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
const f3 = B;
console.log('\nfactor steps from aligned:');
for (const [lab, a, b] of [
  ['aligned→f1', aligned, f1],
  ['f1→f2', f1, f2],
  ['f2→B', f2, f3],
  ['aligned→B', aligned, B],
] as const) {
  console.log(
    lab,
    just(148, a, b, hyp) ?? 'FAIL',
    'der',
    matchesDerivedBbTransition(ensure(a), ensure(b))
  );
}

// Case: rewrite tex so 24→cleanPush→26 without Rq<1> concat
console.log('\n=== case rewrite ===');
const c24 = s[24]!;
const clean =
  ',\\Bb{if(j_1 \\Pu)}{, i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
const c26 = s[26]!;
console.log('24→clean', just(148, c24, clean, hyp) ?? 'FAIL', matchesDerivedBbTransition(ensure(c24), ensure(clean)));
console.log('clean→26', just(148, clean, c26, hyp) ?? 'FAIL', matchesDerivedBbTransition(ensure(clean), ensure(c26)));

// Maybe need mid: push common into arms without rewriting false to j_1 nPu first
const pushOnly =
  ',\\Bb{if(j_1 \\Pu)}{, i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
console.log('24→pushOnly', just(148, c24, pushOnly, hyp) ?? 'FAIL', matchesDerivedBbTransition(ensure(c24), ensure(pushOnly)));
console.log('pushOnly→clean', just(148, pushOnly, clean, hyp) ?? 'FAIL');

// false arm: introduce j_1 nPu via bifiu/52 style before push?
const withJnu =
  ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
console.log('24→withJnu', just(148, c24, withJnu, hyp) ?? 'FAIL');
console.log('withJnu→clean', just(148, withJnu, clean, hyp) ?? 'FAIL', matchesDerivedBbTransition(ensure(withJnu), ensure(clean)));
