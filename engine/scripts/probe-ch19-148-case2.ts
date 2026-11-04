import { just, ensure, hypFor, stepsFor } from './ch19-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const hyp = hypFor(148);
const s = stepsFor(148, 'then');
const c24 = s[24]!;
const c26 = s[26]!;

function chk(lab: string, a: string, b: string) {
  const j = just(148, a, b, hyp);
  const d = matchesDerivedBbTransition(ensure(a), ensure(b));
  console.log(`${lab}: ${j ?? 'FAIL'} der=${d}`);
  return !!(j || d);
}

// Path: reverse-factor common as PREFIX both arms, then reorder true, bifiu false, focus, reorder
const pushedPref =
  ',\\Bb{if(j_1 \\Pu)}{, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
chk('24→pushedPref (rev factor)', c24, pushedPref);

const trueNpuFirst =
  ',\\Bb{if(j_1 \\Pu)}{, i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
chk('pushedPref→trueNpuFirst', pushedPref, trueNpuFirst);

const clean =
  ',\\Bb{if(j_1 \\Pu)}{, i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
chk('trueNpuFirst→clean bifiu', trueNpuFirst, clean);

const focused =
  ', j_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
chk('clean→focused', clean, focused);

// reorder focused → c26: move j_1 nPu after i_1 nPu (past In Ps + Pne)
const r1 =
  ', \\In \\Ps i_1, j_1 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
const r2 =
  ', \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\nPu, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
const r3 =
  ', \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\nPu,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
const r4 =
  ', \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, j_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
chk('focused→r1', focused, r1);
chk('r1→r2', r1, r2);
chk('r2→r3', r2, r3);
chk('r3→r4/c26', r3, c26);
chk('r4≡c26', r4, c26);

// Also: can we go clean→c26 with fewer steps via focused mid only?
chk('focused→c26 direct', focused, c26);

// Factor align path for fail@20 — confirm 3 mids + derived
console.log('\n=== factor confirm ===');
const A = s[20]!;
const B = s[21]!;
const F = '{, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
const w = (t: string) => `,\\Bb{if(j_1 \\Pu)}{${t}}${F}`;
const a1 = w(', \\In \\Ps i_1, i_1 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\Pu, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,');
const a2 = w(', \\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, j_1 \\Pu, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,');
const a3 = w(', \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\Pu, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,');
chk('20→a1', A, a1);
chk('a1→a2', a1, a2);
chk('a2→a3', a2, a3);
chk('a3→21', a3, B);
