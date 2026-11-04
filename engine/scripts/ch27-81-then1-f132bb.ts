import { just, hypFor, fingerprint as fp, stepsFor, ensure } from './ch27-lab';

const hyp = hypFor(81, 1);
const all = stepsFor(81, 'then', 1).map(fp);
const tgt = all[133]!;
let s = all[132]!;
const path: string[] = [s];

function split(expr: string): string[] {
  const str = ensure(expr);
  const items: string[] = [];
  let depth = 0,
    start = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i] === '{') depth++;
    else if (str[i] === '}') depth--;
    else if (str[i] === ',' && depth === 0) {
      const p = str.slice(start, i).trim();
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
function show(tag: string) {
  console.log(tag, split(s).map(kk).join(' | '));
}
function go(nxt: string, label: string): boolean {
  const nf = fp(nxt);
  if (nf === s) {
    console.log(label, 'NOOP');
    return false;
  }
  const j = just(81, s, nxt, hyp);
  console.log(label, j ?? 'FAIL');
  if (j) {
    s = nf;
    path.push(s);
    return true;
  }
  return false;
}
function swapItem(item: string, label: string): boolean {
  const A = split(s);
  const i = A.findIndex((x) => kk(x) === kk(item));
  if (i < 0 || i + 1 >= A.length) return false;
  const n = [...A];
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  return go(join(n), `${label}: ${kk(A[i]!)}↔${kk(A[i + 1]!)}`);
}

// Replay ba through leapfrog
go(s.replace('\\In \\Ps i,i \\nPu,', 'i \\nPu,\\In \\Ps i,'), '1');
for (let g = 0; g < 5; g++) {
  const A = split(s);
  const i = A.findIndex((x) => kk(x) === kk('\\In \\Ps i'));
  const j = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (i > j || i < 0) break;
  if (i === j + 1) break;
  const n = [...A];
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  if (!go(join(n), `2#${g}`)) break;
}
for (let g = 0; g < 5; g++) {
  const A = split(s);
  const i = A.findIndex((x) => kk(x) === kk('i \\On'));
  const j = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  if (i < 0 || i > j) break;
  const n = [...A];
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  if (!go(join(n), `3#${g}`)) break;
}
go(s.replace('i \\nPu,IsCpo(i;r),', 'IsCpo(i;r),i \\nPu,'), '4');
{
  const A = split(s);
  const i0 = A.findIndex((x) => kk(x) === kk('IsCpo(i;r)'));
  const n = [...A];
  n.splice(i0, 4, A[i0 + 1]!, A[i0 + 2]!, A[i0 + 3]!, A[i0]!);
  go(join(n), '5 leapfrog');
}
show('after 5');
// nPu|nPcr|Is|Is(i;r)|iOn|In|Pu|Rcpo|Pc|...

// Leapfrog nPu over nPcr|Is
{
  const A = split(s);
  const i = A.findIndex((x) => kk(x) === kk('i \\nPu'));
  if (i === 0 && kk(A[1]!) === kk('r_10 \\nPc r') && kk(A[2]!) === kk('IsCpo(i;r_10)')) {
    const n = [...A];
    n.splice(0, 3, A[1]!, A[2]!, A[0]!);
    go(join(n), '6 nPu leapfrog nPcr|Is');
  }
}
show('after 6');

// Now expect nPcr|Is|nPu|Is(i;r)|... or nPcr|Is|Is(i;r)|nPu|...
// Is past nPcr with empty left!
{
  const A = split(s);
  const i = A.findIndex((x) => kk(x) === kk('r_10 \\nPc r'));
  if (i === 0 && kk(A[1]!) === kk('IsCpo(i;r_10)')) {
    const n = [...A];
    [n[0], n[1]] = [n[1]!, n[0]!];
    go(join(n), '7 Is past nPcr');
  }
}
show('after 7');

// Is|nPcr|... → nPcr past Pu/Rcpo/Pc?
// Drop Pu, get Is|Rcpo|Pc or Is|nPcr|Pu|Rcpo|Pc
swapItem('r_10 \\nPc r', '8a nPcr past next');
show('after 8a');

// Continue bubbling nPcr past Pu, Rcpo to before Pc? Or past Pc
for (let g = 0; g < 8; g++) {
  const A = split(s);
  const i = A.findIndex((x) => kk(x) === kk('r_10 \\nPc r'));
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  if (i < 0 || iPc < 0) break;
  if (i === iPc - 1) {
    console.log('nPcr just before Pc');
    break;
  }
  if (i > iPc) {
    console.log('nPcr past Pc');
    break;
  }
  if (!swapItem('r_10 \\nPc r', `8b#${g}`)) break;
}
show('after 8');

// Drop Pu if still present and blocking, then Is past Pc
{
  const A = split(s);
  const iPu = A.findIndex((x) => kk(x) === kk('r_10 \\Pu'));
  if (iPu >= 0) {
    const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
    const iRc = A.findIndex((x) => kk(x) === kk('Rcpo(i;r_10)'));
    console.log('Pu at', iPu, 'Is', iIs, 'Rcpo', iRc);
  }
}

// Goal fragment: need Is|Pc with nPcr right of Pc
{
  const A = split(s);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  console.log('around Is', A.slice(iIs, iIs + 6).map(kk));
  if (kk(A[iIs + 1]!) === kk('r_1 \\Pc r_10')) {
    const n = [...A];
    [n[iIs], n[iIs + 1]] = [n[iIs + 1]!, n[iIs]!];
    go(join(n), '9 Is past Pc');
  }
}
show('after 9');

// Greedy to tgt
const goalItems = split(tgt).map(kk);
for (let iter = 0; iter < 200; iter++) {
  if (fp(s) === fp(tgt)) break;
  // also try drop Pu if Is|Pu|Rcpo
  {
    const A = split(s);
    const i = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
    if (
      i >= 0 &&
      kk(A[i + 1]!) === kk('r_10 \\Pu') &&
      kk(A[i + 2]!) === kk('Rcpo(i;r_10)')
    ) {
      const n = [...A];
      n.splice(i + 1, 1);
      const nxt = join(n);
      if (just(81, s, nxt, hyp)) {
        s = fp(nxt);
        path.push(s);
        console.log('drop Pu');
        continue;
      }
    }
  }
  const A = split(s);
  const pos = new Map<string, number[]>();
  goalItems.forEach((g, gi) => {
    if (!pos.has(g)) pos.set(g, []);
    pos.get(g)!.push(gi);
  });
  // tgt has no r10 Pu — if we still have Pu, goal map won't include it; drop first
  const used = new Map<string, number>();
  let moved = false;
  for (let i = 0; i + 1 < A.length; i++) {
    const k0 = kk(A[i]!),
      k1 = kk(A[i + 1]!);
    if (k0 === kk('r_10 \\Pu') || k1 === kk('r_10 \\Pu')) continue; // handle Pu separately
    const u0 = used.get(k0) ?? 0;
    used.set(k0, u0 + 1);
    const p0 = pos.get(k0)?.[u0];
    const p1 = pos.get(k1)?.[used.get(k1) ?? 0];
    if (p0 == null || p1 == null || p0 <= p1) continue;
    const n = [...A];
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    const nxt = join(n);
    if (!just(81, s, nxt, hyp)) continue;
    s = fp(nxt);
    path.push(s);
    console.log('g', k0, '↔', k1);
    moved = true;
    break;
  }
  if (!moved) {
    console.log('stuck', split(s).map(kk).join(' | '));
    break;
  }
}
console.log('MATCH?', fp(s) === fp(tgt), 'len', path.length);
show('final');
console.log('tgt  ', split(tgt).map(kk).join(' | '));
