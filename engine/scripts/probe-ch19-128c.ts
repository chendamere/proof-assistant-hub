import { just, stepsFor, checkPath } from './ch19-lab';

const r = String.raw;
const s = stepsFor(128, 'flat');
const L = s[3]!;
const R = s[4]!;
const m1 = r`,i \Oc i_0,j \Oc j_0,i \Oc i_1,i_1 \Os,Rc(i_0; j_0),j \Oc j_1,j_1 \Os,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,\Tc c_2,},`;
const m2 = r`,i \Oc i_0,i \Oc i_1,i_1 \Os,j \Oc j_0,Rc(i_0; j_0),j \Oc j_1,j_1 \Os,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,\Tc c_2,},`;
const m3 = r`,i \Oc i_0,i \Oc i_1,j \Oc j_0,j \Oc j_1,j_1 \Os,Rc(i_0; j_0),i_1 \Os,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,\Tc c_2,},`;

console.log('L→m1', just(128, L, m1));
console.log('m1→m2', just(128, m1, m2));
console.log('m2→R', just(128, m2, R));
console.log('L→R', just(128, L, R));
checkPath(128, [L, m1, m2, R]);
console.log('full', checkPath(128, s, null, false));
