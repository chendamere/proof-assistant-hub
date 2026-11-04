import { just, stepsFor, ensure, checkPath } from './ch19-lab';

const r = String.raw;
const s = stepsFor(139, 'flat');
// After we'll re-extract; for now probe fail@4 on current
const L = s[4]!;
const R = s[5]!;
console.log('L', L);
console.log('R', R);
// L: i Oc i0, i Ps i0, i0 nPu, j Oc j0, Rc, Pe, Os, Os
// R: i Oc i0, j Oc j0, i0 nPu, Rc, Pe, Os, Os
// Drop Ps and move nPu past j Oc — one at a time
const m1 = r`,i \Oc i_0,i_0 \nPu,j \Oc j_0,Rc(i_0; j_0),i_0 \Pe j_0,i_0 \Os,j_0 \Os,`; // drop Ps
const m2 = r`,i \Oc i_0,j \Oc j_0,i_0 \nPu,Rc(i_0; j_0),i_0 \Pe j_0,i_0 \Os,j_0 \Os,`;
console.log('L→m1', just(139, L, m1));
console.log('m1→m2', just(139, m1, m2));
console.log('m2→R', just(139, m2, R), ensure(m2) === ensure(R));
console.log('L→R', just(139, L, R));
