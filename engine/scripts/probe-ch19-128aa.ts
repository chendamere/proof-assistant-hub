import { just, stepsFor, checkPath } from './ch19-lab';
import { matchesPsPeCondSubstInBb, matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';
import { ensure } from './ch19-lab';

const s = stepsFor(128, 'flat');
const L = s[24]!;
const R = s[25]!;
console.log('helper', matchesPsPeCondSubstInBb(ensure(L), ensure(R)));
console.log('derived', matchesDerivedBbTransition(ensure(L), ensure(R)));
console.log('just', just(128, L, R));

const f = checkPath(128, s, null, false);
console.log(f < 0 ? 'PASS' : 'FAIL@' + f);
if (f >= 0) {
  console.log('next L', s[f]!.replace(/\s+/g, ' ').slice(0, 180));
  console.log('next R', s[f + 1]!.replace(/\s+/g, ' ').slice(0, 180));
  console.log('next just', just(128, s[f]!, s[f + 1]!));
}
