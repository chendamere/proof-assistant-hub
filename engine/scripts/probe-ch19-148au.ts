import { just, ensure, hypFor, stepsFor } from './ch19-lab';
import {
  matchesDerivedBbTransition,
  matchesCaseFocusOrMerge,
  matchesCommonArmFactor,
} from '../src/inferenceRules/caseFocus';

const hyp = hypFor(148);
const s = stepsFor(148, 'then');
const step = (l: string, a: string, b: string) => {
  const j = just(148, ensure(a), ensure(b), hyp);
  console.log(`${l}: ${j ?? 'FAIL'}`);
  return !!j;
};

const pfx = ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,';
const sfx = ', i_1 \\Pne i_2, j_1 \\Pne j_2,';

console.log('=== 143 path via m1b then unfactor ===');
{
  const A = ensure(s[143]!);
  const B = ensure(s[144]!);
  const m1b = ensure(
    pfx + 'i_1 \\nPu, \\Bb{j_1 \\Pu}{,}{, j_1 \\nPu,}, Rc(i_1; j_1), Rc(i_2; j_2)' + sfx
  );
  step('A→m1b', A, m1b);
  console.log('caseFocus A→m1b', matchesCaseFocusOrMerge(A, m1b));
  console.log('derived A→m1b', matchesDerivedBbTransition(A, m1b));

  // unfactor stepwise: push i1 nPu into both arms
  const u1 = ensure(
    pfx +
      '\\Bb{j_1 \\Pu}{, i_1 \\nPu,}{, i_1 \\nPu, j_1 \\nPu,}, Rc(i_1; j_1), Rc(i_2; j_2)' +
      sfx
  );
  // via null-20? condition is j1, atom i1 nPu — null-17/18/19 for i nPu?
  step('m1b→u1', m1b, u1);
  console.log('factor m1b→u1', matchesCommonArmFactor(m1b, u1));
  console.log('derived m1b→u1', matchesDerivedBbTransition(m1b, u1));

  // push Rc1
  const u2 = ensure(
    pfx +
      '\\Bb{j_1 \\Pu}{, i_1 \\nPu, Rc(i_1; j_1),}{, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1),}, Rc(i_2; j_2)' +
      sfx
  );
  step('u1→u2', u1, u2);
  console.log('factor u1→u2', matchesCommonArmFactor(u1, u2));

  const u3 = ensure(
    pfx +
      '\\Bb{j_1 \\Pu}{, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2),}{, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2),}' +
      sfx
  );
  step('u2→u3', u2, u3);
  console.log('factor u2→u3', matchesCommonArmFactor(u2, u3));

  // push sfx Pnes into arms
  const u4 = ensure(
    pfx +
      '\\Bb{j_1 \\Pu}{, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},'
  );
  step('u3→u4/B', u3, u4);
  console.log('factor u3→u4', matchesCommonArmFactor(u3, u4));
  step('u4=B', u4, B);

  // try bigger chunks via derived factor
  step('m1b→B direct', m1b, B);
  console.log('factor m1b→B', matchesCommonArmFactor(m1b, B));
  console.log('derived m1b→B', matchesDerivedBbTransition(m1b, B));

  // push all trailing at once: i1 nPu + Rcs + sfx
  const big = ensure(
    pfx +
      '\\Bb{j_1 \\Pu}{, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},'
  );
  // from m1b push i1 first then rest as block
  const m1c = ensure(
    ',\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{j_1 \\Pu}{, i_1 \\nPu,}{, i_1 \\nPu, j_1 \\nPu,}, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,'
  );
  step('m1b→m1c', m1b, m1c);
  console.log('factor m1b→m1c', matchesCommonArmFactor(m1b, m1c));
}

console.log('\n=== 144 factor path ===');
{
  const A = ensure(s[144]!);
  const B = ensure(s[145]!);
  // A→m1 worked (factor i1 nPu)
  const m1 = ensure(
    pfx +
      'i_1 \\nPu, \\Bb{j_1 \\Pu}{, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},'
  );
  step('A→m1', A, m1);

  // need to bubble i1 nPu left past In Ps / Pne, AND factor Rcs and Pnes out of Bb
  // B = i1 nPu, In Ps, Pne, Bb{j1 Pu}{,}{j1 nPu,}, Rc, Pne

  // factor suffix Rcs+Pnes out first while i1 still in arms? 
  // Actually A has i1 in both arms. Factor i1 first (done m1), then factor suffix from m1:
  const m1s = ensure(
    pfx +
      'i_1 \\nPu, \\Bb{j_1 \\Pu}{,}{, j_1 \\nPu,}, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,'
  );
  step('m1→m1s', m1, m1s);
  console.log('factor m1→m1s', matchesCommonArmFactor(m1, m1s));
  console.log('derived m1→m1s', matchesDerivedBbTransition(m1, m1s));

  // now bubble i1 nPu left past In Ps and Pnes
  const b1 = ensure(
    ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{j_1 \\Pu}{,}{, j_1 \\nPu,}, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,'
  );
  step('m1s→b1', m1s, b1);
  step('b1=B', b1, B);

  // alt: factor all at once via multi
  // try A → m1s via factor of i1 + suffix in steps of one shared item
  const f1 = ensure(
    pfx +
      'i_1 \\nPu, \\Bb{j_1 \\Pu}{, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2,}{, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2,}, j_1 \\Pne j_2,'
  );
  const f2 = ensure(
    pfx +
      'i_1 \\nPu, \\Bb{j_1 \\Pu}{, Rc(i_1; j_1), Rc(i_2; j_2),}{, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2),}, i_1 \\Pne i_2, j_1 \\Pne j_2,'
  );
  const f3 = ensure(
    pfx +
      'i_1 \\nPu, \\Bb{j_1 \\Pu}{, Rc(i_1; j_1),}{, j_1 \\nPu, Rc(i_1; j_1),}, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,'
  );
  const f4 = ensure(
    pfx +
      'i_1 \\nPu, \\Bb{j_1 \\Pu}{,}{, j_1 \\nPu,}, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,'
  );
  let cur = m1;
  for (const [lab, n] of [
    ['f1', f1],
    ['f2', f2],
    ['f3', f3],
    ['f4', f4],
  ] as const) {
    step(`144 ${lab}`, cur, n);
    console.log('  factor', matchesCommonArmFactor(cur, n), 'derived', matchesDerivedBbTransition(cur, n));
    cur = n;
  }
  step('f4→b1', f4, b1);
}

console.log('\n=== 145 drop Bb via 53+4 ===');
{
  const A = ensure(s[145]!);
  const B = ensure(s[146]!);
  const mEmpty = ensure(
    ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{j_1 \\Pu}{,}{,}, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,'
  );
  const mEmptyIf = ensure(
    ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(j_1 \\Pu)}{,}{,}, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,'
  );
  step('A→mEmpty', A, mEmpty);
  step('A→mEmptyIf', A, mEmptyIf);
  step('mEmpty→B', mEmpty, B);
  step('mEmptyIf→B', mEmptyIf, B);
  console.log('caseFocus A→B', matchesCaseFocusOrMerge(A, B));
  console.log('derived A→B', matchesDerivedBbTransition(A, B));

  // via focus to j1 nPu then... can't cancel
  const focused = ensure(
    ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,'
  );
  step('A→focused', A, focused);
  console.log('caseFocus A→focused', matchesCaseFocusOrMerge(A, focused));
}

// Also check library rules for i nPu into Bb
console.log('\n=== null rules for nPu into Bb ===');
{
  // scan likely: null-17,18,19 similar to 20
  const A = ensure(pfx + 'i_1 \\nPu, \\Bb{j_1 \\Pu}{,}{, j_1 \\nPu,}, Rc(i_1; j_1),');
  const B = ensure(pfx + '\\Bb{j_1 \\Pu}{, i_1 \\nPu,}{, i_1 \\nPu, j_1 \\nPu,}, Rc(i_1; j_1),');
  step('i nPu into Bb{j}', A, B);
}
