import { just, stepsFor, fingerprint } from './ch19-lab';
import {
  matchesPeWitnessTcDistribute,
  matchesDropPeBesideTc,
} from '../src/inferenceRules/caseFocus';

const s = stepsFor(140, 'flat');
console.log('13 helper', matchesPeWitnessTcDistribute(s[13]!, s[14]!));
console.log('13 just', just(140, s[13]!, s[14]!));
console.log('14 helper', matchesDropPeBesideTc(s[14]!, s[15]!));
console.log('14 just', just(140, s[14]!, s[15]!));
console.log('18 helper', matchesPeWitnessTcDistribute(s[18]!, s[19]!));
