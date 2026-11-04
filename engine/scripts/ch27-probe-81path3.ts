import { just, hypFor, fingerprint as fp, ensure } from './ch27-lab.ts';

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
const hyp = hypFor(81, 0);
let cur =
  ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\Pc r_10,Cpo(r),IsCpo(r_1;r),r \\On,r_1 \\On,r_10 \\Pu,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),';

function go(next: string, label: string) {
  const h = just(81, cur, next, hyp);
  console.log(label, h ?? 'FAIL');
  if (!h) return false;
  cur = fp(next);
  return true;
}
function show(tag: string) {
  console.log('>>', tag, split(cur).map(kk).join(' | '));
}
function swapAt(i: number, label: string) {
  const A = split(cur);
  const n = A.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  return go(join(n), `${label}`);
}
function listOk() {
  const A = split(cur);
  for (let i = 0; i + 1 < A.length; i++) {
    const n = A.slice();
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    const h = just(81, cur, join(n), hyp);
    if (h) console.log(`  ${i}: ${kk(A[i]!)} ↔ ${kk(A[i + 1]!)}  ${h}`);
  }
}

show('folded');
listOk();

// Park Ons past r10Pu
console.log('\n=== Ons past r10Pu ===');
for (let g = 0; g < 6; g++) {
  const A = split(cur);
  const iR10 = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  const iROn = A.findIndex((x) => kk(x) === kk('r \\On'));
  if (iROn < 0 || iR10 < 0 || iROn > iR10) break;
  // swap token left of r10Pu past it
  if (!swapAt(iR10 - 1, `preR10 ${kk(A[iR10 - 1]!)}`)) break;
}
show('Ons/r10');
listOk();

// Unfold and try bring to In with Cpo parking past r10Pu
console.log('\n=== unfold ===');
{
  const A = split(cur);
  const i = A.findIndex((x) => /^IsCpo/.test(x));
  const n = A.slice();
  n.splice(i, 1, 'r_1 \\nPc r', 'r \\Pu');
  go(join(n), 'unfold');
}
show('unfold');
listOk();

// Move rPu far right past everything except Rcpo
console.log('\n=== rPu far right ===');
for (let g = 0; g < 12; g++) {
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  if (iPu + 1 >= A.length || kk(A[iPu + 1]!) === kk('Rcpo(r_1;r)')) break;
  if (!swapAt(iPu, `rPuR ${kk(A[iPu + 1]!)}`)) break;
}
show('rPu end');
listOk();

// Can Cpo move right now?
console.log('\n=== Cpo right ===');
for (let g = 0; g < 12; g++) {
  const A = split(cur);
  const iC = A.findIndex((x) => kk(x) === kk('Cpo(r)'));
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  if (iC < 0 || iC >= iPu - 1) break;
  if (!swapAt(iC, `CpoR ${kk(A[iC + 1]!)}`)) break;
}
show('Cpo moved');

// Try rcpo-25 style: nPu + Cpo + rOn + r1On + Rcpo contiguous?
console.log('\n=== rcpo-25 probes ===');
const probes: [string, string][] = [
  [
    'expand rcpo',
    ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\Pc r_10,Cpo(r),IsCpo(r_1;r),r_10 \\Pu,r \\On,r_1 \\On,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),',
    ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\Pc r_10,IsCpo(r_1;r),r_10 \\Pu,Cpo(r),r \\On,r_1 \\On,Rcpo(r_1;r),Cpo(r_10),r_10 \\On,',
  ],
];
// Can we get IsCpo left of Pc via nPu parking past IsCpo after moving Pc/Cpo?
// From In|nPu|Pc|Cpo|IsCpo: move Pc past Cpo, then?
console.log('Pc past Cpo?', just(81,
  ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\Pc r_10,Cpo(r),IsCpo(r_1;r),',
  ',\\In \\Ps r_1,r_1 \\nPu,Cpo(r),r_1 \\Pc r_10,IsCpo(r_1;r),',
  hyp) ?? 'null');

console.log('Cpo past IsCpo?', just(81,
  ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\Pc r_10,Cpo(r),IsCpo(r_1;r),',
  ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\Pc r_10,IsCpo(r_1;r),Cpo(r),',
  hyp) ?? 'null');

console.log('nPu past Pc?', just(81,
  ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\Pc r_10,Cpo(r),IsCpo(r_1;r),',
  ',\\In \\Ps r_1,r_1 \\Pc r_10,r_1 \\nPu,Cpo(r),IsCpo(r_1;r),',
  hyp) ?? 'null');

console.log('nPu past Cpo?', just(81,
  ',\\In \\Ps r_1,r_1 \\Pc r_10,r_1 \\nPu,Cpo(r),IsCpo(r_1;r),',
  ',\\In \\Ps r_1,r_1 \\Pc r_10,Cpo(r),r_1 \\nPu,IsCpo(r_1;r),',
  hyp) ?? 'null');

console.log('nPu past IsCpo?', just(81,
  ',\\In \\Ps r_1,r_1 \\Pc r_10,Cpo(r),r_1 \\nPu,IsCpo(r_1;r),',
  ',\\In \\Ps r_1,r_1 \\Pc r_10,Cpo(r),IsCpo(r_1;r),r_1 \\nPu,',
  hyp) ?? 'null');

// Gradual: In past nPu already at left. Need IsCpo to In.
// unfold, move nPc+rPu left past Pc and Cpo to In
console.log('\n=== from folded: unfold, nPc left to In ===');
cur =
  ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\Pc r_10,Cpo(r),IsCpo(r_1;r),r \\On,r_1 \\On,r_10 \\Pu,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),';
{
  const A = split(cur);
  const i = A.findIndex((x) => /^IsCpo/.test(x));
  const n = A.slice();
  n.splice(i, 1, 'r_1 \\nPc r', 'r \\Pu');
  go(join(n), 'unfold2');
}
show('u2');
// First get Cpo out: park rPu right of Ons briefly? Or move Cpo left past Pc then out?
// Move Cpo left past Pc to ... wait Cpo is already left of nPc.
// Order: In|nPu|Pc|Cpo|nPc|rPu|Ons
// Swap Cpo left past Pc: In|nPu|Cpo|Pc|nPc|rPu
if (swapAt(2, 'Cpo left past Pc')) show('CpoL');
// Now In|nPu|Cpo|Pc|nPc|rPu — move nPu past Cpo?
if (swapAt(1, 'nPu past Cpo')) show('nPu/Cpo');
listOk();

// Move Cpo left past nPu to right after In? In|Cpo|nPu|Pc|nPc|rPu
if (swapAt(1, 'Cpo past nPu')) show('Cpo/nPu');
listOk();

// Can we move Cpo past In? or park Cpo via dropping?
console.log('Cpo past In?', just(81,
  ',\\In \\Ps r_1,Cpo(r),r_1 \\nPu,r_1 \\Pc r_10,r_1 \\nPc r,r \\Pu,',
  ',Cpo(r),\\In \\Ps r_1,r_1 \\nPu,r_1 \\Pc r_10,r_1 \\nPc r,r \\Pu,',
  hyp) ?? 'null');
