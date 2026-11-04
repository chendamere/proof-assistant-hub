import { just, stepsFor, ensure, checkPath } from './ch19-lab';

const s = stepsFor(128, 'flat');
const L = s[24]!;
const R = s[25]!;

console.log(
  'bare if',
  just(
    128,
    `,i_0 \\Os, \\Bb{if(j_0 \\Pe i_0)}{,\\Tc c_1,}{,\\Tc c_3,},`,
    `,\\Bb{if(j_0 \\Pe i_0)}{,\\Tc c_1,}{,\\Tc c_3,}, i_0 \\Os,`
  )
);
console.log(
  '4 Os',
  just(
    128,
    `,i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Bb{if(j_0 \\Pe i_0)}{,\\Tc c_1,}{,\\Tc c_3,},`,
    `,\\Bb{if(j_0 \\Pe i_0)}{,\\Tc c_1,}{,\\Tc c_3,}, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os,`
  )
);
console.log(
  'in outer',
  just(
    128,
    `,\\Bb{if(i_0 \\Pe j_0)}{,j_0 \\Ps j_1, i_0 \\Os, \\Bb{if(j_0 \\Pe i_0)}{,\\Tc c_1,}{,\\Tc c_3,},}{,\\Tc c_2,},`,
    `,\\Bb{if(i_0 \\Pe j_0)}{,j_0 \\Ps j_1, \\Bb{if(j_0 \\Pe i_0)}{,\\Tc c_1,}{,\\Tc c_3,}, i_0 \\Os,}{,\\Tc c_2,},`
  )
);

// Full path with factor-left, then Os past Bb using whatever bare used
const m1 = L.replace(
  'j_0 \\Ps j_1, \\Bb{if(i_0 \\Pe j_0)}{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_3,}',
  'j_0 \\Ps j_1, \\Bb{if(j_0 \\Pe i_0)}{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_3,}'
);
const m2 = m1.replace(
  '\\Bb{if(j_0 \\Pe i_0)}{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_3,}',
  'i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Bb{if(j_0 \\Pe i_0)}{, \\Tc c_1, }{, \\Tc c_3,}'
);

// Try one Os at a time with exact spacing from m2
console.log('m2 snippet check');
const idx = m2.indexOf('i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Bb{if(j_0 \\Pe i_0)}');
console.log('idx', idx);

const m2a = m2.replace(
  'i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Bb{if(j_0 \\Pe i_0)}{, \\Tc c_1, }{, \\Tc c_3,}',
  'j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Bb{if(j_0 \\Pe i_0)}{, \\Tc c_1, }{, \\Tc c_3,}, i_0 \\Os'
);
console.log('m2→m2a', just(128, m2, m2a));

// Maybe spaces in Tc arms: `{, \\Tc c_1, }` vs `{,\\Tc c_1,}`
const m2as = m2.replace(
  'i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Bb{if(j_0 \\Pe i_0)}{, \\Tc c_1, }{, \\Tc c_3,}',
  'j_0 \\Os, i_1 \\Os, j_1 \\Os, i_0 \\Os, \\Bb{if(j_0 \\Pe i_0)}{, \\Tc c_1, }{, \\Tc c_3,}'
);
// that's just reorder Os - not past Bb

// Use short Bb form for empty nested after factor
const m2short = m2.replace(
  '\\Bb{if(j_0 \\Pe i_0)}{, \\Tc c_1, }{, \\Tc c_3,}',
  '\\Bb{j_0 \\Pe i_0}{,\\Tc c_1,}{,\\Tc c_3,}'
);
console.log('m2→m2short', just(128, m2, m2short));
const m2as2 = m2short.replace(
  'i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Bb{j_0 \\Pe i_0}{,\\Tc c_1,}{,\\Tc c_3,}',
  'j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Bb{j_0 \\Pe i_0}{,\\Tc c_1,}{,\\Tc c_3,}, i_0 \\Os'
);
console.log('m2short→one Os', just(128, m2short, m2as2));
const m2all = m2short.replace(
  'i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Bb{j_0 \\Pe i_0}{,\\Tc c_1,}{,\\Tc c_3,}',
  '\\Bb{j_0 \\Pe i_0}{,\\Tc c_1,}{,\\Tc c_3,}, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os'
);
console.log('m2short→all Os past', just(128, m2short, m2all));
