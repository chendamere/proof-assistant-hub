import { just, stepsFor, hypFor, fingerprint as fp, ensure } from './ch27-lab';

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
const hyp = hypFor(thm, 1);
let cur =
  ',i \\nPu,IsCpo(r_1;r),r_10 \\nPc r,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';

function go(next: string, label: string) {
  const h = just(thm, cur, next, hyp);
  console.log(label, h ?? 'FAIL');
  if (!h) return false;
  cur = fp(next);
  return true;
}
function show(t: string) {
  console.log('>>', t, split(cur).map(kk).join(' | '));
}
function swapAt(i: number, label: string) {
  const A = split(cur);
  const n = A.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  return go(join(n), label);
}
function listOk() {
  const A = split(cur);
  for (let i = 0; i + 1 < A.length; i++) {
    const n = A.slice();
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    const h = just(thm, cur, join(n), hyp);
    if (h) console.log(`  ${i}: ${kk(A[i]!)} ↔ ${kk(A[i + 1]!)}  ${h}`);
  }
}

show('start');
listOk();

// Park nPu right past IsCpo(r1) first?
console.log('\npark nPu');
swapAt(0, 'nPu past IsCpo(r1)');
show('after');
listOk();

// Unfold IsCpo(r1) to move past blockers
cur =
  ',i \\nPu,IsCpo(r_1;r),r_10 \\nPc r,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,r_1 \\Pc r_10,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('IsCpo(r_1;r)'));
  const n = A.slice();
  n.splice(i, 1, 'r_1 \\nPc r', 'r \\Pu');
  go(join(n), 'unfold r1');
}
show('unfold');
listOk();

// Move rPu and nPc right toward Pc
for (let g = 0; g < 20; g++) {
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  const iPc = A.findIndex((x) => kk(x) === kk('r_1 \\Pc r_10'));
  if (iPu < 0 || iPc < 0) break;
  if (iPu === iPc - 1 || iPu > iPc) break;
  if (swapAt(iPu, `rPuR ${kk(A[iPu + 1]!)}`)) continue;
  // move nPc (the r1 one) - prefer one adjacent or left of rPu
  const idxs = A.map((x, i) => (kk(x) === kk('r_1 \\nPc r') ? i : -1)).filter((i) => i >= 0);
  const iNpc = idxs.filter((i) => i <= iPu).pop();
  if (iNpc != null && iNpc < iPu && swapAt(iNpc, `nPcR ${kk(A[iNpc + 1]!)}`)) continue;
  show('stuck move to Pc');
  break;
}
show('near Pc');
// fold when nPc|rPu adjacent near Pc
{
  const A = split(cur);
  const iPu = A.findIndex((x) => kk(x) === kk('r \\Pu'));
  const np = A.findIndex((x, i) => kk(x) === kk('r_1 \\nPc r') && Math.abs(i - iPu) === 1);
  console.log('fold?', np, iPu);
  if (np === iPu + 1) swapAt(iPu, 'ord');
  const A2 = split(cur);
  const pu = A2.findIndex((x) => kk(x) === kk('r \\Pu'));
  const np2 = A2.findIndex((x, i) => kk(x) === kk('r_1 \\nPc r') && i === pu - 1);
  if (np2 >= 0) {
    const n = A2.slice();
    n.splice(np2, 2, 'IsCpo(r_1;r)');
    go(join(n), 'fold r1');
  }
}
show('folded');
listOk();

const R =
  ',i \\nPu,r_10 \\nPc r,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),IsCpo(r_1;r),r_1 \\Pc r_10,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),';
console.log('R', split(R).map(kk).join(' | '));

// greedy
for (let guard = 0; guard < 80 && fp(cur) !== fp(R); guard++) {
  const A = split(cur);
  const B = split(R);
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
    if (!just(thm, cur, join(n), hyp)) continue;
    go(join(n), 'g');
    swapped = true;
    break;
  }
  if (!swapped) {
    console.log('STUCK', split(cur).map(kk).join(' | '));
    break;
  }
}
console.log('MATCH', fp(cur) === fp(R));
