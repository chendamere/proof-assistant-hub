import { just, stepsFor, ensure } from './ch19-lab';

const r = String.raw;
const s = stepsFor(128, 'flat');
const L = s[27]!;
const R = s[28]!;
console.log('L', L);
console.log('R', R);
console.log('direct', just(128, L, R));

const headOc = r`,i \Oc i_0,i \Oc i_1,j \Oc j_0,j \Oc j_1,`;
const rcs = r`Rc(i_0; j_0),Rc(i_1; j_1),`;

// Drop arm Ps first (both arms), keep outer Ps
const m1 = L.replace(
  '{, j_0 \\Ps j_1, i_0 \\Ps i_1, \\Bb{if(i_1 \\Pe j_1)}',
  '{, \\Bb{if(i_1 \\Pe j_1)}'
).replace(
  '{, i_0 \\Ps i_1, j_0 \\Ps j_1, i_0 \\Os',
  '{, i_0 \\Os'
);
console.log('L→m1 drop arm Ps', just(128, L, m1));

// Drop outer Ps one then other via reverse icmicn
const m2 = r`${headOc}${rcs}\Bb{i_0 \Pe j_0}{,\Bb{i_1 \Pe j_1}{,i_0 \Os,j_0 \Os,i_1 \Os,j_1 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,i_1 \Os,j_1 \Os,\Tc c_3,},}{,i_0 \Os,j_0 \Os,i_1 \Os,j_1 \Os,\Tc c_2,},`;
// try stepwise from L using exact book spacing from R
console.log('L→R pieces');

// 1) swap already done - drop i0 Ps from true arm only?
const a = L.replace('{, j_0 \\Ps j_1, i_0 \\Ps i_1, \\Bb{if(i_1 \\Pe j_1)}', '{, j_0 \\Ps j_1, \\Bb{if(i_1 \\Pe j_1)}');
console.log('drop i0 Ps true', just(128, L, a));
const b = a.replace('{, j_0 \\Ps j_1, \\Bb{if(i_1 \\Pe j_1)}', '{, \\Bb{if(i_1 \\Pe j_1)}');
console.log('drop j0 Ps true', just(128, a, b));
const c = b.replace('{, i_0 \\Ps i_1, j_0 \\Ps j_1, i_0 \\Os', '{, i_0 \\Os');
console.log('drop both false', just(128, b, c));
// drop outer
const d = c.replace('i_0 \\Ps i_1, j_0 \\Ps j_1, Rc(i_0; j_0)', 'j_0 \\Ps j_1, Rc(i_0; j_0)');
console.log('drop outer i0 Ps', just(128, c, d));
const e = d.replace('j_0 \\Ps j_1, Rc(i_0; j_0)', 'Rc(i_0; j_0)');
console.log('drop outer j0 Ps', just(128, d, e));
console.log('e→R', just(128, e, R), ensure(e) === ensure(R));
