import { just, fingerprint, ensure, stepsFor } from './ch24-lab';
import {
  matchesDerivedBbTransition,
  matchesCaseFocusOrMerge,
  matchesNestedNullFocus,
} from '../src/inferenceRules/caseFocus';

const s = stepsFor(22, 'flat');
for (const hop of [2, 3, 4]) {
  const A = ensure(s[hop]!);
  const B = ensure(s[hop + 1]!);
  console.log('\nhop', hop);
  console.log('just', just(22, A, B));
  console.log('derived', matchesDerivedBbTransition(A, B));
  console.log('caseFocus', matchesCaseFocusOrMerge?.(A, B));
  console.log('nested', matchesNestedNullFocus?.(A, B));
  console.log('A', fingerprint(A));
  console.log('B', fingerprint(B));
}

// mid for hop2: add cond into one arm at a time
const A2 = s[2]!;
const B2 = s[3]!;
const mids2 = [
  ',\\Bb{m \\Ps j}{,m \\Ps j,m \\Ps n,Del(j),}{,m \\Ps n,Del(j),},',
  ',\\Bb{m \\Ps j}{,m \\Ps n,Del(j),}{,m \\nPs j,m \\Ps n,Del(j),},',
];
for (const M of mids2) {
  console.log('mid2', just(22, A2, M), just(22, M, B2), fingerprint(M));
}
