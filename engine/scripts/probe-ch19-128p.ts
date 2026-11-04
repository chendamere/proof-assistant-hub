import { just, stepsFor, ensure, checkPath } from './ch19-lab';

const r = String.raw;
const s = stepsFor(128, 'flat');
const L = s[24]!;
const R = s[25]!;
const head = r`,i \Oc i_0,i \Oc i_1,j \Oc j_0,j \Oc j_1,i_0 \Ps i_1,j_0 \Ps j_1,Rc(i_0; j_0),Rc(i_1; j_1),`;
const falseArm = r`,i_0 \Ps i_1,j_0 \Ps j_1,i_0 \Os,j_0 \Os,i_1 \Os,j_1 \Os,\Tc c_2,`;
const nest = (cond: string) =>
  r`\Bb{if(${cond})}{,i_0 \Os,j_0 \Os,i_1 \Os,j_1 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,i_1 \Os,j_1 \Os,\Tc c_3,}`;

// Path A: swap Ps so j0 Ps adjacent to nested, Pe-sym, identical-76, Pe-sym back
const a0 = r`${head}\Bb{if(i_0 \Pe j_0)}{,j_0 \Ps j_1,i_0 \Ps i_1,${nest('i_0 \\Pe j_0')},}${falseArm},`;
const a1 = r`${head}\Bb{if(i_0 \Pe j_0)}{,j_0 \Ps j_1,i_0 \Ps i_1,${nest('j_0 \\Pe i_0')},}${falseArm},`;
const a2 = r`${head}\Bb{if(i_0 \Pe j_0)}{,j_0 \Ps j_1,i_0 \Ps i_1,${nest('j_1 \\Pe i_0')},}${falseArm},`;
const a3 = r`${head}\Bb{if(i_0 \Pe j_0)}{,j_0 \Ps j_1,i_0 \Ps i_1,${nest('i_0 \\Pe j_1')},}${falseArm},`;
// a3 is R (book has j0 Ps, i0 Ps order at this step - check)

console.log('R is', ensure(R).includes('j_0 \\Ps j_1, i_0 \\Ps i_1') ? 'j then i' : 'other');
console.log('L→a0', just(128, L, a0));
console.log('a0→a1', just(128, a0, a1));
console.log('a1→a2', just(128, a1, a2));
console.log('a2→a3', just(128, a2, a3));
console.log('a3→R', just(128, a3, R));
console.log('a3 eq R?', ensure(a3) === ensure(R));
console.log('path', checkPath(128, [L, a0, a1, a2, a3], null, false));

// Without swap first - Pe sym then 76 with i0 Ps in between
const b1 = r`${head}\Bb{if(i_0 \Pe j_0)}{,i_0 \Ps i_1,j_0 \Ps j_1,${nest('j_0 \\Pe i_0')},}${falseArm},`;
const b2 = r`${head}\Bb{if(i_0 \Pe j_0)}{,i_0 \Ps i_1,j_0 \Ps j_1,${nest('j_1 \\Pe i_0')},}${falseArm},`;
const b3 = r`${head}\Bb{if(i_0 \Pe j_0)}{,i_0 \Ps i_1,j_0 \Ps j_1,${nest('i_0 \\Pe j_1')},}${falseArm},`;
console.log('L→b1', just(128, L, b1));
console.log('b1→b2', just(128, b1, b2));
console.log('b2→b3', just(128, b2, b3));
console.log('b3→R', just(128, b3, R), ensure(b3) === ensure(R));
