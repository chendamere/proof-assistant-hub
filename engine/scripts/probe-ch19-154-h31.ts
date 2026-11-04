import { ensure, stepsFor, fingerprint } from './ch19-lab';
import {
  matchesPnePeCondSubstInBb,
  matchesDerivedBbTransition,
} from '../src/inferenceRules/caseFocus';

const s = stepsFor(154, 'flat');
const A = ensure(s[31]!);
const B = ensure(s[32]!);
console.log('L', fingerprint(A));
console.log('R', fingerprint(B));
console.log('pnePe', matchesPnePeCondSubstInBb(A, B));
console.log('der', matchesDerivedBbTransition(A, B));

// Manual: only Pe cond should differ
const A2 = A.replace('\\Bb{j_0 \\Pe m_0}', '\\Bb{i_1 \\Pe m_1}');
console.log('manual replace fp eq', fingerprint(A2) === fingerprint(B));
console.log('A2', fingerprint(A2));
