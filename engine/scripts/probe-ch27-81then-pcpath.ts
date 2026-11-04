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
const hyp = hypFor(thm, 0);
const steps = stepsFor(thm, 'then', 0).map(fp);
let cur = steps[33]!;
const R = steps[34]!;
const path: string[] = [];

function go(label: string, next: string) {
  const h = just(thm, cur, next, hyp);
  console.log(label, h ?? 'FAIL');
  if (!h) return false;
  cur = fp(next);
  path.push(cur);
  return true;
}

// Bubble Pc right to target position (after IsCpo, before Pu)
for (let guard = 0; guard < 20; guard++) {
  if (fp(cur) === fp(R)) break;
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
  // Prefer moving Pc right if it's left of target
  const iPc = A.findIndex((x) => /\\Pc/.test(x) && !/nPc/.test(x));
  if (iPc >= 0 && iPc + 1 < A.length) {
    const n = A.slice();
    [n[iPc], n[iPc + 1]] = [n[iPc + 1]!, n[iPc]!];
    if (just(thm, cur, join(n), hyp)) {
      go(`PcRight@${iPc}`, join(n));
      swapped = true;
    }
  }
  if (swapped) continue;
  // fallback any improving
  used.clear();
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
    go(`imp@${i}`, join(n));
    swapped = true;
    break;
  }
  if (!swapped) {
    console.log('stuck', split(cur).map(kk).join(' | '));
    break;
  }
}
console.log('atR', fp(cur) === fp(R), 'mids', path.length);
if (fp(cur) !== fp(R) && just(thm, cur, R, hyp)) {
  console.log('direct finish', just(thm, cur, R, hyp));
}
