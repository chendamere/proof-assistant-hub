/** Apply adjacent improving bubble to all remaining fails in 80 base+then. */
import fs from 'fs';
import { just, fingerprint as fp, ensure, stepsFor, hypFor, dumpFails, Hyp } from './ch27-lab';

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

function bubble(thm: number, hyp: Hyp, L: string, R: string): string[] | null {
  let cur = L;
  const path: string[] = [];
  const score = (e: string) => {
    const X = split(e).map(kk);
    const Y = split(R).map(kk);
    let s = 0;
    for (let i = 0; i < Math.max(X.length, Y.length); i++) if (X[i] !== Y[i]) s++;
    return s;
  };
  let guard = 0;
  while (fp(cur) !== fp(R) && guard++ < 100) {
    const A = split(cur);
    let best: string | null = null;
    let bestS = score(cur);
    for (let i = 0; i + 1 < A.length; i++) {
      const n = A.slice();
      [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
      const next = join(n);
      if (!just(thm, cur, next, hyp)) continue;
      const sc = score(next);
      if (sc < bestS) {
        bestS = sc;
        best = next;
      }
    }
    if (!best) return null;
    cur = fp(best);
    path.push(cur);
  }
  if (fp(cur) !== fp(R)) return null;
  return path.filter((p) => fp(p) !== fp(R));
}

function clearPart(thm: number, part: 'base' | 'then', idx: number) {
  const hyp = part === 'then' ? hypFor(thm, idx) : null;
  let steps = stepsFor(thm, part, idx).map(fp);
  for (let pass = 0; pass < 30; pass++) {
    const fails: number[] = [];
    for (let i = 0; i + 1 < steps.length; i++) {
      if (!just(thm, steps[i]!, steps[i + 1]!, hyp)) fails.push(i);
    }
    console.log(`${part}${idx} pass ${pass} fails=${fails.length}`, fails.join(','));
    if (!fails.length) break;
    let ok = false;
    for (const i of [...fails].sort((a, b) => b - a)) {
      const mids = bubble(thm, hyp, steps[i]!, steps[i + 1]!);
      if (!mids) {
        console.log('  no bubble', i);
        continue;
      }
      console.log('  bubble', i, '+', mids.length);
      steps.splice(i + 1, 0, ...mids);
      ok = true;
      break;
    }
    if (!ok) break;
  }
  const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8'));
  const key = Object.keys(ind.proofs).find((k: string) =>
    k.startsWith(`Recursive_Function_Rcpo::${thm}::`)
  )!;
  ind.proofs[key][idx][part] = steps;
  fs.writeFileSync('public/induction-display.json', JSON.stringify(ind, null, 2));
  dumpFails(thm, part, idx);
}

clearPart(80, 'base', 0);
clearPart(80, 'then', 0);
