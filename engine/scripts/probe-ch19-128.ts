import { just, stepsFor, checkPath } from './ch19-lab';

const r = String.raw;
const s = stepsFor(128, 'flat');
console.log('n', s.length);
checkPath(128, s, null, false);

// step1: introduce second create-copy
const L = s[1]!;
const R = s[2]!;
console.log('\n1→2', just(128, L, R));
const mid = r`,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),i \Oc i_1,i_1 \Os,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,\Tc c_2,},`;
console.log('L→mid', just(128, L, mid));
console.log('mid→R', just(128, mid, R));

// bare introduce copy
console.log('bare', just(128, r`,i \Oc i_0,i_0 \Os,`, r`,i \Oc i_0,i \Oc i_1,i_1 \Os,i_0 \Os,`));
console.log('bare2', just(128, r`,`, r`,i \Oc i_1,i_1 \Os,`));
