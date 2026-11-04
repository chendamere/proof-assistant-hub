/**
 * Take current TeX then path for proof1; for each FAIL, BFS adjacent mid-path.
 */
import fs from 'fs';
import { just, hypFor, fingerprint, ensure, stepsFor } from './ch27-lab.ts';

const THM = 55;
const hyp = hypFor(THM, 1);
const steps = stepsFor(THM, 'then', 1).map(fingerprint);

function atoms(s: string): string[] {
  const t = fingerprint(s).replace(/^,/, '').replace(/,$/, '');
  const out: string[] = [];
  let depth = 0;
  let cur = '';
  for (const ch of t) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (ch === ',' && depth === 0) {
      out.push(cur.trim());
      cur = '';
    } else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
function join(a: string[]) {
  return fingerprint(ensure(a.join(', ')));
}
function adjSwaps(s: string): string[] {
  const a = atoms(s);
  const outs: string[] = [];
  for (let i = 0; i < a.length - 1; i++) {
    const b = a.slice();
    [b[i], b[i + 1]] = [b[i + 1]!, b[i]!];
    outs.push(join(b));
  }
  return outs;
}
function enrich(cur: string): string[] {
  const out = adjSwaps(cur);
  const a = atoms(cur);
  // unfold
  const rcpoIdx = a.findIndex((x) => /^Rcpo\(i;r_1\)$/.test(x));
  if (rcpoIdx >= 0 && !a.some((x) => /^Cpo\(r_1\)$/.test(x))) {
    const b = a.slice();
    b.splice(rcpoIdx, 0, 'Cpo(r_1)', 'r_1 \\On', 'i \\On');
    out.push(join(b));
  }
  // fold contiguous Cpo(r1), r1 On, i On
  for (let i = 0; i < a.length - 2; i++) {
    if (/^Cpo\(r_1\)$/.test(a[i]!) && /r_1 \\On/.test(a[i + 1]!) && /i \\On/.test(a[i + 2]!)) {
      const b = a.slice();
      b.splice(i, 3);
      out.push(join(b));
    }
  }
  // fold i nPu, Cpo(r1), r1 On, i On, Rcpo → i nPu, Rcpo (and permutations of the trio before Rcpo)
  // nsiin / reverse
  for (let i = 0; i < a.length - 1; i++) {
    if (/\\In \\Ps i/.test(a[i]!) && /i \\On/.test(a[i + 1]!)) {
      const b = a.slice();
      b[i] = 'i \\On';
      b[i + 1] = '\\In \\Pn i';
      out.push(join(b));
    }
    if (/i \\On/.test(a[i]!) && /\\In \\Pn i/.test(a[i + 1]!)) {
      const b = a.slice();
      b[i] = '\\In \\Ps i';
      b[i + 1] = 'i \\On';
      out.push(join(b));
    }
  }
  return [...new Set(out)];
}

function bfs(start: string, goal: string, maxN = 40): string[] | null {
  const s0 = fingerprint(start);
  const g = fingerprint(goal);
  if (s0 === g) return [s0];
  if (just(THM, s0, g, hyp)) return [s0, g];
  const q: string[][] = [[s0]];
  const seen = new Set([s0]);
  while (q.length) {
    const p = q.shift()!;
    const cur = p[p.length - 1]!;
    if (cur === g) return p;
    if (p.length > maxN) continue;
    for (const nxt of enrich(cur)) {
      if (!just(THM, cur, nxt, hyp)) continue;
      const f = fingerprint(nxt);
      if (seen.has(f)) continue;
      seen.add(f);
      if (seen.size > 200000) return null;
      q.push([...p, f]);
    }
  }
  return null;
}

const filled: string[] = [steps[0]!];
for (let i = 0; i < steps.length - 1; i++) {
  const a = steps[i]!;
  const b = steps[i + 1]!;
  const j = just(THM, a, b, hyp);
  if (j) {
    console.log(`OK ${i}->${i + 1}: ${j}`);
    filled.push(b);
    continue;
  }
  console.log(`\nFAIL ${i}->${i + 1}, searching mid...`);
  console.log(' L', a);
  console.log(' R', b);
  const mid = bfs(a, b, 45);
  if (!mid) {
    console.log('NO MID FOUND');
    // show neighbors of L
    for (const n of enrich(a)) {
      const jj = just(THM, a, n, hyp);
      if (jj) console.log('  nbr', jj, n);
    }
    process.exit(1);
  }
  console.log(`  mid len=${mid.length - 1}`);
  for (let k = 1; k < mid.length; k++) {
    const jj = just(THM, mid[k - 1]!, mid[k]!, hyp);
    console.log(`  ${jj}: ${mid[k]}`);
    filled.push(mid[k]!);
  }
}

console.log('\nFILLED n=', filled.length);
let fails = 0;
for (let i = 0; i < filled.length - 1; i++) {
  if (!just(THM, filled[i]!, filled[i + 1]!, hyp)) {
    fails++;
    console.log('VERIFY FAIL', i);
  }
}
console.log(fails === 0 ? 'PATH OK' : 'fails=' + fails);
fs.writeFileSync('engine/scripts/_path55p1.json', JSON.stringify(filled, null, 2));
