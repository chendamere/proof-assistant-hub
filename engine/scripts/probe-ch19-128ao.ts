import { just, stepsFor, ensure, checkPath } from './ch19-lab';

const s = stepsFor(128, 'flat');
const L = s[47]!;
const R = s[48]!;

const f1 = L.replace(
  '\\Bb{if(i_0 \\Pe j_0)}{, i_0 \\Os, j_0 \\Os, \\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_1 \\Os, j_1 \\Os, \\Tc c_3,},}{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_2, }',
  'i_0 \\Os, j_0 \\Os, \\Bb{if(i_0 \\Pe j_0)}{, \\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_1 \\Os, j_1 \\Os, \\Tc c_3,},}{, i_1 \\Os, j_1 \\Os, \\Tc c_2, }'
);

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

hop('Os0/Rc1', cur.replace('Rc(i_1; j_1), i_0 \\Os,', 'i_0 \\Os, Rc(i_1; j_1),'));
hop('Os1/Rc1', cur.replace('Rc(i_1; j_1), j_0 \\Os,', 'j_0 \\Os, Rc(i_1; j_1),'));
hop('Os0/jOc', cur.replace('j \\Oc j_1, i_0 \\Os,', 'i_0 \\Os, j \\Oc j_1,'));
hop('Os1/jOc', cur.replace('j \\Oc j_1, j_0 \\Os,', 'j_0 \\Os, j \\Oc j_1,'));
hop('Os0/iOc', cur.replace('i \\Oc i_1 , i_0 \\Os,', 'i_0 \\Os, i \\Oc i_1 ,'));
hop('Os1/iOc', cur.replace('i \\Oc i_1 , j_0 \\Os,', 'j_0 \\Os, i \\Oc i_1 ,'));

console.log('at', cur.replace(/\s+/g, ' ').slice(40, 200));

// Push Rc first (adjacent to Bb)
const p1 = cur.replace(
  'i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), \\Bb{if(i_0 \\Pe j_0)}{, \\Bb{if(i_1 \\Pe j_1)}',
  'i \\Oc i_1 , j \\Oc j_1, \\Bb{if(i_0 \\Pe j_0)}{, Rc(i_1; j_1), \\Bb{if(i_1 \\Pe j_1)}'
).replace('{, i_1 \\Os, j_1 \\Os, \\Tc c_2, }', '{, Rc(i_1; j_1), i_1 \\Os, j_1 \\Os, \\Tc c_2, }');
if (!hop('push Rc', p1)) process.exit(1);

const p2 = cur.replace(
  'i \\Oc i_1 , j \\Oc j_1, \\Bb{if(i_0 \\Pe j_0)}{, Rc(i_1; j_1), \\Bb{if(i_1 \\Pe j_1)}',
  'i \\Oc i_1 , \\Bb{if(i_0 \\Pe j_0)}{, j \\Oc j_1, Rc(i_1; j_1), \\Bb{if(i_1 \\Pe j_1)}'
).replace(
  '{, Rc(i_1; j_1), i_1 \\Os, j_1 \\Os, \\Tc c_2, }',
  '{, j \\Oc j_1, Rc(i_1; j_1), i_1 \\Os, j_1 \\Os, \\Tc c_2, }'
);
if (!hop('push jOc', p2)) process.exit(1);

const p3 = cur.replace(
  'i_0 \\Os, j_0 \\Os, i \\Oc i_1 , \\Bb{if(i_0 \\Pe j_0)}{, j \\Oc j_1, Rc(i_1; j_1), \\Bb{if(i_1 \\Pe j_1)}',
  'i_0 \\Os, j_0 \\Os, \\Bb{if(i_0 \\Pe j_0)}{, i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), \\Bb{if(i_1 \\Pe j_1)}'
).replace(
  '{, j \\Oc j_1, Rc(i_1; j_1), i_1 \\Os, j_1 \\Os, \\Tc c_2, }',
  '{, i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), i_1 \\Os, j_1 \\Os, \\Tc c_2, }'
);
if (!hop('push iOc', p3)) process.exit(1);

const p4 = cur.replace(
  'i_0 \\Os, j_0 \\Os, \\Bb{if(i_0 \\Pe j_0)}{, i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), \\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_1 \\Os, j_1 \\Os, \\Tc c_3,},}{, i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), i_1 \\Os, j_1 \\Os, \\Tc c_2, }',
  '\\Bb{if(i_0 \\Pe j_0)}{, i_0 \\Os, j_0 \\Os, i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), \\Bb{if(i_1 \\Pe j_1)}{, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_1 \\Os, j_1 \\Os, \\Tc c_3,},}{, i_0 \\Os, j_0 \\Os, i \\Oc i_1 , j \\Oc j_1, Rc(i_1; j_1), i_1 \\Os, j_1 \\Os, \\Tc c_2, }'
);
if (!hop('dist Os', p4)) process.exit(1);
console.log('→R', just(128, cur, R), ensure(cur) === ensure(R));
console.log('path', checkPath(128, [...steps, R], null, false), 'nmids', steps.length - 1);
