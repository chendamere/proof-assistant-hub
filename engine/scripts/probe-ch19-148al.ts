import { just, ensure, hypFor } from './ch19-lab';

const hyp = hypFor(148);
const step = (l: string, a: string, b: string) => {
  const j = just(148, ensure(a), ensure(b), hyp);
  console.log(`${l}: ${j ?? 'FAIL'}`);
  return !!j;
};

// After rev35:
const start = ensure(
  `,i_1 \\nPu, i_2 \\nPu, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, \\In \\Ps i_1, i_1 \\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
);
const B = ensure(
  `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
);

console.log('=== fail55 to B ===');
// Goal: In Ps, Pne, nPu/On block, Rc, hyp Pne
// Have: nPu, i2 nPu, i2 On, j nPu..., In Ps, i1 On, Pne, Rc, hyp
// Strategy: bubble In Ps to front; move i1 On into On block; get Pne after In Ps

const chain = [
  // move i1 On past Pne? or move Pne before i1 On already adjacent after In Ps: In Ps, i1 On, Pne
  // First swap i1 On past... actually move In Ps left
  `,i_1 \\nPu, i_2 \\nPu, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, \\In \\Ps i_1, j_2\\On, i_1 \\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
  `,i_1 \\nPu, i_2 \\nPu, i_2 \\On, j_1 \\nPu, j_2 \\nPu, \\In \\Ps i_1, j_1 \\On, j_2\\On, i_1 \\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
  `,i_1 \\nPu, i_2 \\nPu, i_2 \\On, j_1 \\nPu, \\In \\Ps i_1, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
  `,i_1 \\nPu, i_2 \\nPu, i_2 \\On, \\In \\Ps i_1, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
  `,i_1 \\nPu, i_2 \\nPu, \\In \\Ps i_1, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
  `,i_1 \\nPu, \\In \\Ps i_1, i_2 \\nPu, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
  `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
];

let cur = start;
for (let i = 0; i < chain.length; i++) {
  const n = ensure(chain[i]!);
  if (!step(`b${i}`, cur, n)) {
    console.log('stuck at', i);
    break;
  }
  cur = n;
}

// Now: In Ps, i1 nPu, i2 nPu, i2 On, j..., i1 On, Pne, Rc, hyp
// Need: In Ps, Pne, i1 nPu, i2 nPu, i1 On, i2 On, j..., Rc, hyp
// Bubble Pne left past i1 On and nPu/On; also fix i1 On position (should be with i2 On after i1 nPu i2 nPu)
{
  const more = [
    // move i1 On left next to i2 On
    `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, i_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
    `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_2 \\On, j_1 \\nPu, j_2 \\nPu, i_1 \\On, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
    `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_2 \\On, j_1 \\nPu, i_1 \\On, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
    `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_2 \\On, i_1 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
    `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
  ];
  for (let i = 0; i < more.length; i++) {
    const n = ensure(more[i]!);
    if (!step(`m${i}`, cur, n)) {
      console.log('stuck m', i, cur.slice(0, 120));
      break;
    }
    cur = n;
  }
  // Now bubble Pne left to after In Ps - same as fail52 path
  // cur: In Ps, i1 nPu, i2 nPu, i1 On, i2 On, j1 nPu, j2 nPu, j1 On, j2 On, Pne, Rc, hyp
  // Want: In Ps, Pne, i1 nPu, ..., Rc, hyp  (=B)
  const pne = [
    `,\\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
    // better use the known fail52-style full bubble of both Pne
  ];
  // Use exact fail52 reverse: move each Pne left
  // Actually B = In Ps, i1 Pne, j1 Pne, then nPu/On, Rc, hyp
  // From cur move i1 Pne left through all
  const atoms = ['i_1 \\nPu', 'i_2 \\nPu', 'i_1 \\On', 'i_2 \\On', 'j_1 \\nPu', 'j_2 \\nPu', 'j_1 \\On', 'j_2\\On'];
  // Bubble i1 Pne from after atoms to before atoms (right after In Ps)
  // Start: In Ps, atoms..., i1 Pne, j1 Pne, Rc, hyp
  // Step: swap i1 Pne left one at a time
  let mid = atoms.slice();
  // verify cur
  const expect = ensure(
    `,\\In \\Ps i_1, ${atoms.join(', ')}, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  console.log('cur==expect', cur === expect);
  console.log('cur', cur.slice(0, 160));
  console.log('exp', expect.slice(0, 160));

  // Move i1 Pne left across atoms (from right)
  for (let k = mid.length - 1; k >= 0; k--) {
    const left = mid.slice(0, k);
    const right = mid.slice(k);
    // i1 Pne is just before j1 Pne; swap with mid[k]
    const before = ensure(
      `,\\In \\Ps i_1, ${left.join(', ')}${left.length ? ', ' : ''}${right.join(', ')}, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
    );
    const after = ensure(
      `,\\In \\Ps i_1, ${left.join(', ')}${left.length ? ', ' : ''}i_1 \\Pne i_2, ${right.join(', ')}, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
    );
    // Actually simpler: from known working fail52 path in reverse...
  }
}

// Simpler adjacent bubble of i1 Pne then j1 Pne
{
  console.log('\n=== pne bubble ===');
  let c = ensure(
    `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`
  );
  const steps = [
    `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, i_1 \\Pne i_2, j_2\\On, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
    `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, i_1 \\Pne i_2, j_1 \\On, j_2\\On, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
    `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, i_1 \\Pne i_2, j_2 \\nPu, j_1 \\On, j_2\\On, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
    `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, i_1 \\Pne i_2, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
    `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_1 \\Pne i_2, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
    `,\\In \\Ps i_1, i_1 \\nPu, i_2 \\nPu, i_1 \\Pne i_2, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
    `,\\In \\Ps i_1, i_1 \\nPu, i_1 \\Pne i_2, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
    `,\\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
    // now j1 Pne
    `,\\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_1 \\Pne j_2, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
    `,\\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\Pne j_2, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
    `,\\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_1 \\Pne j_2, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
    `,\\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\Pne j_2, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
    `,\\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, i_2 \\nPu, i_1 \\On, j_1 \\Pne j_2, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
    `,\\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, i_2 \\nPu, j_1 \\Pne j_2, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
    `,\\In \\Ps i_1, i_1 \\Pne i_2, i_1 \\nPu, j_1 \\Pne j_2, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
    `,\\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, i_1 \\nPu, i_2 \\nPu, i_1 \\On, i_2 \\On, j_1 \\nPu, j_2 \\nPu, j_1 \\On, j_2\\On, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,`,
  ];
  for (let i = 0; i < steps.length; i++) {
    const n = ensure(steps[i]!);
    if (!step(`p${i}`, c, n)) {
      console.log('stuck p', i);
      break;
    }
    c = n;
  }
  step('=B', c, B);
}
