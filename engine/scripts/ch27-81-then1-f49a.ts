import { just, hypFor, stepsFor, fingerprint as fp, ensure } from './ch27-lab';
import * as fs from 'fs';

const hyp = hypFor(81, 1);
const all = stepsFor(81, 'then', 1).map(fp);
const tgt = all[50]!;
let s = all[49]!;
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
  if (nf === s) return false;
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
function leapfrog(fromIdx: number, toIdx: number, label: string): boolean {
  const A = split(s);
  const n = [...A];
  if (fromIdx < toIdx) {
    const item = n[fromIdx]!;
    n.splice(fromIdx, 1);
    n.splice(toIdx - 1, 0, item);
  } else {
    const item = n[fromIdx]!;
    n.splice(fromIdx, 1);
    n.splice(toIdx, 0, item);
  }
  return go(join(n), label);
}

show('start');
// L: nPu|Is(r1)|Pc|nPcr|Is(i;r)|Cpo|rOn|iOn|InPn|Is(i;r10)|Rcpo(i)|Rcpo(r1)|Os|Tm
// R: nPu|nPcr|Cpo|rOn|iOn|InPn|Is(i;r)|Is(i;r10)|Is(r1)|Pc|Rcpo(i)|Rcpo(r1)|Os|Tm

// Move Is(r1) past Pc? or leapfrog Is(r1)|Pc past nPcr|Is|Cpo|rOn|iOn|In to before Is(i;r10)
{
  const A = split(s);
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
  const iT = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
  // move Is(r1) to just before Is(i;r10)
  leapfrog(iIs, iT, '1 Is(r1) → before Is(i;r10)');
}
show('after1');
{
  const A = split(s);
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
  // Pc should end after Is(r1); move Pc next to Is(r1)
  if (iPc >= 0 && iIs >= 0 && iPc !== iIs + 1) {
    leapfrog(iPc, iIs + 1, '2 Pc next to Is(r1)');
  }
}
show('after2');

// Greedy toward tgt
const goalItems = split(tgt).map(kk);
for (let iter = 0; iter < 500; iter++) {
  if (fp(s) === fp(tgt)) break;
  const A = split(s);
  const pos = new Map<string, number[]>();
  goalItems.forEach((g, gi) => {
    if (!pos.has(g)) pos.set(g, []);
    pos.get(g)!.push(gi);
  });
  const used = new Map<string, number>();
  let moved = false;
  for (let i = 0; i + 1 < A.length; i++) {
    const k0 = kk(A[i]!),
      k1 = kk(A[i + 1]!);
    const u0 = used.get(k0) ?? 0;
    used.set(k0, u0 + 1);
    const p0 = pos.get(k0)?.[u0];
    const p1 = pos.get(k1)?.[used.get(k1) ?? 0];
    if (p0 == null || p1 == null || p0 <= p1) continue;
    const n = [...A];
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    if (!just(81, s, join(n), hyp)) continue;
    s = fp(join(n));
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
console.log('MATCH?', fp(s) === fp(tgt), path.length);
show('final');
console.log('tgt  ', split(tgt).map(kk).join(' | '));
if (fp(s) === fp(tgt)) {
  fs.writeFileSync('engine/scripts/ch27-81-then1-f49-path.json', JSON.stringify(path));
  console.log('SAVED');
}
