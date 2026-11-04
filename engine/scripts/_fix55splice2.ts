/**
 * Phase search: adj-only first (fast), then +blocks+nsiin, then +library drops.
 * Splice mids into paths for proofs 1-3; write TeX fragments.
 */
import { just, hypFor, fingerprint, ensure, Hyp, stepsFor } from './ch27-lab.ts';
import fs from 'fs';

const THM = 55;
function split(expr: string): string[] {
  const s = ensure(expr);
  const inner = s.replace(/^,/, '').replace(/,$/, '');
  const out: string[] = [];
  let d = 0;
  let cur = '';
  for (const c of inner) {
    if (c === '{' || c === '(') d++;
    if (c === '}' || c === ')') d--;
    if (c === ',' && d === 0) {
      if (cur.trim()) out.push(cur.trim());
      cur = '';
    } else cur += c;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
function join(items: string[]): string {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');
const fp = fingerprint;

function isCpoOnPair(st: string[], i: number) {
  if (i + 1 >= st.length) return false;
  const m = st[i]!.match(/^Cpo\((.+)\)$/);
  return !!m && kk(st[i + 1]!) === kk(`${m[1]} \\On`);
}

type Mode = 'adj' | 'block' | 'lib';

function neighbors(st: string[], hyp: Hyp, mode: Mode): string[][] {
  const out: string[][] = [];
  const tryPush = (s: string[]) => {
    if (just(THM, join(st), join(s), hyp)) out.push(s);
  };
  for (let i = 0; i + 1 < st.length; i++) {
    const s = st.slice();
    [s[i], s[i + 1]] = [s[i + 1]!, s[i]!];
    tryPush(s);
  }
  if (mode === 'adj') return out;
  for (let i = 0; i + 1 < st.length; i++) {
    if (!isCpoOnPair(st, i)) continue;
    if (i > 0) {
      const s = st.slice();
      const b = s.splice(i, 2);
      s.splice(i - 1, 0, ...b);
      tryPush(s);
    }
    if (i + 2 < st.length) {
      const s = st.slice();
      const b = s.splice(i, 2);
      s.splice(i + 1, 0, ...b);
      tryPush(s);
    }
  }
  for (let i = 0; i + 1 < st.length; i++) {
    const m = st[i]!.match(/^\\In \\Ps (.+)$/);
    if (m && kk(st[i + 1]!) === kk(`${m[1]} \\On`)) {
      const s = st.slice();
      s[i] = `${m[1]} \\On`;
      s[i + 1] = `\\In \\Pn ${m[1]}`;
      tryPush(s);
    }
  }
  for (let i = 0; i + 1 < st.length; i++) {
    const m = st[i + 1]!.match(/^\\In \\Pn (.+)$/);
    if (m && kk(st[i]!) === kk(`${m[1]} \\On`)) {
      const s = st.slice();
      s[i] = `\\In \\Ps ${m[1]}`;
      s[i + 1] = `${m[1]} \\On`;
      tryPush(s);
    }
  }
  if (mode === 'block') return out;
  // lib: drop Rcpo, unfold/fold, IsCpo~nPc
  for (let i = 0; i < st.length; i++) {
    if (kk(st[i]!).startsWith('Rcpo(')) tryPush([...st.slice(0, i), ...st.slice(i + 1)]);
  }
  for (let i = 0; i + 1 < st.length; i++) {
    if (!/ \\nPu$/.test(st[i]!)) continue;
    const node = st[i]!.replace(/ \\nPu$/, '');
    if (kk(st[i + 1]!).startsWith('Rcpo(')) {
      const rm = st[i + 1]!.match(/^Rcpo\([^;]+;(.+)\)$/);
      if (rm) {
        const s = st.slice();
        s.splice(i + 1, 0, `Cpo(${rm[1]})`, `${rm[1]} \\On`, `${node} \\On`);
        tryPush(s);
      }
    }
  }
  for (let i = 0; i + 4 < st.length; i++) {
    if (!/ \\nPu$/.test(st[i]!)) continue;
    const node = st[i]!.replace(/ \\nPu$/, '');
    const cm = st[i + 1]!.match(/^Cpo\((.+)\)$/);
    if (!cm) continue;
    if (kk(st[i + 2]!) !== kk(`${cm[1]} \\On`)) continue;
    if (kk(st[i + 3]!) !== kk(`${node} \\On`)) continue;
    if (!kk(st[i + 4]!).startsWith('Rcpo(')) continue;
    tryPush([...st.slice(0, i + 1), ...st.slice(i + 4)]);
  }
  for (let i = 0; i < st.length; i++) {
    const m = st[i]!.match(/^IsCpo\(([^;]+);(.+)\)$/);
    if (!m) continue;
    const atom = `${m[1]} \\nPc ${m[2]}`;
    for (const pos of [i + 1]) {
      const s = st.slice();
      s.splice(pos, 0, atom);
      tryPush(s);
    }
    // drop Rcpo when paired with i Pu nearby - already have drop
  }
  return out;
}

function searchMids(L: string, R: string, hyp: Hyp): string[] | null {
  if (fp(L) === fp(R)) return [];
  if (just(THM, L, R, hyp)) return [];
  for (const mode of ['adj', 'block', 'lib'] as Mode[]) {
    type N = { st: string[]; parent: N | null };
    const start = split(L);
    const goalK = kk(join(split(R)));
    const open: N[] = [{ st: start, parent: null }];
    const seen = new Set([kk(join(start))]);
    let exp = 0;
    const maxExp = mode === 'adj' ? 8000 : mode === 'block' ? 5000 : 4000;
    const t0 = Date.now();
    const ms = mode === 'adj' ? 15000 : 20000;
    while (open.length && exp < maxExp && Date.now() - t0 < ms) {
      const n = open.shift()!;
      exp++;
      if (kk(join(n.st)) === goalK) {
        const path: string[] = [];
        for (let p: N | null = n; p; p = p.parent) path.unshift(join(p.st));
        return path.slice(1, -1);
      }
      for (const s of neighbors(n.st, hyp, mode)) {
        const k = kk(join(s));
        if (seen.has(k)) continue;
        seen.add(k);
        open.push({ st: s, parent: n });
      }
    }
  }
  return null;
}

function fixProof(proof: number, part: 'base' | 'then') {
  const steps = stepsFor(THM, part, proof);
  const hyp = part === 'then' ? hypFor(THM, proof) : null;
  const out: string[] = [steps[0]!];
  let remaining = 0;
  for (let i = 0; i < steps.length - 1; i++) {
    const L = out[out.length - 1]!;
    const R = steps[i + 1]!;
    if (just(THM, L, R, hyp)) {
      out.push(R);
      continue;
    }
    process.stdout.write(`p${proof} ${part} ${i}: `);
    const mids = searchMids(L, R, hyp);
    if (!mids) {
      console.log('NO');
      console.log('  L', fp(L));
      console.log('  R', fp(R));
      remaining++;
      out.push(R);
      continue;
    }
    console.log(`mids=${mids.length}`);
    for (const m of mids) out.push(m);
    out.push(R);
  }
  let fails = 0;
  for (let i = 0; i < out.length - 1; i++) if (!just(THM, out[i]!, out[i + 1]!, hyp)) fails++;
  console.log(`=> n=${out.length} fails=${fails} unresolved=${remaining}`);
  return { out, fails, remaining };
}

const results: Record<string, { out: string[]; fails: number; remaining: number }> = {};
for (const p of [1, 2, 3]) {
  for (const part of ['base', 'then'] as const) {
    console.log(`\n==== p${p} ${part} ====`);
    results[`p${p}_${part}`] = fixProof(p, part);
  }
}

let texOut = '';
for (const [k, v] of Object.entries(results)) {
  texOut += `\n% --- ${k} fails=${v.fails} remaining=${v.remaining} ---\n`;
  for (let i = 0; i < v.out.length; i++) {
    const body = fp(v.out[i]!).replace(/^,/, '').replace(/,$/, '');
    texOut += i === 0 ? `, ${body},\\\\\n` : `\\Rq, ${body}, \\\\\n`;
  }
}
fs.writeFileSync('out/ch27-55-fragments.tex', texOut);
fs.writeFileSync(
  'out/ch27-55-paths.json',
  JSON.stringify(Object.fromEntries(Object.entries(results).map(([k, v]) => [k, { fails: v.fails, remaining: v.remaining, path: v.out.map(fp) }])), null, 2)
);
console.log('\nDone. Summary:');
for (const [k, v] of Object.entries(results)) console.log(k, 'fails', v.fails, 'unresolved', v.remaining);
