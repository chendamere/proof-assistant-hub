import { just, stepsFor, checkPath, ensure } from './ch19-lab';

const s = stepsFor(138, 'flat');
console.log('n', s.length);
const f = checkPath(138, s, null, false);
console.log(f < 0 ? 'PASS' : 'FAIL@' + f);
if (f >= 0) {
  console.log('L', s[f]);
  console.log('R', s[f + 1]);
}

const r = String.raw;
const L = s[1]!;
const R = s[2]!;
// Bubble i Pu left one at a time
const m1 = r`,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),i_0 \Pe j_0,i_0 \Os,i \Pu,j_0 \Os,`;
const m2 = r`,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),i_0 \Pe j_0,i \Pu,i_0 \Os,j_0 \Os,`;
const m3 = r`,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),i \Pu,i_0 \Pe j_0,i_0 \Os,j_0 \Os,`;
const m4 = r`,i \Oc i_0,j \Oc j_0,i \Pu,Rc(i_0; j_0),i_0 \Pe j_0,i_0 \Os,j_0 \Os,`;
const m5 = r`,i \Oc i_0,i \Pu,j \Oc j_0,Rc(i_0; j_0),i_0 \Pe j_0,i_0 \Os,j_0 \Os,`;
console.log('L→m1', just(138, L, m1));
console.log('m1→m2', just(138, m1, m2));
console.log('m2→m3', just(138, m2, m3));
console.log('m3→m4', just(138, m3, m4));
console.log('m4→m5', just(138, m4, m5));
console.log('m5→R', just(138, m5, R), ensure(m5) === ensure(R));
console.log('path', checkPath(138, [L, m1, m2, m3, m4, m5, R], null, false));
