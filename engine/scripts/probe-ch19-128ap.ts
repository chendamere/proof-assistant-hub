import { just, stepsFor, ensure } from './ch19-lab';

const s = stepsFor(128, 'flat');
const L = s[59]!;
const R = s[60]!;
console.log('direct', just(128, L, R));
console.log('n left', s.length - 60);

// Fold true arm inner: i Oc i1, j Oc j1, Rc, Bb{i1 Pe j1}{i1 Os,j1 Os,c1}{...c3} → Bb{i Pne j}{c1}{c3}
// This is reverse of thm0 / def of Pne, but inside outer arm with i0 Os prefix.

const bare = just(
  128,
  `,i \\Oc i_1, j \\Oc j_1, Rc(i_1; j_1), \\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_1 \\Os, j_1 \\Os, \\Tc c_3, },`,
  `,\\Bb{if(i \\Pne j)}{, \\Tc c_1, }{, \\Tc c_3, },`
);
console.log('bare fold Pne', bare);

const withOs = just(
  128,
  `,i_0 \\Os, j_0 \\Os, i \\Oc i_1, j \\Oc j_1, Rc(i_1; j_1), \\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_1 \\Os, j_1 \\Os, \\Tc c_3, },`,
  `,i_0 \\Os, j_0 \\Os, \\Bb{if(i \\Pne j)}{, \\Tc c_1, }{, \\Tc c_3, },`
);
console.log('with Os prefix', withOs);

// False arm separately: i Oc i1, j Oc j1, Rc, i1 Os, j1 Os, c2 → c2 only?
console.log(
  'false fold',
  just(
    128,
    `,i \\Oc i_1, j \\Oc j_1, Rc(i_1; j_1), i_1 \\Os, j_1 \\Os, \\Tc c_2,`,
    `,\\Tc c_2,`
  )
);

// One arm at a time on full expr
const m1 = L.replace(
  'i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), \\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_1 \\Os, j_1 \\Os, \\Tc c_3,}',
  '\\Bb{if(i \\Pne j)}{, \\Tc c_1, }{, \\Tc c_3,}'
);
console.log('L→m1 true fold', just(128, L, m1));
const m2 = m1.replace(
  'i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), i_1 \\Os, j_1 \\Os, \\Tc c_2,',
  '\\Tc c_2,'
);
console.log('m1→m2 false fold', just(128, m1, m2));
console.log('m2→R', just(128, m2, R), ensure(m2) === ensure(R));
