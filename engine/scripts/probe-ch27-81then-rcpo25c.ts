import { just, hypFor, fingerprint as fp, ensure } from './ch27-lab';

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
// nPu | Cpo | rOn | r1On | nPc | In | Rcpo | IsCpo | Pc | ...
let cur =
  ',r_1 \\nPu,Cpo(r),r \\On,r_1 \\On,r_1 \\nPc r,\\In \\Ps r_1,Rcpo(r_1;r),IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\Pu,Cpo(r_10),r_10 \\On,';

function go(next: string, label: string) {
  const h = just(thm, cur, next, hyp);
  console.log(label, h ?? 'FAIL');
  if (!h) return false;
  cur = fp(next);
  console.log('  ', split(cur).map(kk).join(' | '));
  return true;
}

// nPc past In
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('r_1 \\nPc r'));
  const n = A.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  go(join(n), 'nPc past In');
}
// nPc past Rcpo?
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('r_1 \\nPc r'));
  console.log('next to nPc', kk(A[i + 1]!));
  const n = A.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  go(join(n), 'nPc past Rcpo');
}
// In past Rcpo?
{
  const A = split(cur);
  const i = A.findIndex((x) => /^\\In/.test(x));
  console.log('In next', i >= 0 ? kk(A[i + 1]!) : null);
  if (i >= 0) {
    const n = A.slice();
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    go(join(n), 'In past next');
  }
}
// From nPu|Cpo|rOn|r1On|In|Rcpo|nPc|... try In past Rcpo after nPc is past Rcpo
show_swaps();
function show_swaps() {
  const A = split(cur);
  console.log('state', A.map(kk).join(' | '));
  for (let i = 0; i + 1 < A.length; i++) {
    const n = A.slice();
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    const h = just(thm, cur, join(n), hyp);
    if (h) console.log(i, kk(A[i]!), '<->', kk(A[i + 1]!), h);
  }
}

// Alternative: move In left past r1On temporarily, move nPc past Rcpo, move In right past Rcpo from other side?
// Or: r1On past nPc and In: 
console.log('\n--- alt: r1On right ---');
cur =
  ',r_1 \\nPu,Cpo(r),r \\On,r_1 \\On,r_1 \\nPc r,\\In \\Ps r_1,Rcpo(r_1;r),IsCpo(r_1;r),r_1 \\Pc r_10,r_10 \\Pu,Cpo(r_10),r_10 \\On,';
{
  // swap r1On with nPc
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('r_1 \\On'));
  // there may be only one r_1 On at idx 3
  const n = A.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  go(join(n), 'r1On past nPc');
}
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('r_1 \\On'));
  const n = A.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  go(join(n), `r1On past ${kk(A[i + 1]!)}`);
}
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('r_1 \\On'));
  const n = A.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  go(join(n), `r1On past ${kk(A[i + 1]!)}`);
}
show_swaps();
