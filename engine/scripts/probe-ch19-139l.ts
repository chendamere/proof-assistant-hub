import { just, stepsFor, ensure, checkPath } from './ch19-lab';

const s = stepsFor(139, 'flat');
const L = s[23]!;
const R = s[24]!;

const b1 = L.replace('{,i_0 \\Pu, j_0 \\nPu, i_0 \\Pe j_0,}', '{, j_0 \\nPu, i_0 \\Pu, i_0 \\Pe j_0,}');
const b2 = b1.replace(
  '\\Bb{if(i_0 \\Pu)}{, j_0 \\nPu, i_0 \\Pu, i_0 \\Pe j_0,}{, j_0 \\nPu, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}',
  'j_0 \\nPu, \\Bb{if(i_0 \\Pu)}{, i_0 \\Pu, i_0 \\Pe j_0,}{, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}'
);

// avoid equiv-code-dist: drop Pe then-arm first (iejr), then pull from else
const c1 = b2.replace('{, i_0 \\Pu, i_0 \\Pe j_0,}', '{, i_0 \\Pu,}');
console.log('b2→c1 drop Pe then', just(139, b2, c1));
const c2 = c1.replace(
  '\\Bb{if(i_0 \\Pu)}{, i_0 \\Pu,}{, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}, i_0 \\Os',
  '\\Bb{if(i_0 \\Pu)}{, i_0 \\Pu,}{, i_0 \\On, j_0 \\On, Rc(i_0; j_0),}, i_0 \\Pe j_0, i_0 \\Os'
);
console.log('c1→c2 pull Pe else', just(139, c1, c2));
console.log('c2→R', just(139, c2, R), ensure(c2) === ensure(R));

// alt: pull Pe from else first while keeping in then
const d1 = b2.replace(
  '{, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}, i_0 \\Os',
  '{, i_0 \\On, j_0 \\On, Rc(i_0; j_0),}, i_0 \\Pe j_0, i_0 \\Os'
);
console.log('b2→d1 pull Pe else only', just(139, b2, d1));
const d2 = d1.replace('{, i_0 \\Pu, i_0 \\Pe j_0,}', '{, i_0 \\Pu,}');
console.log('d1→d2 drop Pe then', just(139, d1, d2));
console.log('d2→R', just(139, d2, R), ensure(d2) === ensure(R));

// both-arm create-copy style?
const e1 = b2.replace(
  '\\Bb{if(i_0 \\Pu)}{, i_0 \\Pu, i_0 \\Pe j_0,}{, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}, i_0 \\Os',
  'i_0 \\Pe j_0, \\Bb{if(i_0 \\Pu)}{, i_0 \\Pu, i_0 \\Pe j_0,}{, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}, i_0 \\Os'
);
console.log('b2→e1 create-copy Pe', just(139, b2, e1));
const e2 = e1.replace('{, i_0 \\Pu, i_0 \\Pe j_0,}', '{, i_0 \\Pu,}');
console.log('e1→e2 drop then Pe', just(139, e1, e2));
const e3 = e2.replace('{, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}', '{, i_0 \\On, j_0 \\On, Rc(i_0; j_0),}');
console.log('e2→e3 drop else Pe', just(139, e2, e3));
console.log('e3→R', just(139, e3, R), ensure(e3) === ensure(R));
