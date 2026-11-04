import { just, ensure, stepsFor, hypFor, fingerprint as fp } from './ch27-lab';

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
const hyp = hypFor(80, 0);
function hop(a: string, b: string) {
  return just(80, a, b, hyp);
}

const steps = stepsFor(80, 'then', 0);
const L = steps[7]!,
  R = steps[8]!;

// Adjacent improving bubble
let cur = L;
const path = [fp(L)];
let guard = 0;
const score = (e: string) => {
  const X = split(e).map(kk);
  const Y = split(R).map(kk);
  let s = 0;
  for (let i = 0; i < Math.max(X.length, Y.length); i++) if (X[i] !== Y[i]) s++;
  return s;
};
while (fp(cur) !== fp(R) && guard++ < 60) {
  const A = split(cur);
  let best: string | null = null;
  let bestS = score(cur);
  let bestJ = '';
  for (let i = 0; i + 1 < A.length; i++) {
    const n = A.slice();
    [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
    const next = join(n);
    const j = hop(cur, next);
    if (!j) continue;
    const sc = score(next);
    if (sc < bestS) {
      bestS = sc;
      best = next;
      bestJ = j;
    }
  }
  if (!best) {
    console.log('stuck', guard, 'score', score(cur));
    console.log('cur', split(cur).map(kk).join(' | '));
    console.log('tgt', split(R).map(kk).join(' | '));
    // list working swaps even if not improving
    for (let i = 0; i + 1 < A.length; i++) {
      const n = A.slice();
      [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
      const j = hop(cur, join(n));
      if (j) console.log(' ok swap', i, kk(A[i]!), '<->', kk(A[i + 1]!), j);
    }
    break;
  }
  console.log('swap', bestJ, 'score', bestS);
  cur = best;
  path.push(fp(cur));
}
console.log('done', fp(cur) === fp(R), 'len', path.length);

// nsiin with On
console.log('\n=== nsiin35 ===');
{
  const L2 = steps[23]!,
    R2 = steps[24]!;
  let c = L2;
  let g = 0;
  while (g++ < 25) {
    const a = split(c);
    const iIn = a.findIndex((x) => /^\\In\s+\\Ps/.test(x));
    const iOn = a.findIndex((x) => kk(x) === 'r_1\\On');
    if (iIn >= 0 && iOn === iIn + 1) break;
    if (iIn < 0 || iOn < 0) {
      console.log('missing', iIn, iOn);
      break;
    }
    if (iIn < iOn) {
      const n = a.slice();
      [n[iIn], n[iIn + 1]] = [n[iIn + 1]!, n[iIn]!];
      const j = hop(c, join(n));
      console.log('InR', j ?? 'FAIL');
      if (!j) break;
      c = join(n);
    } else {
      const n = a.slice();
      [n[iIn - 1], n[iIn]] = [n[iIn]!, n[iIn - 1]!];
      const j = hop(c, join(n));
      console.log('InL', j ?? 'FAIL');
      if (!j) break;
      c = join(n);
    }
  }
  console.log('state', split(c).map(kk).join(' | '));
  const a = split(c);
  const iIn = a.findIndex((x) => /^\\In\s+\\Ps/.test(x));
  const iOn = a.findIndex((x) => kk(x) === 'r_1\\On');
  console.log('In', iIn, 'On', iOn);
  if (iIn + 1 === iOn) {
    const n = a.slice();
    n.splice(iIn, 2, 'r_1 \\On', '\\In \\Pn r_1');
    console.log('nsiin35', hop(c, join(n)) ?? 'FAIL');
    if (hop(c, join(n))) {
      c = join(n);
      console.log('toR', hop(c, R2) ?? 'FAIL');
      console.log('match', fp(c) === fp(R2));
      if (fp(c) !== fp(R2)) {
        console.log('c', split(c).map(kk).join(' | '));
        console.log('R', split(R2).map(kk).join(' | '));
      }
    }
  }
}
