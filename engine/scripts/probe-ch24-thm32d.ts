import { just, fingerprint, makeJust, allRules } from './ch24-lab';

const L = ',i \\nPu,i \\On,\\In \\Ps i,R(i),Del(j),';
const R = ',i \\nPu,i \\On,\\In \\Pn i,R(i),Del(j),';

// Try many mids
const mids = [
  ',i \\nPu,\\In \\Ps i,i \\On,R(i),Del(j),',
  ',i \\On,i \\nPu,\\In \\Ps i,R(i),Del(j),',
  ',i \\nPu,i \\On,i \\On,\\In \\Ps i,R(i),Del(j),',
  ',i \\nPu,i \\On,\\In \\Ps i,i \\On,R(i),Del(j),',
  ',\\In \\Ps i,i \\nPu,i \\On,R(i),Del(j),',
  ',i \\nPu,i \\On,R(i),\\In \\Ps i,Del(j),',
  ',i \\nPu,i \\On,R(i),Del(j),\\In \\Ps i,',
  ',i \\nPu,i \\On,\\In \\Pn i,i \\On,R(i),Del(j),', // duplex On then convert?
  ',i \\nPu,i \\On,\\In \\Ps i,\\In \\Ps i,R(i),Del(j),',
  ',i \\nPu,i \\On,\\In \\Ps i,\\In \\Pn i,R(i),Del(j),',
];

console.log('direct', just(32, L, R));
for (const m of mids) {
  const a = just(32, L, m);
  const b = just(32, m, R);
  if (a || b) console.log((a ?? 'FAIL') + ' / ' + (b ?? 'FAIL'), fingerprint(m).slice(0, 70));
}

// Search rules involving In Ps and In Pn
const hits = allRules.filter(
  (r) =>
    /\\In\s*\\Ps/.test(r.leftSide + r.rightSide) &&
    /\\In\s*\\Pn/.test(r.leftSide + r.rightSide)
);
console.log('\nInPs<->InPn rules:', hits.length);
for (const r of hits.slice(0, 40)) {
  console.log(r.id, '|', r.leftSide, '=>', r.rightSide);
}
