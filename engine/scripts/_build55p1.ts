/**
 * Build thm55 proof1 then by mirroring proof0 with nPc/Cpo(r2) passengers.
 * Verifies every adjacent step.
 */
import { just, hypFor, fingerprint, ensure, stepsFor } from './ch27-lab.ts';

const THM = 55;
const hyp = hypFor(THM, 1);
const path: string[] = [];

function step(expr: string, note = '') {
  const e = ensure(expr);
  if (path.length) {
    const j = just(THM, path[path.length - 1]!, e, hyp);
    if (!j) {
      console.log('FAIL', path.length - 1, note);
      console.log(' L', fingerprint(path[path.length - 1]!));
      console.log(' R', fingerprint(e));
      throw new Error('bad@' + (path.length - 1));
    }
    console.log(`${path.length - 1}->${path.length}: ${j}${note ? '  // ' + note : ''}`);
  }
  path.push(e);
}

function trySwap(expr: string): boolean {
  const e = ensure(expr);
  return !!just(THM, path[path.length - 1]!, e, hyp);
}

// Mirror proof0 with passengers P = i nPc r2, r1 nPc r2, Cpo(r2)
// Proof0: i nPu, In Ps, IsCpo, Cpo(r), r On, Rcpo
// Proof1: i nPu, In Ps, IsCpo, P..., Rcpo

step(',i \\nPu, \\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),');
step(',i \\nPu, IsCpo(i;r_1), \\In \\Ps i, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),', 'rcpo-13');
step(',IsCpo(i;r_1), i \\nPu, \\In \\Ps i, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),', 'IsCpo past nPu');
step(',IsCpo(i;r_1), \\In \\Ps i, i \\nPu, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),', 'In past nPu');
step(',\\In \\Ps i, IsCpo(i;r_1), i \\nPu, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),', 'rcpo-13');
// Bubble nPu right past P to before Rcpo (like proof0: past Cpo,r On)
step(',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, i \\nPu, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),', 'nPu past i nPc');
step(',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, i \\nPu, Cpo(r_2), Rcpo(i;r_1),', 'nPu past r1 nPc');
step(',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), i \\nPu, Rcpo(i;r_1),', 'nPu past Cpo(r2)');

// Unfold
step(
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), i \\nPu, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),',
  'unfold'
);

// Proof0 next: park i On left of second Cpo block: ... i nPu, i On, Cpo, r On, Rcpo
// Here second block is Cpo(r1), r1 On, i On from unfold — already have i On before Rcpo.
// Proof0: In, IsCpo, Cpo, r On, i nPu, i On, Cpo, r On, Rcpo
// Adapt: In, IsCpo, P, i nPu, i On, Cpo(r1), r1 On, Rcpo — need to move i On left past Cpo(r1),r1 On? 
// Current: In, IsCpo, i nPc, r1 nPc, Cpo(r2), i nPu, Cpo(r1), r1 On, i On, Rcpo
// Want like p0: In, IsCpo, P, i nPu, i On, Cpo(r1), r1 On, Rcpo
step(
  ',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), i \\nPu, i \\On, Cpo(r_1), r_1 \\On, Rcpo(i;r_1),',
  'i On left of Cpo(r1)'
);

// Proof0: IsCpo past In (rcpo-13 reverse): IsCpo, In, Cpo, r On, i nPu, i On, Cpo, r On, Rcpo
step(
  ',IsCpo(i;r_1), \\In \\Ps i, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), i \\nPu, i \\On, Cpo(r_1), r_1 \\On, Rcpo(i;r_1),',
  'rcpo-13'
);

// Proof0: In past Cpo,r On → IsCpo, Cpo, r On, In, i nPu, i On, ...
// Here passengers between IsCpo and In currently: none after swap. In is right after IsCpo.
// Need In past P first? Or IsCpo past P then In past P?
// Proof0 has In move past Cpo,rOn which are between IsCpo and i nPu.
// Our P is between IsCpo/In and i nPu.
// Try: move In right past P to sit before i nPu
step(
  ',IsCpo(i;r_1), i \\nPc r_2, \\In \\Ps i, r_1 \\nPc r_2, Cpo(r_2), i \\nPu, i \\On, Cpo(r_1), r_1 \\On, Rcpo(i;r_1),',
  'In past i nPc'
);
step(
  ',IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, \\In \\Ps i, Cpo(r_2), i \\nPu, i \\On, Cpo(r_1), r_1 \\On, Rcpo(i;r_1),',
  'In past r1 nPc'
);
step(
  ',IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), \\In \\Ps i, i \\nPu, i \\On, Cpo(r_1), r_1 \\On, Rcpo(i;r_1),',
  'In past Cpo(r2)'
);

// Proof0: IsCpo, Cpo, r On, i nPu, In, i On, ...
step(
  ',IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), i \\nPu, \\In \\Ps i, i \\On, Cpo(r_1), r_1 \\On, Rcpo(i;r_1),',
  'In past? wait nPu past In — actually swap In with nPu'
);

// Proof0: IsCpo, i nPu, Cpo, r On, In, i On, ...
// Need IsCpo's P to move? Let's continue mirroring:
// p0: IsCpo, i nPu, Cpo, r On, In Ps, i On, Cpo, r On, Rcpo
step(
  ',IsCpo(i;r_1), i \\nPu, i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), \\In \\Ps i, i \\On, Cpo(r_1), r_1 \\On, Rcpo(i;r_1),',
  'nPu left past P'
);

// Wait - that jumped nPu past all P. Need adjacent. Revert approach - check if last worked.
// Actually step() already applied. Check previous was In right before nPu, so swapping nPu left past In:
// From: IsCpo, P..., In, i nPu, i On, Cpo(r1), r1 On, Rcpo
// To:   IsCpo, P..., i nPu, In, i On, ...  — that's adjacent In↔nPu. Good if that's what we did.
// Looking at what I wrote: I went from In, i nPu → i nPu, In with P still left of In. Good.

// Actually I wrote: IsCpo, i nPu, P..., In — that moved nPu past all P at once! BAD if it somehow matched.
// Let me check - if we're here, just accepted a big jump. Print current and probe adjacent from previous mid.

console.log('CURRENT', fingerprint(path[path.length - 1]!));
console.log('n=', path.length);

// Probe what adjacent moves work from a safe state.
// Reset and rebuild carefully with only adjacent swaps.
path.length = 0;

function atoms(s: string): string[] {
  // crude split on commas at top level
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
function join(a: string[]): string {
  return ensure(a.join(', '));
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

function bfs(start: string, goalPred: (s: string) => boolean, maxN = 80, maxQ = 50000): string[] | null {
  const s0 = fingerprint(start);
  const q: string[][] = [[s0]];
  const seen = new Set([s0]);
  while (q.length) {
    const p = q.shift()!;
    if (p.length > maxN) continue;
    const cur = p[p.length - 1]!;
    if (p.length > 1 && goalPred(cur)) return p;
    // also allow unfold/fold/nsiin style non-swap if just accepts
    const candidates = new Set(adjSwaps(cur));
    // add a few known non-adj transforms by probing common patterns via just against goals... skip for now
    for (const nxt of candidates) {
      const j = just(THM, cur, nxt, hyp);
      if (!j) continue;
      const f = fingerprint(nxt);
      if (seen.has(f)) continue;
      seen.add(f);
      if (seen.size > maxQ) return null;
      q.push([...p, f]);
    }
  }
  return null;
}

// Also allow non-adjacent just-neighbors via a richer generator: try common rule applications
// For now: phased BFS between landmarks matching proof0.

const landmarks: Array<{ name: string; pred: (s: string) => boolean; seed?: string }> = [];

const start =
  ',i \\nPu, \\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),';

// Phase landmarks mirroring proof0
const phases: Array<{ name: string; target: string }> = [
  {
    name: 'after open dance',
    target: ',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), i \\nPu, Rcpo(i;r_1),',
  },
  {
    name: 'after unfold',
    target:
      ',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), i \\nPu, Cpo(r_1), r_1 \\On, i \\On, Rcpo(i;r_1),',
  },
  {
    name: 'iOn left',
    target:
      ',\\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), i \\nPu, i \\On, Cpo(r_1), r_1 \\On, Rcpo(i;r_1),',
  },
  {
    name: 'ready nsiin (IsCpo after i On, In Ps)',
    target:
      ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),',
  },
  {
    name: 'after nsiin',
    target:
      ',i \\nPu, Cpo(r_1), r_1 \\On, i \\On, \\In \\Pn i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2), Rcpo(i;r_1),',
  },
  {
    name: 'hyp form',
    target:
      ',i \\nPu, Cpo(r_1), r_1 \\On, i \\On, \\In \\Pn i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Rcpo(i;r_1), Cpo(r_2),',
  },
  {
    name: 'after hyp reverse nsiin',
    target:
      ',i \\nPu, Cpo(r_1), r_1 \\On, \\In \\Ps i, i \\On, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Rcpo(i;r_1), Cpo(r_2),',
  },
  {
    name: 'folded',
    target: ',\\In \\Ps i, IsCpo(i;r_1), i \\nPu, Rcpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Cpo(r_2),',
  },
  {
    name: 'final',
    target: ',i \\nPu, \\In \\Ps i, IsCpo(i;r_1), i \\nPc r_2, r_1 \\nPc r_2, Rcpo(i;r_1), Cpo(r_2),',
  },
];

// Enrich BFS: also try unfold / fold / nsiin candidates
function enrich(cur: string): string[] {
  const out = adjSwaps(cur);
  const a = atoms(cur);
  // unfold: ..., i nPu, Rcpo(i;r1), → ..., i nPu, Cpo(r1), r1 On, i On, Rcpo(i;r1),
  const rcpoIdx = a.findIndex((x) => /^Rcpo\(i;r_1\)$/.test(x));
  const npuIdx = a.findIndex((x) => x === 'i \\nPu' || x === 'i nPu');
  if (rcpoIdx >= 0 && npuIdx >= 0 && !a.some((x) => /^Cpo\(r_1\)$/.test(x))) {
    const b = a.slice();
    b.splice(rcpoIdx, 0, 'Cpo(r_1)', 'r_1 \\On', 'i \\On');
    out.push(join(b));
  }
  // fold: remove Cpo(r1), r1 On, i On when contiguous before or near Rcpo
  if (a.some((x) => /^Cpo\(r_1\)$/.test(x)) && a.some((x) => /r_1 \\On|r_1 On/.test(x))) {
    const b = a.filter((x) => !/^Cpo\(r_1\)$/.test(x) && !/r_1 \\On|r_1 On/.test(x) && x !== 'i \\On' && x !== 'i On');
    // only if exactly one i On removed — careful; only remove the unfold trio
    const c = a.slice();
    const iC = c.findIndex((x) => /^Cpo\(r_1\)$/.test(x));
    if (iC >= 0 && iC + 2 < c.length && /r_1/.test(c[iC + 1]!) && /i \\On|i On/.test(c[iC + 2]!)) {
      c.splice(iC, 3);
      out.push(join(c));
    }
    // also Cpo(r1), r1 On somewhere and i On elsewhere contiguous as i nPu, Cpo, r On, i On, Rcpo
    const iN = c.findIndex((x) => x === 'i \\nPu' || x === 'i nPu');
  }
  // nsiin: In Ps i, i On → i On, In Pn i
  for (let i = 0; i < a.length - 1; i++) {
    if (/\\In \\Ps i|In \\Ps i/.test(a[i]!) && /i \\On|i On/.test(a[i + 1]!)) {
      const b = a.slice();
      b[i] = 'i \\On';
      b[i + 1] = '\\In \\Pn i';
      out.push(join(b));
    }
    if (/i \\On|i On/.test(a[i]!) && /\\In \\Ps i/.test(a[i + 1]!)) {
      // already ordered for nsiin with IsCpo after? next-order-35 needs In Ps, i On → i On, In Pn
    }
    if (/i \\On|i On/.test(a[i]!) && /\\In \\Pn i/.test(a[i + 1]!)) {
      const b = a.slice();
      b[i] = '\\In \\Ps i';
      b[i + 1] = 'i \\On';
      out.push(join(b));
    }
  }
  // dedicated nsiin when In Ps ... i On with stuff between? only adjacent
  return out;
}

function bfs2(start: string, goalFp: string, maxN = 60): string[] | null {
  const s0 = fingerprint(start);
  const g = fingerprint(goalFp);
  const q: string[][] = [[s0]];
  const seen = new Set([s0]);
  while (q.length) {
    const p = q.shift()!;
    const cur = p[p.length - 1]!;
    if (cur === g) return p;
    if (p.length > maxN) continue;
    for (const nxt of enrich(cur)) {
      const j = just(THM, cur, nxt, hyp);
      if (!j) continue;
      const f = fingerprint(nxt);
      if (seen.has(f)) continue;
      seen.add(f);
      if (seen.size > 100000) {
        console.log('BFS cap', seen.size, 'at', p.length);
        return null;
      }
      q.push([...p, f]);
    }
  }
  return null;
}

let cur = start;
const full: string[] = [fingerprint(start)];
for (const ph of phases) {
  console.log('\n=== BFS to', ph.name, '===');
  console.log('from', fingerprint(cur));
  console.log('to  ', fingerprint(ph.target));
  // direct just?
  if (just(THM, cur, ph.target, hyp)) {
    console.log('direct OK');
    full.push(fingerprint(ph.target));
    cur = ph.target;
    continue;
  }
  const found = bfs2(cur, ph.target, 50);
  if (!found) {
    console.log('NOT FOUND');
    // try probing which adjacent from cur work
    console.log('neighbors:');
    for (const n of enrich(fingerprint(cur))) {
      const j = just(THM, cur, n, hyp);
      if (j) console.log(' ', j, fingerprint(n));
    }
    process.exit(1);
  }
  console.log('found len', found.length - 1, 'steps');
  for (let i = 1; i < found.length; i++) {
    const j = just(THM, found[i - 1]!, found[i]!, hyp);
    console.log(`  ${j}: ${fingerprint(found[i]!)}`);
    full.push(found[i]!);
  }
  cur = ph.target;
}

console.log('\nFULL PATH n=', full.length);
// verify end-to-end
let fails = 0;
for (let i = 0; i < full.length - 1; i++) {
  if (!just(THM, full[i]!, full[i + 1]!, hyp)) {
    fails++;
    console.log('VERIFY FAIL', i);
  }
}
console.log(fails === 0 ? 'PATH OK' : 'fails=' + fails);

// write path for splice
import fs from 'fs';
fs.writeFileSync('engine/scripts/_path55p1.json', JSON.stringify(full, null, 2));
console.log('wrote _path55p1.json');
