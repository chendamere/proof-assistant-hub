import { just } from './ch19-lab';

// 46 bare variants
console.log(
  '46 free Pe dup',
  just(140, `, i_1 \\Pe j_1,`, `, i_1 \\Pe j_1, i_1 \\Pe j_1,`)
);
console.log(
  '46 with Bb',
  just(
    140,
    `, i_1 \\Pe j_1, \\Bb{if(i_1 \\Pe j_1)}{,\\Tc c_1,}{,\\Tc c_2,},`,
    `, i_1 \\Pe j_1, i_1 \\Pe j_1, \\Bb{if(i_1 \\Pe j_1)}{,\\Tc c_1,}{,\\Tc c_2,},`
  )
);

// After 42, use focus to true: Pe, Tc c1 — then recreate Bb?
console.log(
  'focus after 42',
  just(
    140,
    `, i_1 \\Pe j_1, \\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Pe j_1, \\Tc c_1,}{, \\Tc c_2,}`,
    `, i_1 \\Pe j_1, \\Tc c_1,`
  )
);
console.log(
  'focus 44 bare',
  just(
    140,
    `, i_1 \\Pe j_1, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1,}{, \\Tc c_2,}`,
    `, i_1 \\Pe j_1, \\Tc c_1,`
  )
);

// Alternative: start from Pe Bb, use empty-branch style for Pe
console.log(
  'lbif Pe',
  just(
    140,
    `\\Blb{if(i_1 \\Pe j_1)}{,}{,}`,
    `\\Blb{}{, i_1 \\Pe j_1,}{, i_1 \\nPe j_1,}`
  )
);

// Use Ot creation: j1 Pu in else → Ot → Pe?
console.log(
  'null0 on j in else context',
  just(140, `, j_1 \\Pu,`, `, \\Ot m, j_1 \\Pe m, m \\Os,`)
);
console.log(
  'then Pe-sym rename?',
  just(140, `, \\Ot m, j_1 \\Pe m, m \\Os, i_1 \\nPu,`, `, \\Ot m, i_1 \\Pe j_1, m \\Os, i_1 \\nPu,`)
);

// Check if book typo: maybe outer else should be nPe?
// Compare step 5→6 distribution — outer else gets Tc c1 (true Pe arm)
console.log(
  '\nIf outer were nPe, dist would want c2:',
  just(
    140,
    `, i_1 \\nPu, j_1 \\Pu, i_1 \\nPe j_1, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1,}{, \\Tc c_2,}`,
    `, i_1 \\nPu, j_1 \\Pu, i_1 \\nPe j_1, \\Tc c_2,`
  )
);
console.log(
  'with Pe gets c1',
  just(
    140,
    `, i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1, \\Bb{if(i_1 \\Pe j_1)}{, \\Tc c_1,}{, \\Tc c_2,}`,
    `, i_1 \\nPu, j_1 \\Pu, i_1 \\Pe j_1, \\Tc c_1,`
  )
);
