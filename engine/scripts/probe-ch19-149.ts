import { just, stepsFor, checkPath } from './ch19-lab';

const r = String.raw;
const s = stepsFor(149, 'flat');
console.log('steps', s.length);
s.forEach((x, i) => console.log(i, x));
checkPath(149, s);

const L2 = r`,i \Ps j,i \Oc i_0,j \Oc j_0,i_0 \Ps j_0,Rc(i_0;j_0),i_0 \Os,j_0 \Os,`;
const R2 = r`,i \Ps j,i \Oc i_0,j \Oc j_0,i_0 \Ps j_0,Rc(i_0;j_0),i_0 \Ps j_0,i_0 \Os,j_0 \Os,`;
// maybe via Pe: Ps → Pe then copy?
const viaPe = r`,i \Ps j,i \Oc i_0,j \Oc j_0,i_0 \Ps j_0,Rc(i_0;j_0),i_0 \Pe j_0,i_0 \Os,j_0 \Os,`;
const viaPe2 = r`,i \Ps j,i \Oc i_0,j \Oc j_0,i_0 \Ps j_0,Rc(i_0;j_0),i_0 \Ps j_0,i_0 \Pe j_0,i_0 \Os,j_0 \Os,`;

console.log('\nL2→R2', just(149, L2, R2));
console.log('L2→viaPe', just(149, L2, viaPe));
console.log('viaPe→viaPe2', just(149, viaPe, viaPe2));
console.log('viaPe2→R2', just(149, viaPe2, R2));

// step4 drop Ps copies
const L4 = r`,i \Ps j,i \Oc i_0,j \Oc j_0,i_0 \Ps j_0,Rc(i_0;j_0),i_0 \Ps j_0,i_0 \Pe j_0,i_0 \Os,j_0 \Os,`;
const R4 = r`,i \Ps j,i \Oc i_0,j \Oc j_0,Rc(i_0;j_0),i_0 \Pe j_0,i_0 \Os,j_0 \Os,`;
const drop1 = r`,i \Ps j,i \Oc i_0,j \Oc j_0,i_0 \Ps j_0,Rc(i_0;j_0),i_0 \Pe j_0,i_0 \Os,j_0 \Os,`;
console.log('\nL4→drop1', just(149, L4, drop1));
console.log('drop1→R4', just(149, drop1, R4));
console.log('L4→R4', just(149, L4, R4));
