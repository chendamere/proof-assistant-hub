import { just, stepsFor, checkPath } from './ch19-lab';

const s = stepsFor(128, 'flat');
console.log('n', s.length);
const f = checkPath(128, s);
console.log(f < 0 ? 'PASS' : 'FAIL@' + f);
if (f >= 0) {
  console.log('L', s[f]);
  console.log('R', s[f + 1]);
}

const r = String.raw;
const L = s[1]!;
const R = s[2]!;
const mid = r`,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),i \Oc i_1,i_1 \Os,\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,\Tc c_1,}{,i_0 \Os,j_0 \Os,\Tc c_2,},`;
console.log('path 1→mid→2', just(128, L, mid), just(128, mid, R));
