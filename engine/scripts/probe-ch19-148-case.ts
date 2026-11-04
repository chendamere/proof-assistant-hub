import { just, ensure, hypFor, stepsFor } from './ch19-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const hyp = hypFor(148);
const s = stepsFor(148, 'then');
const c24 = s[24]!;
const c26 = s[26]!; // desired after reorder of false arm

const pushOnly =
  ',\\Bb{if(j_1 \\Pu)}{, i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
const clean =
  ',\\Bb{if(j_1 \\Pu)}{, i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
const focused =
  ', j_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';

function chk(lab: string, a: string, b: string) {
  const j = just(148, a, b, hyp);
  const d = matchesDerivedBbTransition(ensure(a), ensure(b));
  console.log(`${lab}: ${j ?? 'FAIL'} der=${d}`);
  return !!(j || d);
}

// Try push one common atom at a time from 24
const t0 = ', i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,';
const f0 = ',i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
const bb = (t: string, f: string) => `,\\Bb{if(j_1 \\Pu)}{${t}}{${f}},`;

// Stepwise: first move In Ps into both arms in correct slots
const p1 = bb(
  ', i_1 \\nPu, \\In \\Ps i_1, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,',
  ', \\In \\Ps i_1,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),'
);
const outer1 = ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, ' + bb(t0, f0).slice(1); // same as 24
console.log('24 fingerprint check', ensure(c24) === ensure(',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},'));

// From 24 drop outer and push — try mid with only In Ps pushed
const mPs =
  ', i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{, i_1 \\nPu, \\In \\Ps i_1, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, \\In \\Ps i_1,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
chk('24→mPs', c24, mPs);

const mPs2 =
  ', i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{, \\In \\Ps i_1, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, \\In \\Ps i_1,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
chk('24→mPs2 (Ps prefix both)', c24, mPs2);
chk('mPs2→factor back?', mPs2, ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},');

// Reorder true: nPu after where common goes — make common prefixable
const reT =
  ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu,}{,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
chk('24→reT move nPu end', c24, reT);

// Try: introduce j_1 nPu in false first while common still out
const jnuOut =
  ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
chk('24→jnuOut', c24, jnuOut);
chk('jnuOut→clean via push?', jnuOut, clean);

// focus + reorder
chk('clean→focused', clean, focused);
chk('focused→26', focused, c26);
chk('clean→26', clean, c26);

// What does step 25 look like if we ignore garbage — just clean?
console.log('\nstep25 raw', s[25]!);
console.log('clean→step26', just(148, clean, c26, hyp));
