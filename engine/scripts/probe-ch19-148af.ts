import fs from 'fs';
import { just, ensure, hypFor, indexFor } from './ch19-lab';
import { checkInferenceRules } from '../src/inferenceRules';
import { getRulesForTransition } from '../src/inferenceRules/ruleIndex';

// How does Rc::52 hyp discharge work?
const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8')).proofs as Record<
  string,
  Array<{ hypothesis: { left: string; right: string }; then: string[] }>
>;

function findKey(part: string) {
  return Object.keys(ind).find((k) => k.includes(part))!;
}

{
  const k = findKey('Recursive_Function_Rc::52::');
  const p = ind[k]![0]!;
  console.log('Rc52 hyp', p.hypothesis);
  const then = p.then;
  // find hop that adds the extra i Ps j
  for (let i = 0; i < then.length - 1; i++) {
    const a = ensure(then[i]!);
    const b = ensure(then[i + 1]!);
    if (b.includes('i_1 \\Ps i_2') && a.split('i_1 \\Ps i_2').length < b.split('i_1 \\Ps i_2').length) {
      console.log('dup hop', i);
      console.log('A', a);
      console.log('B', b);
      // try with raw hyp
      const hyp = { leftSide: p.hypothesis.left, rightSide: p.hypothesis.right };
      const r = checkInferenceRules(a, b, hyp.leftSide, hyp.rightSide, {});
      console.log('raw hyp match', r.match);
      // opened hyp
      const openL = ensure(`,i_1 \\nPu, \\In \\Ps i_1, i_1 \\Ps i_2, j_1 \\Ps j_2, Rc(i_1;j_1), Rc(i_2;j_2),`);
      const openR = ensure(
        `,i_1 \\nPu, \\In \\Ps i_1, i_1 \\Ps i_2, j_1 \\Ps j_2, Rc(i_1;j_1), Rc(i_2;j_2), i_1 \\Ps i_2, j_1 \\Ps j_2,`
      );
      const r2 = checkInferenceRules(a, b, openL, openR, {});
      console.log('open hyp match', r2.match);
      break;
    }
  }
}

// For 148: can open hyp discharge?
{
  console.log('\n=== 148 open hyp ===');
  const openL = ensure(
    `,i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`
  );
  const openR = ensure(
    `,i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  const a = openL;
  const b = openR;
  const r = checkInferenceRules(a, b, openL, openR, {});
  console.log('self open', r.match);

  const hyp = hypFor(148)!;
  const r2 = checkInferenceRules(a, b, hyp.leftSide, hyp.rightSide, {});
  console.log('raw InPn hyp on open forms', r2.match);

  // with context nPu/On like current fail region but stay In Ps
  const A = ensure(
    `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`
  );
  const B = ensure(
    `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  // need i1 nPu at front for open hyp
  const A2 = ensure(
    `,i_1 \\nPu, \\In \\Ps i_1, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2),`
  );
  const B2 = ensure(
    `,i_1 \\nPu, \\In \\Ps i_1, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  const r3 = checkInferenceRules(A2, B2, openL, openR, {});
  console.log('ctx open hyp', r3.match);

  // What if we use just() with manually opened hyp?
  console.log('via just raw', just(148, A2, B2, hyp));
  console.log('via just open', just(148, A2, B2, { leftSide: openL, rightSide: openR }));
}

// Check how UI/lab expects hyp - search agent store or parent notes
{
  console.log('\n=== compare 148 tLast vs openR ===');
  const p = ind[findKey('Rules_of_Number_Equal_Relationship::148::')]![0]!;
  console.log('tLast', ensure(p.then[p.then.length - 1]!));
  console.log(
    'openR',
    ensure(
      `,i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
    )
  );
}
