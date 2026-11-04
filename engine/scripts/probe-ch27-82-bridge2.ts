import { just, hypFor, fingerprint as fp, ensure, checkPath } from './ch27-lab';
import fs from 'fs';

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

const thm = 82;
const hyp = hypFor(thm, 0);
const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8'));
const key = Object.keys(ind.proofs).find((k: string) => k.startsWith('Recursive_Function_Rcpo::82::'))!;
const s = ind.proofs[key][0].then.map(fp);
const L = s[115],
  R = s[125];

let cur = L;
const path = [cur];
function go(next: string, label: string) {
  const h = just(thm, cur, next, hyp);
  console.log(label, h ?? 'FAIL');
  if (!h) return false;
  cur = fp(next);
  path.push(cur);
  return true;
}

// dup Pne
{
  const A = split(cur);
  const i = A.findIndex((x) => kk(x) === kk('r_1 \\Pne r_2'));
  const n = A.slice();
  n.splice(i + 1, 0, 'r_1 \\Pne r_2');
  go(join(n), 'dup133');
}
console.log('same ms?', (() => {
  const ca = new Map(),
    cb = new Map();
  for (const x of split(cur)) ca.set(kk(x), (ca.get(kk(x)) || 0) + 1);
  for (const x of split(R)) cb.set(kk(x), (cb.get(kk(x)) || 0) + 1);
  for (const [k, n] of ca) if (cb.get(k) !== n) return `diff ${k}`;
  for (const [k, n] of cb) if (ca.get(k) !== n) return `diff2 ${k}`;
  return 'yes';
})());

// greedy with rcpo-8
let guard = 0;
while (guard++ < 500 && fp(cur) !== fp(R)) {
  const A = split(cur);
  const B = split(R);
  const pos = new Map();
  B.forEach((g, i) => {
    const k = kk(g);
    if (!pos.has(k)) pos.set(k, []);
    pos.get(k).push(i);
  });
  const used = new Map();
  let swapped = false;
  for (let i = 0; i + 2 < A.length; i++) {
    const m = A[i].match(/^IsCpo\(([^;]+);([^)]+)\)$/);
    if (m && (kk(A[i + 1]) === kk(`Cpo(${m[2]})`) || kk(A[i + 1]) === kk(`Cpo( ${m[2]})`)) && kk(A[i + 2]) === kk(`${m[2]} \\On`)) {
      const want = pos.get(kk(A[i]))?.[used.get(kk(A[i])) || 0];
      if (want != null && want > i) {
        const n = A.slice();
        n.splice(i, 3, A[i + 1], A[i + 2], A[i]);
        if (just(thm, cur, join(n), hyp)) {
          go(join(n), 'rcpo8');
          swapped = true;
          break;
        }
      }
    }
  }
  if (swapped) continue;
  for (let i = 0; i + 1 < A.length; i++) {
    const k0 = kk(A[i]),
      k1 = kk(A[i + 1]);
    const u0 = used.get(k0) || 0;
    const p0 = pos.get(k0)?.[u0];
    const p1 = pos.get(k1)?.[used.get(k1) || 0];
    used.set(k0, u0 + 1);
    if (p0 == null || p1 == null || p0 <= p1) continue;
    const n = A.slice();
    [n[i], n[i + 1]] = [n[i + 1], n[i]];
    if (!just(thm, cur, join(n), hyp)) continue;
    go(join(n), `g${i}`);
    swapped = true;
    break;
  }
  if (!swapped) {
    console.log('STUCK at', guard);
    console.log('cur', split(cur).map(kk).join(' | '));
    console.log('R  ', split(R).map(kk).join(' | '));
    // try null Rcpo
    for (const rc of split(cur).filter((x) => /^Rcpo/.test(x))) {
      const A2 = split(cur);
      const n = A2.slice();
      n[n.findIndex((x) => kk(x) === kk(rc))] = '\\sim';
      if (just(thm, cur, join(n), hyp)) {
        console.log('can null', kk(rc));
        go(join(n), 'null');
        // continue greedy toward R with ~ 
        const Rt = join(split(R).map((x) => (kk(x) === kk(rc) ? '\\sim' : x)));
        let g2 = 0;
        while (g2++ < 300 && fp(cur) !== fp(Rt)) {
          const A3 = split(cur);
          const B3 = split(Rt);
          const pos3 = new Map();
          B3.forEach((g, i) => {
            const k = kk(g);
            if (!pos3.has(k)) pos3.set(k, []);
            pos3.get(k).push(i);
          });
          const used3 = new Map();
          let sw = false;
          for (let i = 0; i + 1 < A3.length; i++) {
            const k0 = kk(A3[i]),
              k1 = kk(A3[i + 1]);
            const u0 = used3.get(k0) || 0;
            const p0 = pos3.get(k0)?.[u0];
            const p1 = pos3.get(k1)?.[used3.get(k1) || 0];
            used3.set(k0, u0 + 1);
            if (p0 == null || p1 == null || p0 <= p1) continue;
            const n3 = A3.slice();
            [n3[i], n3[i + 1]] = [n3[i + 1], n3[i]];
            if (!just(thm, cur, join(n3), hyp)) continue;
            go(join(n3), 'gn');
            sw = true;
            break;
          }
          if (!sw) {
            console.log('null-greedy stuck');
            break;
          }
        }
        if (fp(cur) === fp(Rt)) {
          const A4 = split(cur);
          A4[A4.findIndex((x) => kk(x) === kk('\\sim'))] = rc;
          go(join(A4), 'restore');
        }
        break;
      }
    }
    break;
  }
}
console.log('match', fp(cur) === fp(R), 'len', path.length);
