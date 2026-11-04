import { just, stepsFor, ensure, checkPath } from './ch19-lab';

const r = String.raw;
const s = stepsFor(128, 'flat');
const L = s[24]!;
const R = s[25]!;

// Use short Bb form like successful probe-o
const head = r`,i \Oc i_0,i \Oc i_1,j \Oc j_0,j \Oc j_1,i_0 \Ps i_1,j_0 \Ps j_1,Rc(i_0; j_0),Rc(i_1; j_1),`;
const fa = r`{,i_0 \Ps i_1,j_0 \Ps j_1,i_0 \Os,j_0 \Os,i_1 \Os,j_1 \Os,\Tc c_2,}`;
const nestBody = r`{,i_0 \Os,j_0 \Os,i_1 \Os,j_1 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,i_1 \Os,j_1 \Os,\Tc c_3,}`;

// 1) Pe-sym nested
const m1 = r`${head}\Bb{i_0 \Pe j_0}{,i_0 \Ps i_1,j_0 \Ps j_1,\Bb{j_0 \Pe i_0}${nestBody},}${fa},`;
// 2) move i0 Ps past nested Bb so j0 Ps adjacent alone
const m1b = r`${head}\Bb{i_0 \Pe j_0}{,j_0 \Ps j_1,\Bb{j_0 \Pe i_0}${nestBody},i_0 \Ps i_1,}${fa},`;
// 3) identical-76 reverse: j0 Ps j1, Bb{j0 Pe i0} -> Bb{j1 Pe i0}
const m2 = r`${head}\Bb{i_0 \Pe j_0}{,j_0 \Ps j_1,\Bb{j_1 \Pe i_0}${nestBody},i_0 \Ps i_1,}${fa},`;
// 4) Pe-sym back
const m3 = r`${head}\Bb{i_0 \Pe j_0}{,j_0 \Ps j_1,\Bb{i_0 \Pe j_1}${nestBody},i_0 \Ps i_1,}${fa},`;
// 5) restore Ps order to match R
const m4 = r`${head}\Bb{i_0 \Pe j_0}{,i_0 \Ps i_1,j_0 \Ps j_1,\Bb{i_0 \Pe j_1}${nestBody},}${fa},`;

console.log('L→m1', just(128, L, m1));
console.log('m1→m1b', just(128, m1, m1b));
console.log('m1b→m2', just(128, m1b, m2));
console.log('m1→m2 direct', just(128, m1, m2.replace(/j_0 \\Ps j_1,\\Bb\{j_1/, 'i_0 \\Ps i_1,j_0 \\Ps j_1,\\Bb{j_1').replace(/,i_0 \\Ps i_1,\}/, ',}')));
console.log('m2→m3', just(128, m2, m3));
console.log('m3→m4', just(128, m3, m4));
console.log('m4→R', just(128, m4, R), 'eq', ensure(m4) === ensure(R));

// bare identical-76 reverse in isolation
console.log(
  '76rev',
  just(128, r`,j_0 \Ps j_1,\Bb{j_0 \Pe i_0}{,\Tc a,}{,\Tc b,},`, r`,j_0 \Ps j_1,\Bb{j_1 \Pe i_0}{,\Tc a,}{,\Tc b,},`)
);
console.log(
  '76fwd',
  just(128, r`,j_0 \Ps j_1,\Bb{j_1 \Pe i_0}{,\Tc a,}{,\Tc b,},`, r`,j_0 \Ps j_1,\Bb{j_0 \Pe i_0}{,\Tc a,}{,\Tc b,},`)
);

// with i0 Ps in front
console.log(
  '76rev with iPs',
  just(
    128,
    r`,i_0 \Ps i_1,j_0 \Ps j_1,\Bb{j_0 \Pe i_0}{,\Tc a,}{,\Tc b,},`,
    r`,i_0 \Ps i_1,j_0 \Ps j_1,\Bb{j_1 \Pe i_0}{,\Tc a,}{,\Tc b,},`
  )
);

const path = [L, m1, m1b, m2, m3, m4];
console.log('path', checkPath(128, path, null, true));
