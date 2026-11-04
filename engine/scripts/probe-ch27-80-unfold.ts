import { just, fingerprint as fp, ensure, stepsFor } from './ch27-lab';
import { matchesIndependentItemReorder } from '../src/inferenceRules/caseFocus';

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
  const t = s.slice(start).trim();
  if (t) items.push(t);
  return items;
}
function join(items: string[]) {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');
function hop(a: string, b: string) {
  const j = just(80, a, b, null);
  console.log(' ', kk(split(a).slice(0, 6).join('|')).slice(0, 60), '=>', kk(split(b).slice(0, 6).join('|')).slice(0, 60), ':', j ?? 'FAIL');
  return j;
}

const steps = stepsFor(80, 'base');
const L = steps[0]!;
const R = steps[1]!;

const A = split(L);
const iIs = A.findIndex((x) => kk(x) === 'IsCpo(r_1;r)');
const u1 = A.slice();
u1.splice(iIs, 1, 'r_1 \\nPc r', 'r \\Pu');
const U = join(u1);
console.log('1 unfold', hop(L, U));

// Target unfolded
const B = split(R);
const iIsR = B.findIndex((x) => kk(x) === 'IsCpo(r_1;r)');
const u2 = B.slice();
u2.splice(iIsR, 1, 'r_1 \\nPc r', 'r \\Pu');
const UR = join(u2);
console.log('target unfolded', split(UR).map(kk));
console.log('cur unfolded', split(U).map(kk));
console.log('ind U->UR', matchesIndependentItemReorder(ensure(U), ensure(UR)));
console.log('just U->UR', hop(U, UR));

// Try adjacent bubble with derived/ind via just
let cur = U;
let guard = 0;
const path = [fp(L), fp(U)];
while (fp(cur) !== fp(UR) && guard++ < 60) {
  const X = split(cur);
  const Y = split(UR);
  const pos = new Map<string, number[]>();
  Y.forEach((g, i) => {
    const k = kk(g);
    if (!pos.has(k)) pos.set(k, []);
    pos.get(k)!.push(i);
  });
  const used = new Map<string, number>();
  let swapped = false;
  for (let i = 0; i + 1 < X.length; i++) {
    const k0 = kk(X[i]!),
      k1 = kk(X[i + 1]!);
    const u0 = used.get(k0) || 0;
    const p0 = pos.get(k0)?.[u0];
    const p1 = pos.get(k1)?.[used.get(k1) || 0];
    used.set(k0, u0 + 1);
    if (p0 != null && p1 != null && p0 > p1) {
      const n = X.slice();
      [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
      const next = join(n);
      if (!just(80, cur, next, null)) continue;
      console.log(' swap', i, just(80, cur, next, null));
      cur = next;
      path.push(fp(cur));
      swapped = true;
      break;
    }
  }
  if (!swapped) {
    console.log('bubble stuck');
    console.log('cur', split(cur).map(kk));
    console.log('tgt', split(UR).map(kk));
    break;
  }
}
console.log('bubble done', fp(cur) === fp(UR), 'len', path.length);

if (fp(cur) === fp(UR)) {
  console.log('3 fold', hop(cur, R));
  console.log('FULL PATH OK', path.length + 1);
}
