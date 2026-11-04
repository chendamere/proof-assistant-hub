import { just, stepsFor, checkPath, ensure } from './ch19-lab';

const r = String.raw;
const s = stepsFor(128, 'flat');
const L = s[3]!;
const R = s[4]!;
const Bb = r`\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,\Tc c_2,}`;

const m1 = r`,i \Oc i_0,j \Oc j_0,i \Oc i_1,Rc(i_0; j_0),i_1 \Os,j \Oc j_1,j_1 \Os,${Bb},`;
const m2 = r`,i \Oc i_0,i \Oc i_1,j \Oc j_0,Rc(i_0; j_0),i_1 \Os,j \Oc j_1,j_1 \Os,${Bb},`;
const m3 = r`,i \Oc i_0,i \Oc i_1,j \Oc j_0,Rc(i_0; j_0),j \Oc j_1,i_1 \Os,j_1 \Os,${Bb},`;
const m4 = r`,i \Oc i_0,i \Oc i_1,j \Oc j_0,j \Oc j_1,Rc(i_0; j_0),i_1 \Os,j_1 \Os,${Bb},`;

const path = [L, m1, m2, m3, m4];
console.log('finger m4==R', ensure(m4) === ensure(R) || 'diff');
console.log('m4', ensure(m4));
console.log('R ', ensure(R));
for (let i = 0; i < path.length - 1; i++) {
  console.log(`${i}->${i + 1}`, just(128, path[i]!, path[i + 1]!));
}
console.log('m4→R', just(128, m4, R));
console.log('path', checkPath(128, [...path.slice(0, -1), R], null, false));
