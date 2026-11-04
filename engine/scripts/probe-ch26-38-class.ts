/** Classify Function_Cpo thm 38 failing edges without calling the checker. */
import fs from 'fs';

const data = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8')) as {
  proofs: Record<string, { base: string[]; then: string[] }[]>;
};
const key = Object.keys(data.proofs).find((k) => k.startsWith('Function_Cpo::38::'))!;
const p = data.proofs[key]![0]!;
const baseFails = [4, 5, 6, 10, 11, 12, 13, 18, 22, 23, 24, 26, 27, 28, 29, 33, 36, 37, 38, 42, 46];
const thenFails = [4, 5, 7, 8, 9, 10, 11, 13, 15, 17, 20, 22, 24, 26, 28, 32, 33, 37, 39, 42, 44, 45, 46];

function splitTop(expr: string): string[] {
  const items: string[] = [];
  let depth = 0;
  let start = 0;
  const s = expr.trim();
  for (let i = 0; i < s.length; i++) {
    const c = s[i]!;
    if (c === '{') depth++;
    else if (c === '}') depth--;
    else if (c === ',' && depth === 0) {
      const t = s.slice(start, i).trim();
      if (t) items.push(t.replace(/\s+/g, ' '));
      start = i + 1;
    }
  }
  const tail = s.slice(start).trim();
  if (tail) items.push(tail.replace(/\s+/g, ' '));
  return items;
}
const k = (s: string) => s.replace(/\s+/g, '');
const opRe = /\\O[a-z]/;
function isFact(x: string) {
  return !opRe.test(x) && !/^\\B/.test(x) && (/\\n?P[a-z]+/.test(x) || /^(Rc|R)\(/.test(x) || /^\\(In|Ip|It) /.test(x));
}
function ids(s: string) {
  const out = new Set<string>();
  for (const x of s.replace(/\\[A-Za-z]+/g, ' ').match(/[A-Za-z][A-Za-z0-9_]*/g) ?? []) if (x !== 'if') out.add(x);
  return out;
}
function commute(x: string, y: string) {
  if (isFact(x) && isFact(y)) return true;
  const a = ids(x);
  for (const v of ids(y)) if (a.has(v)) return false;
  return true;
}
function bag(items: string[]) {
  const m = new Map<string, number>();
  for (const x of items) m.set(k(x), (m.get(k(x)) ?? 0) + 1);
  return m;
}

function classify(part: string, steps: string[], fails: number[]) {
  for (const i of fails) {
    const A = splitTop(steps[i]!);
    const B = splitTop(steps[i + 1]!);
    const ba = bag(A);
    const bb = bag(B);
    const extra: string[] = [];
    const miss: string[] = [];
    const keys = new Set([...ba.keys(), ...bb.keys()]);
    for (const key of keys) {
      const d = (ba.get(key) ?? 0) - (bb.get(key) ?? 0);
      if (d > 0) extra.push(`${key} x${d}`);
      if (d < 0) miss.push(`${key} x${-d}`);
    }
    let blocked = 0;
    if (!extra.length && !miss.length && A.length === B.length) {
      const used = new Array(B.length).fill(false);
      const pos: number[] = [];
      for (const x of A) {
        const j = B.findIndex((y, t) => !used[t] && k(y) === k(x));
        used[j] = true;
        pos.push(j);
      }
      const seen = new Set<string>();
      for (let a = 0; a < A.length; a++)
        for (let b = a + 1; b < A.length; b++)
          if (pos[a]! > pos[b]! && !commute(A[a]!, A[b]!)) {
            const sig = `${A[a]} || ${A[b]}`;
            if (!seen.has(sig)) {
              seen.add(sig);
              blocked++;
            }
          }
      console.log(`${part} ${i} REORDER n=${A.length} blockedPairs=${blocked}`);
      if (blocked && blocked <= 8) {
        const seen2 = new Set<string>();
        for (let a = 0; a < A.length; a++)
          for (let b = a + 1; b < A.length; b++)
            if (pos[a]! > pos[b]! && !commute(A[a]!, A[b]!)) {
              const sig = `  ${A[a]}  <>  ${A[b]}`;
              if (seen2.has(sig)) continue;
              seen2.add(sig);
              console.log(sig);
            }
      }
    } else {
      console.log(`${part} ${i} EDIT +[${miss.join('; ')}] -[${extra.join('; ')}] len ${A.length}->${B.length}`);
    }
  }
}
classify('base', p.base, baseFails);
classify('then', p.then, thenFails);
