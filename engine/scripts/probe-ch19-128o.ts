import { just, stepsFor, ensure } from './ch19-lab';

const r = String.raw;
const s = stepsFor(128, 'flat');
const L = s[24]!;
const R = s[25]!;

// identical-76: i Ps j, Bb{j Pe m} <-> i Ps j, Bb{i Pe m}
// We have j0 Ps j1 and Bb{i0 Pe j0} — want Bb{i0 Pe j1}
// That's right-operand subst: need j0 Ps j1, Bb{i0 Pe j0} -> Bb{i0 Pe j1}
// Dual of 76 would be: j Ps k, Bb{m Pe j} <-> j Ps k, Bb{m Pe k}

console.log(
  'dual bare',
  just(128, r`,j_0 \Ps j_1, \Bb{i_0 \Pe j_0}{,\Tc a,}{,\Tc b,},`, r`,j_0 \Ps j_1, \Bb{i_0 \Pe j_1}{,\Tc a,}{,\Tc b,},`)
);
console.log(
  '76-like left',
  just(128, r`,j_0 \Ps j_1, \Bb{j_0 \Pe i_0}{,\Tc a,}{,\Tc b,},`, r`,j_0 \Ps j_1, \Bb{j_1 \Pe i_0}{,\Tc a,}{,\Tc b,},`)
);
console.log(
  '77 right',
  just(128, r`,j_0 \Ps j_1, i_0 \Pe j_0,`, r`,j_0 \Ps j_1, i_0 \Pe j_1,`)
);
console.log(
  '77 left form',
  just(128, r`,j_0 \Ps j_1, j_0 \Pe i_0,`, r`,j_0 \Ps j_1, j_1 \Pe i_0,`)
);

// Maybe need Pe symmetry first: i0 Pe j0 <-> j0 Pe i0, then 76/77, then symmetry back
const m1 = r`,i \Oc i_0,i \Oc i_1,j \Oc j_0,j \Oc j_1,i_0 \Ps i_1,j_0 \Ps j_1,Rc(i_0; j_0),Rc(i_1; j_1),\Bb{i_0 \Pe j_0}{,i_0 \Ps i_1,j_0 \Ps j_1,\Bb{j_0 \Pe i_0}{,i_0 \Os,j_0 \Os,i_1 \Os,j_1 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,i_1 \Os,j_1 \Os,\Tc c_3,},}{,i_0 \Ps i_1,j_0 \Ps j_1,i_0 \Os,j_0 \Os,i_1 \Os,j_1 \Os,\Tc c_2,},`;
const m2 = r`,i \Oc i_0,i \Oc i_1,j \Oc j_0,j \Oc j_1,i_0 \Ps i_1,j_0 \Ps j_1,Rc(i_0; j_0),Rc(i_1; j_1),\Bb{i_0 \Pe j_0}{,i_0 \Ps i_1,j_0 \Ps j_1,\Bb{j_1 \Pe i_0}{,i_0 \Os,j_0 \Os,i_1 \Os,j_1 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,i_1 \Os,j_1 \Os,\Tc c_3,},}{,i_0 \Ps i_1,j_0 \Ps j_1,i_0 \Os,j_0 \Os,i_1 \Os,j_1 \Os,\Tc c_2,},`;
const m3 = r`,i \Oc i_0,i \Oc i_1,j \Oc j_0,j \Oc j_1,i_0 \Ps i_1,j_0 \Ps j_1,Rc(i_0; j_0),Rc(i_1; j_1),\Bb{i_0 \Pe j_0}{,i_0 \Ps i_1,j_0 \Ps j_1,\Bb{i_0 \Pe j_1}{,i_0 \Os,j_0 \Os,i_1 \Os,j_1 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,i_1 \Os,j_1 \Os,\Tc c_3,},}{,i_0 \Ps i_1,j_0 \Ps j_1,i_0 \Os,j_0 \Os,i_1 \Os,j_1 \Os,\Tc c_2,},`;

console.log('L→m1', just(128, L, m1));
console.log('m1→m2', just(128, m1, m2));
console.log('m2→m3', just(128, m2, m3));
console.log('m3→R', just(128, m3, R), ensure(m3) === ensure(R));

// Pe symmetry bare
console.log('Pe sym', just(128, r`,i_0 \Pe j_0,`, r`,j_0 \Pe i_0,`));
console.log('Bb Pe sym', just(128, r`,\Bb{i_0 \Pe j_0}{,\Tc a,}{,\Tc b,},`, r`,\Bb{j_0 \Pe i_0}{,\Tc a,}{,\Tc b,},`));
