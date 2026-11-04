import { just, stepsFor, ensure } from './ch19-lab';
import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';

const r = String.raw;
const s = stepsFor(128, 'flat');
const L = s[24]!;
const R = s[25]!;
console.log('L→R', just(128, L, R));
console.log('steps after', s.length - 25);

// dump remaining fails briefly
for (let i = 24; i < s.length - 1; i++) {
  const j = just(128, s[i]!, s[i + 1]!);
  if (!j) {
    console.log('FAIL@' + i);
    console.log('L', s[i]!.replace(/\s+/g, ' ').slice(0, 220));
    console.log('R', s[i + 1]!.replace(/\s+/g, ' ').slice(0, 220));
    break;
  }
}

// bare: change Pe target under Ps
console.log(
  'bare',
  just(
    128,
    r`,j_0 \Ps j_1,i_0 \Pe j_0,`,
    r`,j_0 \Ps j_1,i_0 \Pe j_1,`
  )
);
console.log(
  'bare Bb',
  just(
    128,
    r`,j_0 \Ps j_1,\Bb{i_0 \Pe j_0}{,\Tc c_1,}{,\Tc c_3,},`,
    r`,j_0 \Ps j_1,\Bb{i_0 \Pe j_1}{,\Tc c_1,}{,\Tc c_3,},`
  )
);

const all = [...axioms, ...definitions, ...theorems];
for (const h of all) {
  const t = h.leftSide + h.rightSide;
  if (/\\Ps/.test(t) && /\\Pe/.test(t) && h.id.includes('relationship')) {
    if (/\\Ps/.test(h.leftSide) && /\\Pe/.test(h.leftSide)) {
      console.log(h.id, h.leftSide, '<->', h.rightSide);
    }
  }
}
