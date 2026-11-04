import { just, ensure, stepsFor, hypFor, fingerprint } from './ch19-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const TH = 148;
const hypFixed = {
  leftSide: ',\\In \\Pn i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),',
  rightSide:
    ',\\In \\Pn i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,',
};

function step(l: string, a: string, b: string, hyp: any = hypFixed) {
  const j = just(TH, a, b, hyp);
  const d = matchesDerivedBbTransition(ensure(a), ensure(b));
  console.log(`${l}: ${j ?? 'FAIL'}${d && !j ? ' (derived raw? wait)' : ''}${d ? ' derived=Y' : ''}`);
  return !!j;
}

const s = stepsFor(148, 'then');

// then@11: reorder true then factor
{
  console.log('=== then@11 factor prep ===');
  const fals =
    ', \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';
  const wrap = (t: string) => `,\\Bb{if(j_1 \\Pu)}{${t}}{${fals}},`;
  // A true has nPu first; need Ps/Pne first
  const a = ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\Pu, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,';
  const m1 = ',\\In \\Ps i_1, i_1 \\nPu, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\Pu, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,';
  const m2 = ',\\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, j_1 \\Pu, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,';
  const m3 = ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\Pu, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,';
  const factored =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{,i_1 \\nPu, j_1 \\Pu, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
  step('A→m1', wrap(a), wrap(m1));
  step('m1→m2', wrap(m1), wrap(m2));
  step('m2→m3', wrap(m2), wrap(m3));
  step('m3→factored', wrap(m3), factored);
  step('book 11→12', s[11]!, s[12]!);
  console.log('fp book12', fingerprint(s[12]!));
  console.log('fp factored', fingerprint(factored));
}

// then@15 unfactor
{
  console.log('\n=== then@15 unfactor ===');
  const A = s[15]!;
  const mid =
    ',\\Bb{if(j_1 \\Pu)}{, i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
  // false with j_1 nPu (as in book pushed form)
  const mid2 =
    ',\\Bb{if(j_1 \\Pu)}{, i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
  step('15→mid unfactor same false', A, mid);
  step('15→mid2 book false', A, mid2);
  step('mid2→17', mid2, s[17]!);
  // also try: first add j_1 nPu into false while factored
  const addNpu =
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
  step('15→addNpu', A, addNpu);
  step('addNpu→mid2', addNpu, mid2);
}

// remaining fails with fixed hyp overview
{
  console.log('\n=== then fails with fixed hyp ===');
  const fails: number[] = [];
  for (let i = 0; i < s.length - 1; i++) {
    if (!just(TH, s[i]!, s[i + 1]!, hypFixed)) fails.push(i);
  }
  console.log('fails', fails.join(','));
}
