import { just, stepsFor, ensure } from './ch19-lab';
import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';

const r = String.raw;
const s = stepsFor(128, 'flat');
const L = s[14]!;
const R = s[15]!;
const Bb = r`\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,i_1 \Os,j_1 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,i_1 \Os,j_1 \Os,\Tc c_2,}`;
const pref = r`,i \Oc i_0,i \Oc i_1,j \Oc j_0,j \Oc j_1,i_0 \Ps i_1,j_0 \Ps j_1,Rc(i_0; j_0),Rc(i_1; j_1),`;

console.log('L→R', just(128, L, R));

// create i Ps adjacent to Oc first
const m0 = r`,i \Oc i_0,i \Oc i_1,i_0 \Ps i_1,j \Oc j_0,j \Oc j_1,i_0 \Ps i_1,j_0 \Ps j_1,Rc(i_0; j_0),Rc(i_1; j_1),${Bb},`;
console.log('L→m0', just(128, L, m0));

// create after existing Ps (duplicate via icmicn matching through?)
const m1 = r`${pref}i_0 \Ps i_1,${Bb},`;
const m2 = r`${pref}i_0 \Ps i_1,j_0 \Ps j_1,${Bb},`;
console.log('L→m1', just(128, L, m1));
console.log('m1→m2', just(128, m1, m2));
console.log('m2→R', just(128, m2, R), ensure(m2) === ensure(R));

// Ps past Rc bare
console.log('bare Ps/Rc', just(128, r`,i_0 \Ps i_1,Rc(i_0; j_0),`, r`,Rc(i_0; j_0),i_0 \Ps i_1,`));
console.log('bare Ps/Rc2', just(128, r`,i_0 \Ps i_1,Rc(a; b),`, r`,Rc(a; b),i_0 \Ps i_1,`));

const all = [...axioms, ...definitions, ...theorems];
for (const h of all) {
  if (/\\Ps/.test(h.leftSide) && /Rc\(/.test(h.leftSide + h.rightSide)) {
    console.log(h.id, h.leftSide, '<->', h.rightSide);
  }
}
