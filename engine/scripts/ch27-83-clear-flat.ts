/**
 * Clear Recursive_Function_Rcpo thm 83 flat.
 * Strategy: park Ps right of IsCpos, then classic nPc/111/rcpo-5 add.
 */
import fs from 'fs';
import { just, fingerprint as fp, ensure, dumpFails, stepsFor } from './ch27-lab';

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
  return just(83, a, b) ?? null;
}
function tryAdjacentSwap(cur: string, i: number): string | null {
  const A = split(cur);
  if (i < 0 || i + 1 >= A.length) return null;
  const B = A.slice();
  [B[i], B[i + 1]] = [B[i + 1]!, B[i]!];
  return hop(cur, join(B)) ? fp(join(B)) : null;
}
function tryUnfoldAt(cur: string, idx: number): { next: string; key: string } | null {
  const A = split(cur);
  const m = A[idx]!.match(/^IsCpo\(([^;]+);([^)]+)\)$/);
  if (!m) return null;
  const B = A.slice();
  B.splice(idx, 1, `${m[1]} \\nPc ${m[2]}`, `${m[2]} \\Pu`);
  if (!hop(cur, join(B))) return null;
  return { next: fp(join(B)), key: `IsCpo(${m[1]!.trim()};${m[2]!.trim()})` };
}
function foldOne(cur: string, i: string, r: string): string | null {
  const npc = `${i} \\nPc ${r}`,
    pu = `${r} \\Pu`,
    is = `IsCpo(${i};${r})`;
  let c = cur;
  for (let g = 0; g < 50; g++) {
    const A = split(c);
    if (A.some((x) => kk(x) === kk(is)) && !A.some((x) => kk(x) === kk(npc))) return c;
    const i1 = A.findIndex((x) => kk(x) === kk(npc));
    const i2 = A.findIndex((x) => kk(x) === kk(pu));
    if (i1 < 0 || i2 < 0) return null;
    if (Math.abs(i1 - i2) === 1) {
      const lo = Math.min(i1, i2);
      const B = A.slice();
      B.splice(lo, 2, is);
      return hop(c, join(B)) ? fp(join(B)) : null;
    }
    const next = i1 < i2 ? tryAdjacentSwap(c, i1) : tryAdjacentSwap(c, i1 - 1);
    if (!next) return null;
    c = next;
  }
  return null;
}
function msDiff(A: string[], B: string[]) {
  const ca = new Map<string, number>(),
    cb = new Map<string, number>(),
    ta = new Map<string, string>(),
    tb = new Map<string, string>();
  for (const x of A) {
    ca.set(kk(x), (ca.get(kk(x)) ?? 0) + 1);
    ta.set(kk(x), x);
  }
  for (const x of B) {
    cb.set(kk(x), (cb.get(kk(x)) ?? 0) + 1);
    tb.set(kk(x), x);
  }
  const drop: string[] = [],
    add: string[] = [];
  for (const [k, n] of ca) for (let i = 0; i < n - (cb.get(k) ?? 0); i++) drop.push(ta.get(k)!);
  for (const [k, n] of cb) for (let i = 0; i < n - (ca.get(k) ?? 0); i++) add.push(tb.get(k)!);
  return { drop, add };
}
function greedyReorder(start: string, target: string, max = 300): string[] | null {
  if (fp(start) === fp(target)) return [];
  if (msDiff(split(start), split(target)).drop.length || msDiff(split(start), split(target)).add.length)
    return null;
  let cur = start;
  const path: string[] = [];
  let guard = 0;
  while (fp(cur) !== fp(target) && guard++ < max) {
    const A = split(cur);
    const B = split(target);
    const pos = new Map<string, number[]>();
    B.forEach((g, i) => {
      const k = kk(g);
      if (!pos.has(k)) pos.set(k, []);
      pos.get(k)!.push(i);
    });
    const used = new Map<string, number>();
    let swapped = false;
    for (let i = 0; i + 1 < A.length; i++) {
      const k0 = kk(A[i]!),
        k1 = kk(A[i + 1]!);
      const u0 = used.get(k0) ?? 0;
      const p0 = pos.get(k0)?.[u0];
      const p1 = pos.get(k1)?.[used.get(k1) ?? 0];
      used.set(k0, u0 + 1);
      if (p0 == null || p1 == null || p0 <= p1) continue;
      const n = A.slice();
      [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
      const next = join(n);
      if (!hop(cur, next)) continue;
      cur = fp(next);
      path.push(cur);
      swapped = true;
      break;
    }
    if (!swapped) {
      if (hop(cur, target)) {
        path.push(fp(target));
        return path.slice(0, -1);
      }
      return null;
    }
  }
  return fp(cur) === fp(target) ? path.slice(0, -1) : null;
}

/** Move Ps right until just before parkTok (usually r10 nPc r20). */
function parkPsRight(
  start: string,
  ps: string,
  parkTok: string,
  path: string[],
  unfolded: string[]
): string | null {
  let cur = start;
  const go = (n: string) => {
    cur = n;
    path.push(cur);
  };
  let guard = 0;
  while (guard++ < 80) {
    const A = split(cur);
    const iPs = A.findIndex((x) => kk(x) === kk(ps));
    const iPark = A.findIndex((x) => kk(x) === kk(parkTok));
    if (iPs < 0) return null;
    if (iPark >= 0 && iPs + 1 === iPark) return cur;
    if (iPark >= 0 && iPs > iPark) return cur; // already past
    if (iPs + 1 >= A.length) return cur;
    const n = tryAdjacentSwap(cur, iPs);
    if (n) {
      go(n);
      continue;
    }
    const u = tryUnfoldAt(cur, iPs + 1);
    if (!u) return null;
    go(u.next);
    unfolded.push(u.key);
  }
  return null;
}

function foldAll(cur: string, unfolded: string[], path: string[]): string {
  const go = (n: string) => {
    cur = n;
    path.push(cur);
  };
  for (let pass = 0; pass < 10; pass++) {
    let progressed = false;
    for (const key of [...unfolded]) {
      if (split(cur).some((x) => kk(x) === kk(key))) {
        unfolded.splice(unfolded.indexOf(key), 1);
        continue;
      }
      const m = key.match(/^IsCpo\(([^;]+);([^)]+)\)$/);
      if (!m) continue;
      const npc = `${m[1]!.trim()} \\nPc ${m[2]!.trim()}`,
        pu = `${m[2]!.trim()} \\Pu`;
      let c = cur;
      let ok = false;
      for (let g = 0; g < 50; g++) {
        const A = split(c);
        const i1 = A.findIndex((x) => kk(x) === kk(npc));
        const i2 = A.findIndex((x) => kk(x) === kk(pu));
        if (i1 < 0 || i2 < 0) break;
        if (Math.abs(i1 - i2) === 1) {
          const lo = Math.min(i1, i2);
          const B = A.slice();
          B.splice(lo, 2, key);
          if (!hop(c, join(B))) break;
          go(fp(join(B)));
          ok = true;
          progressed = true;
          break;
        }
        const next = i1 < i2 ? tryAdjacentSwap(c, i1) : tryAdjacentSwap(c, i1 - 1);
        if (!next) break;
        go(next);
        c = next;
        progressed = true;
      }
      if (ok) unfolded.splice(unfolded.indexOf(key), 1);
    }
    if (!progressed) break;
  }
  return cur;
}

/** Add IsCpo(i2;r) given IsCpo(i1;r) + i1 Ps i2. */
function addIsCpoAlongPs(start: string, i1: string, i2: string, r: string): string[] | null {
  const path: string[] = [];
  let cur = start;
  const go = (next: string) => {
    cur = next;
    path.push(cur);
  };
  const fail = (msg: string) => {
    console.log('  addIs fail:', msg);
    console.log('  cur', cur);
    return null;
  };
  const unfolded: string[] = [];

  const is1 = `IsCpo(${i1};${r})`;
  const is2 = `IsCpo(${i2};${r})`;
  const ps = `${i1} \\Ps ${i2}`;
  const npc1 = `${i1} \\nPc ${r}`;
  const npc2 = `${i2} \\nPc ${r}`;
  const parkTok = 'r_10 \\nPc r_20';

  if (split(cur).some((x) => kk(x) === kk(is2))) return [];

  // 0. Park Ps to the right of IsCpos (before r10 nPc r20)
  {
    const parked = parkPsRight(cur, ps, parkTok, path, unfolded);
    if (!parked) return fail('park Ps');
    cur = parked;
    cur = foldAll(cur, unfolded, path);
  }

  // 1. Pre-unfold other IsCpo(i1; *)
  for (const tok of [...split(cur)]) {
    const m = tok.match(/^IsCpo\(([^;]+);([^)]+)\)$/);
    if (!m || kk(m[1]!) !== kk(i1) || kk(m[2]!) === kk(r)) continue;
    const A = split(cur);
    const idx = A.findIndex((x) => kk(x) === kk(tok));
    if (idx < 0) continue;
    const u = tryUnfoldAt(cur, idx);
    if (!u) return fail('pre-unfold ' + tok);
    go(u.next);
    unfolded.push(u.key);
  }

  // 2. Add npc1 beside is1
  {
    const A = split(cur);
    const idx = A.findIndex((x) => kk(x) === kk(is1));
    if (idx < 0) return fail('missing is1');
    const B = A.slice();
    B.splice(idx + 1, 0, npc1);
    if (!hop(cur, join(B))) return fail('add npc1');
    go(fp(join(B)));
  }

  // 3. Bubble Ps LEFT toward npc1
  {
    let guard = 0;
    while (guard++ < 80) {
      const A = split(cur);
      const iPs = A.findIndex((x) => kk(x) === kk(ps));
      const iNpc = A.findIndex((x) => kk(x) === kk(npc1));
      if (iPs < 0 || iNpc < 0) return fail('bubble missing');
      if (iPs + 1 === iNpc) break;
      if (iNpc + 1 === iPs) {
        const n = tryAdjacentSwap(cur, iNpc);
        if (!n) return fail('swap npc-Ps');
        go(n);
        break;
      }
      if (iPs > iNpc) {
        const n = tryAdjacentSwap(cur, iPs - 1);
        if (n) {
          go(n);
          continue;
        }
        const blockIdx = iPs - 1;
        if (kk(A[blockIdx]!) === kk(is1)) return fail('blocked by is1 left');
        const u = tryUnfoldAt(cur, blockIdx);
        if (!u) return fail('cannot unfold left ' + A[blockIdx]);
        go(u.next);
        unfolded.push(u.key);
        continue;
      }
      // Ps left of nPc — shouldn't happen after park; try move Ps right
      const n = tryAdjacentSwap(cur, iPs);
      if (n) {
        go(n);
        continue;
      }
      return fail('bubble stuck Ps left of nPc');
    }
  }

  // 4. 111rev
  {
    const A = split(cur);
    const iNpc = A.findIndex((x) => kk(x) === kk(npc1));
    const B = A.slice();
    B[iNpc!] = npc2;
    if (!hop(cur, join(B))) return fail('111rev');
    go(fp(join(B)));
  }

  // 5. Fold pre-unfolded same-i before rcpo-5 prep
  cur = foldAll(cur, unfolded, path);

  // 6. Bring is1 immediately before npc2 (prefer nPc left)
  {
    let guard = 0;
    while (guard++ < 60) {
      const A = split(cur);
      const iIs = A.findIndex((x) => kk(x) === kk(is1));
      const iNpc = A.findIndex((x) => kk(x) === kk(npc2));
      if (iIs < 0 || iNpc < 0) return fail('rcpo5 prep missing');
      if (iIs + 1 === iNpc) break;
      if (iNpc > iIs + 1) {
        const n = tryAdjacentSwap(cur, iNpc - 1);
        if (n) {
          go(n);
          continue;
        }
      }
      if (iIs < iNpc) {
        const n = tryAdjacentSwap(cur, iIs);
        if (n) {
          go(n);
          continue;
        }
        const u = tryUnfoldAt(cur, iIs + 1);
        if (!u) return fail('rcpo5 cannot pass ' + A[iIs + 1]);
        go(u.next);
        unfolded.push(u.key);
        continue;
      }
      const n = tryAdjacentSwap(cur, iIs - 1);
      if (!n) return fail('rcpo5 Is left');
      go(n);
    }
    const A = split(cur);
    const iNpc = A.findIndex((x) => kk(x) === kk(npc2));
    const B = A.slice();
    B[iNpc!] = is2;
    if (!hop(cur, join(B))) return fail('rcpo-5');
    go(fp(join(B)));
  }

  cur = foldAll(cur, unfolded, path);
  return path;
}

const STMT = fp(
  ',IsCpo(i_1;r_10),IsCpo(j_1;r_10),IsCpo(i_1;r_20),IsCpo(j_1;r_20),r_10 \\nPc r_20,i_1 \\Ps i_2,j_1 \\Ps j_2,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),'
);

const TARGET8 = fp(
  ',IsCpo(i_1;r_10),IsCpo(j_1;r_10),IsCpo(i_1;r_20),IsCpo(j_1;r_20),IsCpo(i_2;r_10),IsCpo(j_2;r_10),IsCpo(i_2;r_20),IsCpo(j_2;r_20),i_1 \\Ps i_2,j_1 \\Ps j_2,r_1 \\Ps r_10,r_2 \\Ps r_20,r_10 \\nPc r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),'
);

console.log('=== prefix ===');
let cur = STMT;
const out: string[] = [cur];

const jobs: Array<[string, string, string]> = [
  ['i_1', 'i_2', 'r_10'],
  ['j_1', 'j_2', 'r_10'],
  ['i_1', 'i_2', 'r_20'],
  ['j_1', 'j_2', 'r_20'],
];

for (const [a, b, r] of jobs) {
  console.log(`\n--- IsCpo(${b};${r}) ---`);
  const mids = addIsCpoAlongPs(cur, a, b, r);
  if (!mids) {
    console.log('FAILED');
    process.exit(1);
  }
  console.log('mids', mids.length);
  for (const m of mids) {
    out.push(m);
    cur = m;
  }
  console.log('has?', split(cur).some((x) => kk(x) === kk(`IsCpo(${b};${r})`)));
}

console.log('\ndiff to TARGET8', msDiff(split(cur), split(TARGET8)));
{
  const re = greedyReorder(cur, TARGET8, 400);
  console.log('reorder', re?.length ?? null);
  if (re) {
    for (const m of re) {
      out.push(m);
      cur = m;
    }
  }
  if (fp(cur) !== fp(TARGET8) && hop(cur, TARGET8)) {
    out.push(TARGET8);
    cur = TARGET8;
  }
}
console.log('at TARGET8', fp(cur) === fp(TARGET8), 'n=', out.length);

let fails = 0;
for (let i = 0; i < out.length - 1; i++) {
  if (!hop(out[i]!, out[i + 1]!)) {
    console.log('PREFIX FAIL', i);
    fails++;
  }
}
console.log('prefix internal fails', fails);

fs.writeFileSync(
  'engine/scripts/ch27-83-prefix.json',
  JSON.stringify({ steps: out, cur }, null, 2)
);

// Compare to existing flat steps
const flat = stepsFor(83, 'flat').map(fp);
console.log('\nflat len', flat.length);
console.log('stmt==flat[0]?', STMT === flat[0]);
console.log('stmt==flat[1]?', STMT === flat[1]);
console.log('TARGET8 match any flat?', flat.findIndex((s) => s === TARGET8));

console.log('done prefix');
void dumpFails;
