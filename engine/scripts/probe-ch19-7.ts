import { just } from './ch19-lab';
import { matchesPeCopyIntoPuFalseArm } from '../src/inferenceRules/caseFocus';

const r = String.raw;
const ctx7 = (t: string, f: string) =>
  r`,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pu}{,${t},}{,${f},},i_0 \Os,j_0 \Os,`;

const L = ctx7(r`i_0 \nPe j_0`, r`j_0 \Pu,i_0 \nPe j_0`);
const drop = ctx7(r`i_0 \nPe j_0`, r`j_0 \Pu`); // book step 5
const R3 = ctx7(r`i_0 \nPe j_0`, r`j_0 \Pu,i_0 \nPu`);
const R4 = ctx7(r`i_0 \nPe j_0`, r`i_0 \nPu,j_0 \Pu`);

console.log('L→drop peCopy?', matchesPeCopyIntoPuFalseArm(L, drop));
console.log('L→drop just:', just(7, L, drop));
console.log('drop→L peCopy?', matchesPeCopyIntoPuFalseArm(drop, L));
console.log('drop→L just:', just(7, drop, L));

// Can we skip 3,4 and go L → drop, then continue book from 5?
const s6 = ctx7(r`i_0 \Pu,i_0 \nPe j_0`, r`j_0 \Pu`);
const s7 = ctx7(r`i_0 \Pu,j_0 \nPu`, r`j_0 \Pu`);
const s8 = ctx7(r`j_0 \nPu`, r`j_0 \Pu`);
console.log('\npath L→drop→6→7→8');
for (const [a, b, lab] of [
  [L, drop, 'L→drop'],
  [drop, s6, '5→6'],
  [s6, s7, '6→7'],
  [s7, s8, '7→8'],
] as const) {
  console.log(` ${lab}: ${just(7, a, b) ?? 'FAIL'}`);
}
