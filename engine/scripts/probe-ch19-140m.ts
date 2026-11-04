import { just, stepsFor, fingerprint, checkPath } from './ch19-lab';

// How to get free Pe from Pe Bb without soft false positive
console.log(
  '42 fill',
  just(
    140,
    `\\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1,}{, \\Tc c_2,}`,
    `\\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Pe j_1, \\Tc c_1,}{, \\Tc c_2,}`
  )
);
console.log(
  '46 create from filled',
  just(
    140,
    `\\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Pe j_1, \\Tc c_1,}{, \\Tc c_2,}`,
    `, i_1 \\Pe j_1, \\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Pe j_1, \\Tc c_1,}{, \\Tc c_2,}`
  )
);
console.log(
  'drop inner Pe after create',
  just(
    140,
    `, i_1 \\Pe j_1, \\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Pe j_1, \\Tc c_1,}{, \\Tc c_2,}`,
    `, i_1 \\Pe j_1, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1,}{, \\Tc c_2,}`
  )
);
console.log(
  '42 reverse drop',
  just(
    140,
    `\\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Pe j_1, \\Tc c_1,}{, \\Tc c_2,}`,
    `\\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1,}{, \\Tc c_2,}`
  )
);

// Full path: fill → create-copy outside → drop inside → push into Pu Bb via 74
const s = stepsFor(140, 'flat');
let cur = s[4]!;
for (const [a, b] of [
  ['{, i_1 \\Pu, j_1 \\Pu,}', '{, i_1 \\Pu, j_1 \\Pu, j_1 \\Pu,}'],
  ['{, i_1 \\Pu, j_1 \\Pu, j_1 \\Pu,}', '{, i_1 \\Pu, i_1 \\Pe j_1, j_1 \\Pu,}'],
  ['{, i_1 \\Pu, i_1 \\Pe j_1, j_1 \\Pu,}', '{, i_1 \\Pu, j_1 \\Pu, i_1 \\Pe j_1,}'],
  ['{, i_1 \\Pu, j_1 \\nPu,}', '{, i_1 \\Pu, j_1 \\nPu, j_1 \\nPu,}'],
  ['{, i_1 \\Pu, j_1 \\nPu, j_1 \\nPu,}', '{, i_1 \\Pu, i_1 \\nPe j_1, j_1 \\nPu,}'],
  ['{, i_1 \\Pu, i_1 \\nPe j_1, j_1 \\nPu,}', '{, i_1 \\Pu, j_1 \\nPu, i_1 \\nPe j_1,}'],
] as const) {
  const nxt = cur.replace(a, b);
  if (!just(140, cur, nxt)) throw new Error('inner path broke: ' + a);
  cur = nxt;
}
const R = s[5]!;

const path = [cur];
const step = (label: string, next: string) => {
  const j = just(140, path[path.length - 1]!, next);
  console.log(label, j);
  if (!j) throw new Error('fail ' + label);
  path.push(next);
};

// Note spacing on Pe Bb in cur
const peBb = cur.includes('{ ,\\Tc c_2,}') ? '{ ,\\Tc c_2,}' : '{, \\Tc c_2,}';
console.log('peBb else spacing', peBb);

const a1 = cur.replace(
  `\\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }${peBb}`,
  `\\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Pe j_1, \\Tc c_1, }${peBb}`
);
step('42 fill Pe Bb', a1);

const a2 = a1.replace(
  `\\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Pe j_1, \\Tc c_1, }${peBb}`,
  `i_1 \\Pe j_1, \\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Pe j_1, \\Tc c_1, }${peBb}`
);
step('46 create-copy out', a2);

const a3 = a2.replace(
  `i_1 \\Pe j_1, \\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Pe j_1, \\Tc c_1, }${peBb}`,
  `i_1 \\Pe j_1, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1, }${peBb}`
);
step('42 drop inner', a3);

// Now Pe is after Pu Bb. Need Pe before Pu Bb for 74.
const a4 = a3.replace(
  `, i_1 \\Pne i_2, j_1 \\Pne j_2, \\Bb{if(i_1 \\Pu)}`,
  `, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\Pe j_1, \\Bb{if(i_1 \\Pu)}`
).replace(
  `, i_1 \\Pe j_1, \\Bb{if(i_1 \\Pe j_1)}`,
  `, \\Bb{if(i_1 \\Pe j_1)}`
);
console.log('a3→a4 bubble Pe front', just(140, a3, a4));
// try stepwise bubble
let b = a3;
// Pe is at end before Pe Bb: ... PuBb..., i1 Pe j1, PeBb
// Bubble left past... actually Pe is between PuBb close and PeBb
console.log('a3', a3);
