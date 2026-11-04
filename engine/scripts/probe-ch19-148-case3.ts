import { just, ensure, hypFor } from './ch19-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const hyp = hypFor(148);
function chk(lab: string, a: string, b: string) {
  const j = just(148, a, b, hyp);
  const d = matchesDerivedBbTransition(ensure(a), ensure(b));
  console.log(`${lab}: ${j ?? 'FAIL'} der=${d}`);
}

const F =
  '{, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
const wrap = (t: string, f = F) => `,\\Bb{if(j_1 \\Pu)}{${t}}${f}`;

const pushedPref = wrap(
  ', \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,'
);

// bubble nPu to front in true arm
const t1 = wrap(
  ', \\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,'
);
const t2 = wrap(
  ', \\In \\Ps i_1, i_1 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,'
);
const t3 = wrap(
  ', i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,'
);
chk('pref→t1', pushedPref, t1);
chk('t1→t2', t1, t2);
chk('t2→t3', t2, t3);

const cleanF =
  '{, j_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
const clean = wrap(
  ', i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,',
  cleanF
);
chk('t3→clean', t3, clean);

// exact false arm as focus target
const focused =
  ', j_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
chk('clean→focused', clean, focused);
console.log('clean ensure', ensure(clean));
console.log('focused ensure', ensure(focused));
console.log('der clean→focused', matchesDerivedBbTransition(ensure(clean), ensure(focused)));

// try focused without leading space variants
const focused2 =
  ',j_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
chk('clean→focused2', clean, focused2);
