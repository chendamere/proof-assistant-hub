import { theorems } from '../../src/data/theorems';
import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { just, hypFor, ensure } from './ch19-lab';

const hyp = hypFor(148);
const all = [...axioms, ...definitions, ...theorems];

// Find rules that remove On from a formula containing nPu
const drops = all.filter((t) => {
  const L = t.leftSide;
  const R = t.rightSide;
  const lOn = (L.match(/\\On/g) || []).length;
  const rOn = (R.match(/\\On/g) || []).length;
  return lOn > rOn && L.includes('\\nPu');
});
console.log('drop-On-with-nPu count', drops.length);
for (const t of drops.slice(0, 30)) {
  console.log(t.id);
  console.log(' L', t.leftSide);
  console.log(' R', t.rightSide);
}

console.log('\n=== try adjacent drop patterns ===');
const step = (l: string, a: string, b: string) => {
  const j = just(148, ensure(a), ensure(b), hyp);
  console.log(`${l}: ${j ?? 'FAIL'}`);
};

const pref = `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, j_1 \\nPu,`;
const suf = `, i_2 \\nPu, j_2 \\nPu, i_2 \\On, j_2\\On, Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`;

// A fragment: i1 On, j1 On, Rc1
step(
  'drop both with Rc',
  `${pref} i_1 \\On, j_1 \\On, Rc(i_1; j_1)${suf}`,
  `${pref} Rc(i_1; j_1)${suf}`
);
step(
  'i1 On + Rc → Rc',
  `${pref} i_1 \\On, Rc(i_1; j_1), j_1 \\On${suf}`,
  `${pref} Rc(i_1; j_1), j_1 \\On${suf}`
);
step(
  'j1 On + Rc → Rc',
  `${pref} Rc(i_1; j_1), j_1 \\On${suf}`,
  `${pref} Rc(i_1; j_1)${suf}`
);
// via create-copy fold: i On, Rc(i;j) → Rc?
step(
  'On Rc create',
  `,i_1 \\On, Rc(i_1; j_1),`,
  `,Rc(i_1; j_1),`
);
step(
  'nPu On Rc',
  `,i_1 \\nPu, i_1 \\On, Rc(i_1; j_1),`,
  `,i_1 \\nPu, Rc(i_1; j_1),`
);
step(
  'On nPu Rc',
  `,i_1 \\On, i_1 \\nPu, Rc(i_1; j_1),`,
  `,i_1 \\nPu, Rc(i_1; j_1),`
);
// Rc create introduces On?
step(
  'Rc expand',
  `,Rc(i_1; j_1),`,
  `,i_1 \\Oc i_0, j_1 \\Oc j_0, i_0 \\On, j_0 \\On, R(i_0), i_0 \\Os, j_0 \\Os,`
);

// Look at how On was introduced earlier in this proof - bifiu false arm
step(
  'false arm On intro reverse?',
  `,i_1 \\nPu, i_1 \\On, j_1 \\On,`,
  `,i_1 \\nPu,`
);
