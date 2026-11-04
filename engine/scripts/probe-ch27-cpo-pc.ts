import { just, hypFor, ensure, fingerprint as fp } from './ch27-lab';

function split(expr: string): string[] {
  const s = ensure(expr);
  const items: string[] = [];
  let depth = 0,
    start = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '{') depth++;
    else if (s[i] === '}') depth--;
    else if (s[i] === ',' && depth === 0) {
      const p = s.slice(start, i).trim();
      if (p) items.push(p);
      start = i + 1;
    }
  }
  return items;
}
function join(items: string[]) {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');
const thm = 81;
const hyp = hypFor(thm, 0);

const tests = [
  [
    ',\\In \\Ps r_1,r_1 \\nPc r,r_1 \\nPu,Cpo(r),r \\Pu,r_1 \\Pc r_10,',
    ',\\In \\Ps r_1,r_1 \\nPc r,r_1 \\nPu,Cpo(r),r_1 \\Pc r_10,r \\Pu,',
    'rPu past Pc',
  ],
  [
    ',\\In \\Ps r_1,r_1 \\nPc r,r_1 \\nPu,Cpo(r),r_1 \\Pc r_10,r \\Pu,',
    ',\\In \\Ps r_1,r_1 \\nPc r,r_1 \\nPu,r_1 \\Pc r_10,Cpo(r),r \\Pu,',
    'Cpo past Pc',
  ],
  [
    ',\\In \\Ps r_1,r_1 \\nPc r,r_1 \\nPu,Cpo(r),IsCpo(r_1;r),r_1 \\Pc r_10,',
    ',\\In \\Ps r_1,r_1 \\nPc r,r_1 \\nPu,IsCpo(r_1;r),Cpo(r),r_1 \\Pc r_10,',
    'Cpo past IsCpo',
  ],
  // rcpo-25 fold from In|nPc|nPu|Cpo|rOn|r1On|IsCpo|Pc|...|Rcpo — move IsCpo/Pc out first
  [
    ',r_1 \\nPu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),',
    ',r_1 \\nPu,Rcpo(r_1;r),',
    'rcpo-25 fold bare',
  ],
];
for (const [a, b, lab] of tests) {
  console.log(lab, just(thm, a!, b!, hyp));
}
