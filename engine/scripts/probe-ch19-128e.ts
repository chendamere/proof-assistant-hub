import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';
import { just, stepsFor, ensure } from './ch19-lab';

const r = String.raw;
const s = stepsFor(128, 'flat');
const L = s[3]!;
const R = s[4]!;
console.log('L', ensure(L));
console.log('R', ensure(R));
console.log('direct', just(128, L, R));

// atomic bubbles using swap-copy-release / swap-copy-copy
// L: i Oc i0, j Oc j0, Rc, i Oc i1, i1 Os, j Oc j1, j1 Os, Bb
const Bb = r`\Bb{i_0 \Pe j_0}{,i_0 \Os, j_0 \Os, \Tc c_1,}{,i_0 \Os, j_0 \Os, \Tc c_2,}`;

const cands: Array<[string, string]> = [
  // 1. swap i1 Os past j Oc j1 first? or pull i Oc left past Rc
  [
    'pull iOc left of Rc (leave Os)',
    r`,i \Oc i_0,j \Oc j_0,i \Oc i_1,Rc(i_0; j_0),i_1 \Os,j \Oc j_1,j_1 \Os,${Bb},`,
  ],
  [
    'swap Oc past Rc with Os glued',
    r`,i \Oc i_0,j \Oc j_0,i \Oc i_1,i_1 \Os,Rc(i_0; j_0),j \Oc j_1,j_1 \Os,${Bb},`,
  ],
  [
    'swap i1 Os right past j pair first',
    r`,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),i \Oc i_1,j \Oc j_1,j_1 \Os,i_1 \Os,${Bb},`,
  ],
  [
    'group both Oc then both Os after Rc',
    r`,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),i \Oc i_1,j \Oc j_1,i_1 \Os,j_1 \Os,${Bb},`,
  ],
  [
    'swap-copy-copy i Oc with j Oc before Rc',
    r`,i \Oc i_0,i \Oc i_1,j \Oc j_0,Rc(i_0; j_0),i_1 \Os,j \Oc j_1,j_1 \Os,${Bb},`,
  ],
];

for (const [name, m] of cands) {
  console.log(name, 'L→m', just(128, L, m), 'm→R', just(128, m, R));
}

// dump swap rules
const all = [...axioms, ...definitions, ...theorems];
console.log(
  'swaps',
  all
    .filter((x) => x.id.startsWith('swap-'))
    .map((x) => x.id + ': ' + x.leftSide + ' <-> ' + x.rightSide)
    .join('\n')
);
