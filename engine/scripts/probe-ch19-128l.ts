import { just, stepsFor, ensure, checkPath } from './ch19-lab';

const r = String.raw;
const s = stepsFor(128, 'flat');
const L = s[14]!;
const R = s[15]!;
const Bb = r`\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,i_1 \Os,j_1 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,i_1 \Os,j_1 \Os,\Tc c_2,}`;
const head = r`,i \Oc i_0,i \Oc i_1,j \Oc j_0,j \Oc j_1,`;

// Strategy: move existing Ps past both Rc, then recreate Ps before Rc via icmicn×2 + bubble
const a1 = r`${head}i_0 \Ps i_1,Rc(i_0; j_0),j_0 \Ps j_1,Rc(i_1; j_1),${Bb},`; // bubble j0 Ps past Rc0
const a2 = r`${head}Rc(i_0; j_0),i_0 \Ps i_1,j_0 \Ps j_1,Rc(i_1; j_1),${Bb},`; // bubble i0 Ps past Rc0
const a3 = r`${head}Rc(i_0; j_0),i_0 \Ps i_1,Rc(i_1; j_1),j_0 \Ps j_1,${Bb},`;
const a4 = r`${head}Rc(i_0; j_0),Rc(i_1; j_1),i_0 \Ps i_1,j_0 \Ps j_1,${Bb},`; // both Ps after both Rc

console.log('move path');
for (const [i, [x, y]] of [
  [L, a1],
  [a1, a2],
  [a2, a3],
  [a3, a4],
].entries()) {
  console.log(i, just(128, x as string, y as string));
}

// recreate Ps before Rc
const b1 = r`,i \Oc i_0,i \Oc i_1,i_0 \Ps i_1,j \Oc j_0,j \Oc j_1,Rc(i_0; j_0),Rc(i_1; j_1),i_0 \Ps i_1,j_0 \Ps j_1,${Bb},`;
const b2 = r`,i \Oc i_0,i \Oc i_1,i_0 \Ps i_1,j \Oc j_0,j \Oc j_1,j_0 \Ps j_1,Rc(i_0; j_0),Rc(i_1; j_1),i_0 \Ps i_1,j_0 \Ps j_1,${Bb},`;
// then bubble early Ps past j Oc to match R order: i Oc,i Oc,j Oc,j Oc,i0 Ps,j0 Ps,Rc,Rc,i0 Ps,j0 Ps
const b3 = r`,i \Oc i_0,i \Oc i_1,j \Oc j_0,i_0 \Ps i_1,j \Oc j_1,j_0 \Ps j_1,Rc(i_0; j_0),Rc(i_1; j_1),i_0 \Ps i_1,j_0 \Ps j_1,${Bb},`;
const b4 = r`,i \Oc i_0,i \Oc i_1,j \Oc j_0,j \Oc j_1,i_0 \Ps i_1,j_0 \Ps j_1,Rc(i_0; j_0),Rc(i_1; j_1),i_0 \Ps i_1,j_0 \Ps j_1,${Bb},`;

console.log('a4→b1', just(128, a4, b1));
console.log('b1→b2', just(128, b1, b2));
console.log('b2→b3', just(128, b2, b3));
console.log('b3→b4', just(128, b3, b4));
console.log('b4→R', just(128, b4, R), ensure(b4) === ensure(R));

const path = [L, a1, a2, a3, a4, b1, b2, b3, b4];
console.log('full', checkPath(128, path, null, false));
