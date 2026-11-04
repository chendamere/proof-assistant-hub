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
  ',\\In \\Ps r_1,r_1 \\nPu,r_1 \\nPc r,Cpo(r),IsCpo(r_1;r),r \\On,r_1 \\On,r_1 \\Pc r_10,r_10 \\Pu,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),';

function go(next: string, label: string) {
  const h = just(81, cur, next, hyp);
  console.log(label, h ?? 'FAIL');
  if (!h) return false;
  cur = fp(next);
  return true;
}
function show(tag: string) {
  console.log(tag, split(cur).map(kk).join(' | '));
}
function swap(i: number, label: string) {
  const A = split(cur);
  const n = A.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  return go(join(n), label);
}

show('start');
// Park Ons past Pc
for (let g = 0; g < 5; g++) {
  const A = split(cur);
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  const iIs = A.findIndex((x) => /^IsCpo/.test(x));
  if (iPc === iIs + 1) break;
  if (!swap(iPc - 1, `prePc ${kk(A[iPc - 1]!)}`)) break;
}
show('Ons parked');

// Unfold
{
  const A = split(cur);
  const i = A.findIndex((x) => /^IsCpo/.test(x));
  const n = A.slice();
  n.splice(i, 1, 'r_1 \\nPc r', 'r \\Pu');
  go(join(n), 'unfold');
}
show('unfold');

// Probe key swaps from here
const A = split(cur);
for (let i = 0; i + 1 < A.length; i++) {
  const n = A.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  const h = just(81, cur, join(n), hyp);
  if (h) console.log(`  ok ${i}:${kk(A[i]!)} <-> ${kk(A[i + 1]!)}  ${h}`);
}

// Try: rPu past Pc (need adjacent) — currently ... Cpo | nPc | rPu | Pc
console.log('\n--- move rPu past Pc ---');
swap(
  split(cur).findIndex((x) => kk(x) === kk('r \\Pu')),
  'rPu past Pc'
);
show('after rPu/Pc');

// Now Cpo past nPc?
{
  const B = split(cur);
  const iC = B.findIndex((x) => kk(x) === kk('Cpo(r)'));
  console.log('neighbors of Cpo', kk(B[iC]!), kk(B[iC + 1]!));
  swap(iC, `Cpo past ${kk(B[iC + 1]!)}`);
}
show('after CpoR');

// Keep moving Cpo right past Pc
for (let g = 0; g < 6; g++) {
  const B = split(cur);
  const iC = B.findIndex((x) => kk(x) === kk('Cpo(r)'));
  const iPc = B.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  if (iC > iPc) break;
  if (!swap(iC, `CpoR ${kk(B[iC + 1]!)}`)) break;
}
show('Cpo past Pc');

// Now try bring fold pair (nPc + rPu) left to In
console.log('\n--- bring to In ---');
for (let g = 0; g < 20; g++) {
  const B = split(cur);
  const iIn = B.findIndex((x) => /^\\In/.test(x));
  const iPu = B.findIndex((x) => kk(x) === kk('r \\Pu'));
  const npcIdxs = B.map((x, i) => (kk(x) === kk('r_1 \\nPc r') ? i : -1)).filter((i) => i >= 0);
  // want In | nPc | rPu or In | rPu | nPc
  if (iPu === iIn + 1 || npcIdxs.includes(iIn + 1)) {
    const adj = npcIdxs.find((i) => Math.abs(i - iPu) === 1);
    if (adj != null && (Math.min(adj, iPu) === iIn + 1 || Math.min(adj, iPu) === iIn)) {
      console.log('fold-ready', split(cur).map(kk).join(' | '));
      break;
    }
  }
  // move leftmost of {first nPc right of In, rPu} left
  const candidates = [...npcIdxs.filter((i) => i > iIn), iPu].filter((i) => i > iIn + 0).sort((a, b) => a - b);
  const lo = candidates[0]!;
  if (lo <= iIn + 1 && candidates.length > 1) {
    // try move second
    const lo2 = candidates[1]!;
    if (!swap(lo2 - 1, `L2 ${kk(B[lo2 - 1]!)}`)) {
      show('stuck');
      break;
    }
    continue;
  }
  if (lo > iIn + 1) {
    if (!swap(lo - 1, `L ${kk(B[lo - 1]!)}`)) {
      // undup?
      if (npcIdxs.length >= 2 && npcIdxs[1] === npcIdxs[0]! + 1) {
        const n = B.slice();
        n.splice(npcIdxs[1]!, 1);
        if (go(join(n), 'undup')) continue;
      }
      show('stuck2');
      break;
    }
    continue;
  }
  show('done-loop');
  break;
}
show('end');
