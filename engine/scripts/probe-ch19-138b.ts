import { just, stepsFor, ensure, checkPath } from './ch19-lab';

const r = String.raw;
const s = stepsFor(138, 'flat');
const L = s[14]!;
const R = s[15]!;
console.log('L', L);
console.log('R', R);
const m1 = r`,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),j \Pu,i_0 \Pe j_0,i_0 \Os,j_0 \Os,`;
const m2 = r`,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),i_0 \Pe j_0,j \Pu,i_0 \Os,j_0 \Os,`;
const m3 = r`,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),i_0 \Pe j_0,i_0 \Os,j \Pu,j_0 \Os,`;
const m4 = r`,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),i_0 \Pe j_0,i_0 \Os,j_0 \Os,j \Pu,`;
console.log('L→m1', just(138, L, m1));
console.log('m1→m2', just(138, m1, m2));
console.log('m2→m3', just(138, m2, m3));
console.log('m3→m4', just(138, m3, m4));
console.log('m4→R', just(138, m4, R), ensure(m4) === ensure(R));
console.log('path', checkPath(138, [L, m1, m2, m3, m4], null, false));
