import { just, hypFor, fingerprint as fp, ensure, stepsFor } from './ch27-lab.ts';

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
  ',\\In \\Ps r_1,IsCpo(r_1;r),r_1 \\Pc r_10,r_1 \\nPu,Cpo(r),r_10 \\Pu,r \\On,r_1 \\On,Cpo(r_10),r_10 \\On,Rcpo(r_1;r),r_1 \\nPc r,';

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

show('start');
// Drop trailing nPc? or move? First try add after IsCpo then undup trailing
{
  const A = split(cur);
  const iIs = A.findIndex((x) => /^IsCpo/.test(x));
  const n = A.slice();
  n.splice(iIs + 1, 0, 'r_1 \\nPc r');
  go(join(n), 'add nPc after IsCpo');
}
show('added');
// nPc past Pc
{
  const A = split(cur);
  const iNpc = A.findIndex((x) => kk(x) === kk('r_1 \\nPc r'));
  // first nPc after IsCpo
  if (kk(A[iNpc + 1]!) === kk('r_1 \\Pc r_10')) {
    const n = A.slice();
    [n[iNpc], n[iNpc + 1]] = [n[iNpc + 1]!, n[iNpc]!];
    go(join(n), 'nPc past Pc');
  }
}
show('nPc placed');
// Undup trailing nPc - need two nPcs and remove one. Target has exactly one.
{
  const A = split(cur);
  const idxs = A.map((x, i) => (kk(x) === kk('r_1 \\nPc r') ? i : -1)).filter((i) => i >= 0);
  console.log('nPcs', idxs);
  if (idxs.length === 2) {
    // try undup if adjacent
    if (idxs[1] === idxs[0]! + 1) {
      const n = A.slice();
      n.splice(idxs[1]!, 1);
      go(join(n), 'undup adj');
    } else {
      // drop the trailing one via rcpo-1 reverse? need IsCpo before it
      // move trailing left until adjacent then undup, or drop with IsCpo before
      console.log(
        'drop trailing with IsCpo before?',
        just(
          81,
          cur,
          join(A.filter((_, i) => i !== idxs[1]!)),
          hyp
        ) ?? 'null'
      );
      // bring trailing next to first nPc then undup
      for (let g = 0; g < 20; g++) {
        const B = split(cur);
        const ix = B.map((x, i) => (kk(x) === kk('r_1 \\nPc r') ? i : -1)).filter((i) => i >= 0);
        if (ix.length < 2) break;
        if (ix[1] === ix[0]! + 1) {
          const n = B.slice();
          n.splice(ix[1]!, 1);
          go(join(n), 'undup');
          break;
        }
        // move later nPc left
        const j = ix[1]!;
        const n = B.slice();
        [n[j - 1], n[j]] = [n[j]!, n[j - 1]!];
        if (!go(join(n), `nPc2L ${kk(B[j - 1]!)}`)) break;
      }
    }
  }
}
show('after undup');

const steps = stepsFor(81, 'then', 0).map(fp);
const fi = steps.findIndex((_, i) => i + 1 < steps.length && !just(81, steps[i]!, steps[i + 1]!, hyp));
const target = steps[fi + 1]!;
console.log('target', split(target).map(kk).join(' | '));
console.log('match', fp(cur) === fp(target));

// greedy finish
for (let guard = 0; guard < 50 && fp(cur) !== fp(target); guard++) {
  const A = split(cur);
  const B = split(target);
  const pos = new Map<string, number[]>();
  B.forEach((g, i) => {
    const k = kk(g);
    if (!pos.has(k)) pos.set(k, []);
    pos.get(k)!.push(i);
  });
  const used = new Map<string, number>();
  let swapped = false;
  for (let i = 0; i + 1 < A.length; i++) {
    const k0 = kk(A[i]!),
      k1 = kk(A[i + 1]!);
    const u0 = used.get(k0) ?? 0;
    const p0 = pos.get(k0)?.[u0];
    const p1 = pos.get(k1)?.[used.get(k1) ?? 0];
    used.set(k0, u0 + 1);
    if (p0 == null || p1 == null || p0 <= p1) continue;
    const n = A.slice();
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    if (!just(81, cur, join(n), hyp)) continue;
    go(join(n), 'g');
    swapped = true;
    break;
  }
  if (!swapped) {
    console.log('stuck', split(cur).map(kk).join(' | '));
    break;
  }
}
console.log('FINAL match', fp(cur) === fp(target));
show('end');
