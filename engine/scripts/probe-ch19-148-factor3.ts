import { stepsFor, just, hypFor, ensure } from './ch19-lab';
import { matchesDerivedBbTransition } from '../../engine/src/inferenceRules/caseFocus';

const hyp = hypFor(148);
const s = stepsFor(148, 'then');
console.log('n', s.length);

// Find first fail
for (let i = 0; i < s.length - 1; i++) {
  if (!just(148, s[i]!, s[i + 1]!, hyp)) {
    console.log('first fail', i);
    console.log('A', ensure(s[i]!));
    console.log('B', ensure(s[i + 1]!));
    console.log('derived', matchesDerivedBbTransition(ensure(s[i]!), ensure(s[i + 1]!)));
    console.log('just', just(148, s[i]!, s[i + 1]!, hyp));
    // try with if() fixed
    const Aif = ensure(s[i]!).replace(/\\Bb\{j_1 \\Pu\}/g, '\\Bb{if(j_1 \\Pu)}');
    const Bif = ensure(s[i + 1]!).replace(/\\Bb\{j_1 \\Pu\}/g, '\\Bb{if(j_1 \\Pu)}');
    console.log('with if derived', matchesDerivedBbTransition(Aif, Bif));
    console.log('with if just', just(148, Aif, Bif, hyp));
    break;
  }
}
