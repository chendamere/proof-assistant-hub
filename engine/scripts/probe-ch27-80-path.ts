import { just, fingerprint as fp, ensure, stepsFor } from './ch27-lab';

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
  return just(80, a, b, null);
}
function show(label: string, a: string, b: string) {
  const j = hop(a, b);
  console.log(label, j ?? 'FAIL');
  return j;
}

const steps = stepsFor(80, 'base');
let cur = steps[0]!;
const target = steps[1]!;
console.log('items', split(cur).map(kk));

function trySwap(i: number) {
  const A = split(cur);
  const n = A.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  const next = join(n);
  const j = show(`swap ${i} (${kk(A[i]!)})<->(${kk(A[i + 1]!)})`, cur, next);
  if (j) cur = next;
  return !!j;
}
function tryMoveTok(tok: string, toIdx: number) {
  const A = split(cur);
  const from = A.findIndex((x) => kk(x) === kk(tok));
  if (from < 0) {
    console.log('missing', tok);
    return false;
  }
  if (from === toIdx) return true;
  const step = from < toIdx ? 1 : -1;
  let i = from;
  while (i !== toIdx) {
    const A2 = split(cur);
    const j = i;
    const n = A2.slice();
    [n[j], n[j + step]] = [n[j + step]!, n[j]!];
    const next = join(n);
    const r = show(`move ${kk(tok)} ${j}->${j + step}`, cur, next);
    if (!r) return false;
    cur = next;
    i += step;
  }
  return true;
}

// Goal: move Pc to front, then arrange Pu, r10Pu, IsCpo
console.log('\n--- move Pc to 0 ---');
if (!tryMoveTok('r_1 \\Pc r_10', 0)) {
  console.log('Pc move failed; try alternate');
  // maybe move IsCpo right first out of the way
  cur = steps[0]!;
  console.log('\n--- move IsCpo right past Pc ---');
  tryMoveTok('IsCpo(r_1;r)', 2);
  console.log('now', split(cur).map(kk));
  console.log('\n--- move Pc to 0 ---');
  tryMoveTok('r_1 \\Pc r_10', 0);
}
console.log('now', split(cur).map(kk));
console.log('match?', fp(cur) === fp(target));
if (fp(cur) !== fp(target)) {
  console.log('tgt', split(target).map(kk));
  // try bubble remaining
  let g = 0;
  while (fp(cur) !== fp(target) && g++ < 20) {
    const A = split(cur);
    const B = split(target);
    let did = false;
    for (let i = 0; i + 1 < A.length; i++) {
      const n = A.slice();
      [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
      // only if improves position of n[i]
      const next = join(n);
      if (!hop(cur, next)) continue;
      // accept if closer in L1 of positions
      const score = (e: string) => {
        const X = split(e).map(kk);
        const Y = B.map(kk);
        let s = 0;
        for (let k = 0; k < X.length; k++) if (X[k] !== Y[k]) s++;
        return s;
      };
      if (score(next) < score(cur)) {
        show(`improve swap ${i}`, cur, next);
        cur = next;
        did = true;
        break;
      }
    }
    if (!did) break;
  }
  console.log('final match?', fp(cur) === fp(target));
  console.log('cur', split(cur).map(kk));
}
