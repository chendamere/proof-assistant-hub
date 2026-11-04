import { just, stepsFor, ensure } from './ch19-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const r = String.raw;
const s = stepsFor(128, 'flat');
const L = s[8]!;
const R = s[9]!;
console.log('direct', just(128, L, R));
console.log('derived', matchesDerivedBbTransition(ensure(L), ensure(R)));

const pref = r`,i \Oc i_0,i \Oc i_1,j \Oc j_0,j \Oc j_1,Rc(i_0; j_0),Rc(i_1; j_1),`;

// push i1 Os only
const m1 = r`${pref}j_1 \Os,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,i_1 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,i_1 \Os,\Tc c_2,},`;
// push both one then other into arms leaving none outside
const m2 = r`${pref}\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,i_1 \Os,j_1 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,i_1 \Os,j_1 \Os,\Tc c_2,},`;

console.log('L→m1', just(128, L, m1));
console.log('m1→R', just(128, m1, R));
console.log('L→m2', just(128, L, m2)); // should be R
console.log('m2==R', ensure(m2) === ensure(R));

// try i1 then j1
const a = r`${pref}j_1 \Os,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,i_1 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,i_1 \Os,\Tc c_2,},`;
const b = r`${pref}\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,i_1 \Os,j_1 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,i_1 \Os,j_1 \Os,\Tc c_2,},`;
console.log('L→a', just(128, L, a));
console.log('a→b', just(128, a, b));
console.log('b→R', just(128, b, R));

// alternate: j1 first
const c = r`${pref}i_1 \Os,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,j_1 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,j_1 \Os,\Tc c_2,},`;
console.log('L→c', just(128, L, c));
console.log('c→b', just(128, c, b));

// swap Os order first then push
const d = r`${pref}j_1 \Os,i_1 \Os,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,\Tc c_2,},`;
console.log('L→d', just(128, L, d));
console.log('d→a', just(128, d, a));
