import { matchesCommonArmFactor, matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';
import { normalizeSpacing } from '../src/inferenceRules/utils';

function ensure(s: string) {
  let t = normalizeSpacing(s).trim();
  if (!t.startsWith(',')) t = ',' + t;
  if (!t.endsWith(',')) t = t + ',';
  return t;
}
const L2 = ensure(',i \\Pc j,\\Bb{i \\Pb j}{,i \\Pb j,}{,},');
const R2 = ensure(',\\Bb{i \\Pb j}{,i \\Pc j,i \\Pb j,}{,i \\Pc j,},');
const L12 = ensure(',\\Bb{i \\Pb j}{,i \\Pc j,\\Or,}{,i \\Pc j,},');
const R12 = ensure(',i \\Pc j,\\Bb{i \\Pb j}{,\\Or,}{,},');
console.log('s2', matchesCommonArmFactor(L2, R2), matchesDerivedBbTransition(L2, R2));
console.log('s12', matchesCommonArmFactor(L12, R12), matchesDerivedBbTransition(L12, R12));
