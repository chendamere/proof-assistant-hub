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

console.log('=== 142 undup ===');
{
  const A = ensure(s[142]!);
  const B = ensure(s[143]!);
  console.log('A', A);
  console.log('B', B);
  // bubble to adjacent dups then null-57 reverse
  const seq = [
    A,
    ensure(pfx + 'i_1 \\nPu, i_1 \\nPu, j_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)' + sfx),
    ensure(pfx + 'i_1 \\nPu, j_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)' + sfx),
    B,
  ];
  // alt: bubble j first
  const seq2 = [
    A,
    ensure(pfx + 'i_1 \\nPu, i_1 \\nPu, j_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)' + sfx),
  ];
  // try swap middle first: i1 j1 i1 j1 → i1 i1 j1 j1 via swap of positions 2-3
  const m1 = ensure(pfx + 'i_1 \\nPu, i_1 \\nPu, j_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)' + sfx);
  // maybe need intermediate: i1 nPu, i1 nPu, j1 nPu, j1 nPu via two swaps
  // A: i1, j1, i1, j1
  // → i1, i1, j1, j1 : swap j1 with second i1
  step('142 A→m1', A, m1);
  // via mid: i1 i1 j1 j1 needs adjacent swap of j1 and i1
  const mid = ensure(pfx + 'i_1 \\nPu, i_1 \\nPu, j_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)' + sfx);
  // Wait A is already i1 j1 i1 j1. Swap atoms 2 and 3: i1 i1 j1 j1 — that's swap-next-next or null-45?
  const a2 = ensure(pfx + 'i_1 \\nPu, i_1 \\nPu, j_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)' + sfx);
  // try stepwise: first make i1 i1 adjacent by moving second i1 left past j1
  const t1 = ensure(pfx + 'i_1 \\nPu, i_1 \\nPu, j_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)' + sfx);
  // Actually: A = i1 j1 i1 j1
  // Hop1: swap positions 2-3 → i1 i1 j1 j1  (null-45 for nPu nPu? or swap of different kinds)
  step('142 swap to adj', A, ensure(pfx + 'i_1 \\nPu, i_1 \\nPu, j_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)' + sfx));
  // maybe need: i1 j1 i1 j1 → i1 i1 j1 j1 is just swapping adjacent j1 and i1
  // Or via: i1 j1 i1 j1 → i1 i1 j1 j1 with null-45 if same type... they're different.

  // Try undup one at a time without full adjacent:
  // Direct undup of non-adjacent? unlikely.
  // Path: i1 j1 i1 j1 → i1 i1 j1 j1 → i1 j1 j1 → i1 j1
  const p = [
    A,
    ensure(pfx + 'i_1 \\nPu, i_1 \\nPu, j_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)' + sfx),
    ensure(pfx + 'i_1 \\nPu, j_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)' + sfx),
    ensure(pfx + 'i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)' + sfx),
  ];
  for (let i = 0; i < p.length - 1; i++) step(`142p${i}`, p[i]!, p[i + 1]!);
  step('142p end=B', p[p.length - 1]!, B);

  // alt path: undup i1 first when not fully adjacent - move second i1 next to first
  // A: i1 j1 i1 j1 → i1 i1 j1 j1 done above
  // try: A → i1 j1 j1 i1 → ...
  const q = [
    A,
    ensure(pfx + 'i_1 \\nPu, j_1 \\nPu, j_1 \\nPu, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)' + sfx),
    ensure(pfx + 'i_1 \\nPu, j_1 \\nPu, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)' + sfx),
    // now undup? still not dup adjacent for i1
  ];
  for (let i = 0; i < q.length - 1; i++) step(`142q${i}`, q[i]!, q[i + 1]!);
}

console.log('\n=== 143 Bb intro ===');
{
  const A = ensure(s[143]!);
  const B = ensure(s[144]!);
  console.log('A', A);
  console.log('B', B);
  console.log('derived A→B', matchesDerivedBbTransition(A, B));
  console.log('factor A→B', matchesCommonArmFactor(A, B));
  console.log('caseFocus A→B', matchesCaseFocusOrMerge(A, B));

  // null-53 reverse: j1 nPu, rest → Bb{if(j1 Pu)}{empty?}{j1 nPu, rest}
  // But B has i1 nPu and rest IN both arms, and bare Bb{j1 Pu}
  // So: first introduce Bb with j1 nPu only in false, rest outside; then unfactor rest into arms

  const m1 = ensure(
    pfx +
      'i_1 \\nPu, \\Bb{if(j_1 \\Pu)}{,}{, j_1 \\nPu,}, Rc(i_1; j_1), Rc(i_2; j_2)' +
      sfx
  );
  const m1b = ensure(
    pfx +
      'i_1 \\nPu, \\Bb{j_1 \\Pu}{,}{, j_1 \\nPu,}, Rc(i_1; j_1), Rc(i_2; j_2)' +
      sfx
  );
  const m2 = ensure(
    pfx +
      '\\Bb{if(j_1 \\Pu)}{, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},'
  );
  const m2b = ensure(
    pfx +
      '\\Bb{j_1 \\Pu}{, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, i_1 \\nPu, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},'
  );
  // A has j1 nPu after i1 nPu — apply 53 to j1 with rest = i1 nPu + Rc + sfx? but i1 is BEFORE j1
  // Need j1 nPu at front of the fragment being wrapped
  const mReorder = ensure(
    pfx + 'j_1 \\nPu, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2)' + sfx
  );
  step('143 A→reorder', A, mReorder);
  const mWrap = ensure(
    pfx +
      '\\Bb{if(j_1 \\Pu)}{,}{, j_1 \\nPu, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},'
  );
  const mWrap2 = ensure(
    pfx +
      '\\Bb{if(j_1 \\Pu)}{, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, i_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},'
  );
  // After reorder j1 first: null-53 reverse adds Bb with empty true and j1 nPu+rest false
  step('143 reorder→wrap', mReorder, mWrap);
  step('143 reorder→wrap2', mReorder, mWrap2);
  step('143 A→m1', A, m1);
  step('143 A→m1b', A, m1b);
  step('143 A→m2', A, m2);
  step('143 A→m2b', A, m2b);
  step('143 A→B', A, B);
  console.log('derived A→m2b', matchesDerivedBbTransition(A, m2b));
  console.log('derived A→m2', matchesDerivedBbTransition(A, m2));
  console.log('derived A→m1', matchesDerivedBbTransition(A, m1));
  console.log('derived reorder→wrap', matchesDerivedBbTransition(mReorder, mWrap));
  console.log('derived reorder→wrap2', matchesDerivedBbTransition(mReorder, mWrap2));
  console.log('factor mWrap→B?', matchesCommonArmFactor(mWrap, B));
  console.log('derived mWrap→B', matchesDerivedBbTransition(mWrap, B));
  console.log('derived mWrap2→B', matchesDerivedBbTransition(mWrap2, B));
  step('143 m2b→B', m2b, B);
  step('143 m2→B', m2, B);
}

console.log('\n=== 144 factor ===');
{
  const A = ensure(s[144]!);
  const B = ensure(s[145]!);
  console.log('A', A);
  console.log('B', B);
  console.log('derived', matchesDerivedBbTransition(A, B));
  console.log('factor', matchesCommonArmFactor(A, B));
  step('144', A, B);

  // stepwise factor
  const m1 = ensure(
    pfx +
      'i_1 \\nPu, \\Bb{j_1 \\Pu}{, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},'
  );
  const m2 = ensure(
    ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{j_1 \\Pu}{, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,},'
  );
  const m3 = ensure(
    ',i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{j_1 \\Pu}{,}{, j_1 \\nPu,}, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,'
  );
  step('144 A→m1', A, m1);
  console.log('factor A→m1', matchesCommonArmFactor(A, m1));
  console.log('derived A→m1', matchesDerivedBbTransition(A, m1));
  step('144 m1→m2', m1, m2);
  console.log('factor m1→m2', matchesCommonArmFactor(m1, m2));
  step('144 m2→m3/B', m2, m3);
  console.log('factor m2→m3', matchesCommonArmFactor(m2, m3));
  console.log('derived m2→m3', matchesDerivedBbTransition(m2, m3));
  step('144 m3=B', m3, B);
}

console.log('\n=== 145 drop Bb ===');
{
  const A = ensure(s[145]!);
  const B = ensure(s[146]!);
  console.log('A', A);
  console.log('B', B);
  console.log('derived', matchesDerivedBbTransition(A, B));
  console.log('caseFocus', matchesCaseFocusOrMerge(A, B));
  console.log('factor', matchesCommonArmFactor(A, B));
  step('145', A, B);

  // via null-55? that picks false arm keeping j1 nPu — wrong direction
  // Need: Bb{j Pu}{,}{j nPu,} ↔ empty
  // Look for library rule
}
