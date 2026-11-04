import { just, ensure, fingerprint as fp, stepsFor, hypFor } from './ch27-lab';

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

const then = stepsFor(80, 'then');
const hyp = hypFor(80, 0);
const L = then[1]!,
  R = then[2]!;
console.log('L', split(L).map(kk).join('|'));
console.log('R', split(R).map(kk).join('|'));
console.log('direct', just(80, L, R, hyp));

// Gradual like thm27: nPu past IsCpo, In past etc.
// L: r1 nPu | In Ps r1 | IsCpo | r1 nPc r | r1 Pc r10 | r10 Pu | Cpo(r) | r On | Rcpo | ...
// R: In Ps r1 | IsCpo | r1 Pc r10 | r10 Pu | r1 nPc r | r1 nPu | Cpo(r) | r On | Rcpo | ...

let cur = L;
function trySwap(i: number) {
  const A = split(cur);
  const n = A.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  const j = just(80, cur, join(n), hyp);
  console.log(`swap ${i} (${kk(A[i]!)})<->(${kk(A[i + 1]!)})`, j ?? 'FAIL');
  return j ? join(n) : null;
}

// Expected gradual from 27 pattern:
// 1. IsCpo past nPu? L starts nPu, In, IsCpo — first move nPu right past In via next-order-21
console.log('\n--- gradual ---');
let n = trySwap(0); // nPu <-> In
if (n) cur = n;
n = trySwap(1); // nPu <-> IsCpo?
if (n) cur = n;
console.log('cur', split(cur).map(kk).join('|'));

// Continue bubbling nPu right toward its target position (index 5 in R)
while (fp(cur) !== fp(R)) {
  const A = split(cur);
  const B = split(R);
  const iNpu = A.findIndex((x) => kk(x) === 'r_1\\nPu');
  const targetPos = B.findIndex((x) => kk(x) === 'r_1\\nPu');
  if (iNpu < 0 || targetPos < 0) break;
  if (iNpu === targetPos) {
    // bubble other items
    let moved = false;
    for (let i = 0; i + 1 < A.length; i++) {
      const n2 = A.slice();
      [n2[i], n2[i + 1]] = [n2[i + 1]!, n2[i]!];
      const score = (e: string) => {
        const X = split(e).map(kk);
        const Y = B.map(kk);
        let s = 0;
        for (let k = 0; k < X.length; k++) if (X[k] !== Y[k]) s++;
        return s;
      };
      if (!just(80, cur, join(n2), hyp)) continue;
      if (score(join(n2)) < score(cur)) {
        console.log('improve', i, just(80, cur, join(n2), hyp));
        cur = join(n2);
        moved = true;
        break;
      }
    }
    if (!moved) {
      console.log('stuck');
      console.log('cur', split(cur).map(kk).join('|'));
      console.log('tgt', B.map(kk).join('|'));
      break;
    }
    continue;
  }
  const step = iNpu < targetPos ? 1 : -1;
  const n2 = A.slice();
  const j = iNpu;
  [n2[j], n2[j + step]] = [n2[j + step]!, n2[j]!];
  const r = just(80, cur, join(n2), hyp);
  console.log(`nPu ${j}->${j + step}`, r ?? 'FAIL', `(${kk(A[j + step]!)})`);
  if (!r) {
    // try IsCpo past the blocker first, or unfold
    console.log('blocked by', kk(A[j + step]!));
    break;
  }
  cur = join(n2);
}
console.log('done', fp(cur) === fp(R));
