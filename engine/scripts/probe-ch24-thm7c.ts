import { just, fingerprint, indexFor, ensure } from './ch24-lab';
import { getRulesForTransition } from '../src/inferenceRules/ruleIndex';
import { checkInferenceRules } from '../src/inferenceRules';

const start = ',j \\Pn m,m \\Op,Del(j),';
const goal = ',j \\Pn m,Del(j),';

// What rules could justify start -> something with On?
const withOn = ',j \\Pn m,m \\Op,m \\On,Del(j),';
const withOnOp = ',j \\Pn m,m \\Op,m \\On,m \\Op,Del(j),';
const cancel = ',j \\Pn m,m \\On,m \\Op,Del(j),';

console.log('start->withOn', just(7, start, withOn));
console.log('start->withOnOp', just(7, start, withOnOp));
console.log('withOnOp->withOn', just(7, withOnOp, withOn));
console.log('withOn->cancel', just(7, withOn, cancel));
console.log('cancel->goal', just(7, cancel, goal));
console.log('withOnOp->cancel', just(7, withOnOp, cancel));
console.log('withOnOp->goal', just(7, withOnOp, goal));

// Try double create then cancel twice?
const double = ',j \\Pn m,m \\Op,m \\On,m \\Op,m \\On,m \\Op,Del(j),';
console.log('start->double', just(7, start, double));
console.log('withOnOp->double', just(7, withOnOp, double));

// Beam: from withOnOp, what can we reach toward cancel/goal?
const mids = [
  ',j \\Pn m,m \\On,m \\Op,m \\Op,Del(j),',
  ',j \\Pn m,m \\Op,m \\Op,m \\On,Del(j),',
  ',m \\Op,j \\Ps m,m \\On,m \\Op,Del(j),',
  ',j \\Pn m,m \\On,m \\Op,Del(j),m \\Op,',
  ',j \\Pn m,Del(j),m \\On,m \\Op,',
  ',j \\Pn m,m \\On,Del(j),m \\Op,',
];
for (const M of mids) {
  console.log('\n', fingerprint(M));
  console.log('  fromOnOp', just(7, withOnOp, M));
  console.log('  toCancel', just(7, M, cancel));
  console.log('  toGoal', just(7, M, goal));
  console.log('  toWithOn', just(7, M, withOn));
}
