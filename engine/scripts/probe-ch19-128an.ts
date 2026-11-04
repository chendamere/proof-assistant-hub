import { just, stepsFor, ensure, checkPath } from './ch19-lab';

const s = stepsFor(128, 'flat');
const L = s[47]!;
const R = s[48]!;

const f1 = L.replace(
  '\\Bb{if(i_0 \\Pe j_0)}{, i_0 \\Os, j_0 \\Os, \\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_1 \\Os, j_1 \\Os, \\Tc c_3,},}{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_2, }',
  'i_0 \\Os, j_0 \\Os, \\Bb{if(i_0 \\Pe j_0)}{, \\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_1 \\Os, j_1 \\Os, \\Tc c_3,},}{, i_1 \\Os, j_1 \\Os, \\Tc c_2, }'
);
console.log('L→f1', just(128, L, f1));
console.log('f1 mid', f1.replace(/\s+/g, ' ').slice(0, 220));

// One Os at a time past Rc1, then past j Oc, then past i Oc
let cur = f1;
const steps: string[] = [L, f1];

function hop(name: string, next: string) {
  const j = just(128, cur, next);
  console.log(name, j);
  if (!j) return false;
  cur = next;
  steps.push(next);
  return true;
}

const s1 = cur.replace('Rc(i_1; j_1), i_0 \\Os,', 'i_0 \\Os, Rc(i_1; j_1),');
if (!hop('Os0 past Rc1', s1)) process.exit(1);
const s2 = cur.replace('Rc(i_1; j_1), j_0 \\Os,', 'j_0 \\Os, Rc(i_1; j_1),');
if (!hop('Os1 past Rc1', s2)) process.exit(1);

// now: ... i Oc i1, j Oc j1, i0 Os, j0 Os, Rc1, Bb
const s3 = cur.replace('j \\Oc j_1, i_0 \\Os,', 'i_0 \\Os, j \\Oc j_1,');
if (!hop('Os0 past jOc', s3)) process.exit(1);
const s4 = cur.replace('j \\Oc j_1, j_0 \\Os,', 'j_0 \\Os, j \\Oc j_1,');
if (!hop('Os1 past jOc', s4)) process.exit(1);

// now: ... i Oc i1, i0 Os, j0 Os, j Oc j1, Rc1, Bb
const s5 = cur.replace('i \\Oc i_1 , i_0 \\Os,', 'i_0 \\Os, i \\Oc i_1 ,');
if (!hop('Os0 past iOc', s5)) {
  // try without space
  const s5b = cur.replace('i \\Oc i_1, i_0 \\Os,', 'i_0 \\Os, i \\Oc i_1,');
  console.log('alt', just(128, cur, s5b));
  console.log('cur snippet', cur.match(/.{0,40}i \\\\Oc i_1.{0,40}/)?.[0]);
  process.exit(1);
}
const s6 = cur.replace('i \\Oc i_1 , j_0 \\Os,', 'j_0 \\Os, i \\Oc i_1 ,');
if (!hop('Os1 past iOc', s6)) process.exit(1);

// now: ... i0 Os, j0 Os, i Oc i1, j Oc j1, Rc1, Bb — push
const s7 = cur.replace(
  'i_0 \\Os, j_0 \\Os, i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), \\Bb{if(i_0 \\Pe j_0)}{, \\Bb{if(i_1 \\Pe j_1)}',
  'i_0 \\Os, j_0 \\Os, j \\Oc j_1, Rc(i_1; j_1), \\Bb{if(i_0 \\Pe j_0)}{, i \\Oc i_1 , \\Bb{if(i_1 \\Pe j_1)}'
).replace('{, i_1 \\Os, j_1 \\Os, \\Tc c_2, }', '{, i \\Oc i_1 , i_1 \\Os, j_1 \\Os, \\Tc c_2, }');
if (!hop('push iOc', s7)) process.exit(1);

const s8 = cur.replace(
  'i_0 \\Os, j_0 \\Os, j \\Oc j_1, Rc(i_1; j_1), \\Bb{if(i_0 \\Pe j_0)}{, i \\Oc i_1 , \\Bb{if(i_1 \\Pe j_1)}',
  'i_0 \\Os, j_0 \\Os, Rc(i_1; j_1), \\Bb{if(i_0 \\Pe j_0)}{, i \\Oc i_1 , j \\Oc j_1, \\Bb{if(i_1 \\Pe j_1)}'
).replace(
  '{, i \\Oc i_1 , i_1 \\Os, j_1 \\Os, \\Tc c_2, }',
  '{, i \\Oc i_1 , j \\Oc j_1, i_1 \\Os, j_1 \\Os, \\Tc c_2, }'
);
if (!hop('push jOc', s8)) process.exit(1);

const s9 = cur.replace(
  'i_0 \\Os, j_0 \\Os, Rc(i_1; j_1), \\Bb{if(i_0 \\Pe j_0)}{, i \\Oc i_1 , j \\Oc j_1, \\Bb{if(i_1 \\Pe j_1)}',
  'i_0 \\Os, j_0 \\Os, \\Bb{if(i_0 \\Pe j_0)}{, i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), \\Bb{if(i_1 \\Pe j_1)}'
).replace(
  '{, i \\Oc i_1 , j \\Oc j_1, i_1 \\Os, j_1 \\Os, \\Tc c_2, }',
  '{, i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), i_1 \\Os, j_1 \\Os, \\Tc c_2, }'
);
if (!hop('push Rc', s9)) process.exit(1);

const s10 = cur.replace(
  'i_0 \\Os, j_0 \\Os, \\Bb{if(i_0 \\Pe j_0)}{, i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), \\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_1 \\Os, j_1 \\Os, \\Tc c_3,},}{, i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), i_1 \\Os, j_1 \\Os, \\Tc c_2, }',
  '\\Bb{if(i_0 \\Pe j_0)}{, i_0 \\Os, j_0 \\Os, i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), \\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_1 \\Os, j_1 \\Os, \\Tc c_3,},}{, i_0 \\Os, j_0 \\Os, i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), i_1 \\Os, j_1 \\Os, \\Tc c_2, }'
);
if (!hop('dist Os', s10)) process.exit(1);
console.log('→R', just(128, cur, R), ensure(cur) === ensure(R));
console.log('path', checkPath(128, [...steps, R], null, false));
console.log('nmids', steps.length - 1);
