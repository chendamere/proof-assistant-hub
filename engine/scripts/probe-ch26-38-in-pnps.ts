import { just, hypFor, ensure } from './ch26-lab';

const hyp = hypFor(38);
const hop = (a: string, b: string) => {
  const j = just(38, a, b, hyp);
  return j && j !== 'thm-empty-branch-null' ? j : null;
};

console.log('direct', hop(',\\In \\Pn r_1,r_1 \\On,', ',\\In \\Ps r_1,r_1 \\On,'));
console.log('with Op', hop(',\\In \\Pn r_1,r_1 \\On,r_1 \\Op,', ',\\In \\Ps r_1,r_1 \\On,r_1 \\Op,'));
console.log('nsiin?', hop(',\\In \\Pn r_1,r_1 \\nPs r_10,', ',\\In \\Ps r_1,r_1 \\nPs r_10,'));
console.log(
  'via On swap',
  hop(',\\In \\Pn r_1,r_1 \\On,', ',r_1 \\On,\\In \\Pn r_1,'),
  hop(',r_1 \\On,\\In \\Pn r_1,', ',r_1 \\On,\\In \\Ps r_1,'),
);

// Hyp application: maybe L is hyp RHS and R is something else?
console.log('hyp', hyp);

// Check if applying hyp reverse converts somehow
const L =
  ',r_2 \\nPc r_10,r_2 \\nPs r_10,r_1 \\nPc r_20,r_1 \\nPs r_20,r_1 \\nPs r_10,r_2 \\nPs r_20,r_1 \\nPu,r_2 \\nPu,r_1 \\On,r_2 \\On,\\In \\Pn r_1,r_1 \\Pne r_2,r_1 \\Pc r_10,r_2 \\Pc r_20,r_1 \\nPc r_2,r_20 \\Pu,r_10 \\Pu,Cpo(r_10),Cpo(r_20),r_1 \\Pne r_2,r_1 \\Op,r_2 \\Op,';
const R =
  ',\\In \\Ps r_1,r_1 \\Pne r_2,r_1 \\Pc r_10,r_2 \\Pc r_20,r_1 \\nPc r_2,r_20 \\Pu,r_10 \\Pu,r_2 \\nPc r_10,r_1 \\nPc r_20,r_1 \\nPs r_20,r_1 \\nPs r_10,r_2 \\nPs r_20,r_1 \\nPu,r_1 \\On,r_2 \\nPs r_10,r_2 \\nPu,r_2 \\On,Cpo(r_10),Cpo(r_20),r_1 \\Pne r_2,r_1 \\Op,r_2 \\Op,';

// Wait - R has MORE than just In flip! Looking at dump again for 33:
// Actually dump said drop In Pn add In Ps for 33 - but R in dumpFails for 33->34 was different
// Recheck - fail indices may have been 32 add Pne, 33 In flip with reorder

function split(expr: string): string[] {
  const s = ensure(expr);
  const items: string[] = [];
  let depth = 0, start = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '{') depth++;
    else if (s[i] === '}') depth--;
    else if (s[i] === ',' && depth === 0) {
      const p = s.slice(start, i).trim();
      if (p) items.push(p);
      start = i + 1;
    }
  }
  const t = s.slice(start).trim();
  if (t) items.push(t);
  return items;
}
const kk = (x: string) => x.replace(/\s+/g, '');
import { stepsFor } from './ch26-lab';
const steps = stepsFor(38, 'then');
const A = split(steps[33]!), B = split(steps[34]!);
console.log('L33', steps[33]);
console.log('R34', steps[34]);
const ca = new Map<string, number>(), cb = new Map<string, number>();
A.forEach((x) => ca.set(kk(x), (ca.get(kk(x)) ?? 0) + 1));
B.forEach((x) => cb.set(kk(x), (cb.get(kk(x)) ?? 0) + 1));
for (const [k, n] of ca) {
  const d = n - (cb.get(k) ?? 0);
  if (d) console.log('drop', k, d);
}
for (const [k, n] of cb) {
  const d = n - (ca.get(k) ?? 0);
  if (d) console.log('add', k, d);
}
console.log('len', A.length, B.length);
