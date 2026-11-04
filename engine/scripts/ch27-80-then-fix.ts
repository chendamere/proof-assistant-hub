/**
 * Clear thm 80 then p0 using same patterns as base (+ nsiin, hyp).
 */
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

const THM = 80;
const hyp: Hyp = hypFor(THM, 0);
function hop(a: string, b: string) {
  return just(THM, a, b, hyp);
}

function msDiff(A: string[], B: string[]) {
  const ca = new Map<string, number>(),
    cb = new Map<string, number>();
  const tA = new Map<string, string>(),
    tB = new Map<string, string>();
  for (const x of A) {
    ca.set(kk(x), (ca.get(kk(x)) ?? 0) + 1);
    tA.set(kk(x), x);
  }
  for (const x of B) {
    cb.set(kk(x), (cb.get(kk(x)) ?? 0) + 1);
    tB.set(kk(x), x);
  }
  const drop: string[] = [],
    add: string[] = [];
  for (const [k, n] of ca) for (let i = 0; i < n - (cb.get(k) ?? 0); i++) drop.push(tA.get(k)!);
  for (const [k, n] of cb) for (let i = 0; i < n - (ca.get(k) ?? 0); i++) add.push(tB.get(k)!);
  return { drop, add };
}
function parseIsCpo(tok: string) {
  const m = tok.match(/^IsCpo\(([^;]+);([^)]+)\)$/);
  return m ? { i: m[1]!.trim(), r: m[2]!.trim() } : null;
}
type Go = (n: string, lab: string) => void;
function build(L: string, R: string, fn: (go: Go, cur: () => string) => void): string[] | null {
  let cur = L;
  const path: string[] = [];
  try {
    const go: Go = (n, lab) => {
      if (!hop(cur, n)) throw new Error(lab);
      cur = fp(n);
      path.push(cur);
    };
    fn(go, () => cur);
    if (fp(cur) !== fp(R)) {
      if (!hop(cur, R)) throw new Error('final');
      path.push(fp(R));
    }
  } catch (e) {
    console.log('  fail', (e as Error).message);
    return null;
  }
  if (path.length && fp(path[path.length - 1]!) === fp(R)) return path.slice(0, -1);
  return path;
}
function unfold(items: string[], idx: number) {
  const p = parseIsCpo(items[idx]!)!;
  const n = items.slice();
  n.splice(idx, 1, `${p.i} \\nPc ${p.r}`, `${p.r} \\Pu`);
  return n;
}
function reorderIsCpo(L: string, R: string): string[] | null {
  return build(L, R, (go, cur) => {
    const unfolded: Array<{ i: string; r: string }> = [];
    for (;;) {
      const A = split(cur());
      const idx = A.findIndex((x) => parseIsCpo(x));
      if (idx < 0) break;
      unfolded.push(parseIsCpo(A[idx]!)!);
      go(join(unfold(A, idx)), 'unf');
    }
    let T = split(R);
    for (let i = 0; i < T.length; ) {
      if (parseIsCpo(T[i]!)) T = unfold(T, i);
      else i++;
    }
    const target = join(T);
    if (!hop(cur(), target)) throw new Error('derived');
    go(target, 'der');
    for (const p of unfolded) {
      let g = 0;
      while (g++ < 30) {
        const A = split(cur());
        const a = A.map(kk);
        const i1 = a.indexOf(`${kk(p.i)}\\nPc${kk(p.r)}`);
        const i2 = a.indexOf(`${kk(p.r)}\\Pu`);
        if (i1 < 0 || i2 < 0) throw new Error('miss');
        if (Math.abs(i1 - i2) === 1) {
          const lo = Math.min(i1, i2);
          const n = A.slice();
          n.splice(lo, 2, `IsCpo(${p.i};${p.r})`);
          go(join(n), 'fold');
          break;
        }
        if (i1 < i2) {
          const n = A.slice();
          [n[i1], n[i1 + 1]] = [n[i1 + 1]!, n[i1]!];
          go(join(n), 'b');
        } else {
          const n = A.slice();
          [n[i1 - 1], n[i1]] = [n[i1]!, n[i1 - 1]!];
          go(join(n), 'b');
        }
      }
    }
    if (fp(cur()) !== fp(R) && hop(cur(), R)) go(R, 't');
    if (fp(cur()) !== fp(R)) throw new Error('post');
  });
}

function findMids(L: string, R: string): string[] | null {
  if (hop(L, R)) return [];
  const A = split(L),
    B = split(R);
  const { drop, add } = msDiff(A, B);

  if (!drop.length && !add.length) return reorderIsCpo(L, R);

  // nsiin In Ps <-> In Pn
  if (
    drop.length === 1 &&
    add.length === 1 &&
    /^\\In\s+\\P[sn]/.test(drop[0]!) &&
    /^\\In\s+\\P[sn]/.test(add[0]!)
  ) {
    return build(L, R, (go, cur) => {
      const a = split(cur());
      a[a.findIndex((x) => kk(x) === kk(drop[0]!))] = add[0]!;
      go(join(a), 'nsiin');
      if (fp(cur()) !== fp(R)) {
        if (hop(cur(), R)) go(R, 't');
        else {
          const m = reorderIsCpo(cur(), R);
          if (!m) throw new Error('nsiin-re');
          for (const x of m) go(x, 'r');
          go(R, 't');
        }
      }
    });
  }

  // add Ps via 196rev+193
  const addPs = add.find((x) => /\\Ps\s+/.test(x) && !/nPs/.test(x));
  if (addPs) {
    const m = addPs.match(/^(.+?)\\Ps\s+(.+)$/)!;
    const i = m[1]!.trim(),
      j = m[2]!.trim();
    const pc = `${i} \\Pc ${j}`,
      ps = `${i} \\Ps ${j}`,
      puI = `${i} \\Pu`,
      puJ = `${j} \\Pu`;
    if (A.some((x) => kk(x) === kk(pc))) {
      const p = build(L, R, (go, cur) => {
        // try reorder to Pu Pu Pc then 196rev
        let g = 0;
        while (g++ < 30) {
          const a = split(cur());
          const p_ = (t: string) => a.findIndex((x) => kk(x) === kk(t));
          const i1 = p_(puI),
            i2 = p_(puJ),
            iPc = p_(pc);
          if (i1 < 0 || i2 < 0 || iPc < 0) break;
          if (Math.max(i1, i2) + 1 === Math.min(Math.max(i1, i2) + 1, iPc) || (Math.abs(i1 - i2) === 1 && Math.max(i1, i2) + 1 === iPc))
            break;
          // simple: bubble Pc right of both Pus
          let moved = false;
          for (const pu of [puI, puJ]) {
            const iPu = p_(pu);
            if (iPu > iPc) {
              const n = a.slice();
              [n[iPc], n[iPc + 1]] = [n[iPc + 1]!, n[iPc]!];
              if (hop(cur(), join(n))) {
                go(join(n), 'PcR');
                moved = true;
                break;
              }
            } else if (iPu < iPc - 1) {
              const n = a.slice();
              [n[iPu], n[iPu + 1]] = [n[iPu + 1]!, n[iPu]!];
              if (hop(cur(), join(n))) {
                go(join(n), 'PuR');
                moved = true;
                break;
              }
            }
          }
          if (!moved) {
            const ii = a.findIndex((x) => parseIsCpo(x));
            if (ii >= 0) {
              go(join(unfold(a, ii)), 'unf');
              continue;
            }
            throw new Error('gather');
          }
        }
        {
          const a = split(cur());
          a[a.findIndex((x) => kk(x) === kk(pc))] = ps;
          go(join(a), '196rev');
        }
        {
          const a = split(cur());
          const iPs = a.findIndex((x) => kk(x) === kk(ps));
          a.splice(iPs + 1, 0, pc);
          go(join(a), '193');
        }
        for (;;) {
          const a = split(cur());
          let did = false;
          for (const tok of split(R)) {
            const p2 = parseIsCpo(tok);
            if (!p2 || a.some((x) => kk(x) === kk(tok))) continue;
            const am = a.map(kk);
            const i1 = am.indexOf(`${kk(p2.i)}\\nPc${kk(p2.r)}`);
            const i2 = am.indexOf(`${kk(p2.r)}\\Pu`);
            if (i1 >= 0 && i2 === i1 + 1) {
              const n = a.slice();
              n.splice(i1, 2, `IsCpo(${p2.i};${p2.r})`);
              go(join(n), 'fold');
              did = true;
              break;
            }
          }
          if (!did) break;
        }
        if (hop(cur(), R)) go(R, 't');
        else {
          const m2 = reorderIsCpo(cur(), R);
          if (!m2) throw new Error('re');
          for (const x of m2) go(x, 'r');
          go(R, 't');
        }
      });
      if (p) return p;
    }
  }

  // transfer nPc
  if (drop.length === 1 && add.length === 1) {
    const dm = drop[0]!.match(/^(.+?)\\nPc\s+(.+)$/);
    const am = add[0]!.match(/^(.+?)\\nPc\s+(.+)$/);
    if (dm && am && kk(dm[2]!) === kk(am[2]!)) {
      const i = dm[1]!.trim(),
        j = am[1]!.trim(),
        r = dm[2]!.trim();
      if (A.some((x) => kk(x) === kk(`IsCpo(${i};${r})`))) {
        const p = build(L, R, (go, cur) => {
          {
            const a = split(cur());
            a.splice(
              a.findIndex((x) => kk(x) === kk(`${i} \\nPc ${r}`)),
              1
            );
            go(join(a), 'd');
          }
          {
            const a = split(cur());
            a[a.findIndex((x) => kk(x) === kk(`IsCpo(${i};${r})`))] = `IsCpo(${j};${r})`;
            go(join(a), '->j');
          }
          {
            const a = split(cur());
            const iIs = a.findIndex((x) => kk(x) === kk(`IsCpo(${j};${r})`));
            a.splice(iIs + 1, 0, `${j} \\nPc ${r}`);
            go(join(a), 'add');
          }
          {
            const a = split(cur());
            a[a.findIndex((x) => kk(x) === kk(`IsCpo(${j};${r})`))] = `IsCpo(${i};${r})`;
            go(join(a), '->i');
          }
        });
        if (p) return p;
      }
    }
  }

  // drop Ps — hardcoded arrange like base
  if (add.length === 0 && drop.length === 1 && /\\Ps\s+/.test(drop[0]!) && !/nPs/.test(drop[0]!)) {
    const m = drop[0]!.match(/^(.+?)\\Ps\s+(.+)$/)!;
    const i = m[1]!.trim(),
      j = m[2]!.trim();
    const pc = `${i} \\Pc ${j}`,
      ps = `${i} \\Ps ${j}`,
      puI = `${i} \\Pu`,
      puJ = `${j} \\Pu`;
    if (A.some((x) => kk(x) === kk(pc)) && A.some((x) => kk(x) === kk(puI))) {
      const p = build(L, R, (go, cur) => {
        // bubble to PuI, PuJ, Ps, Pc using improving swaps
        let g = 0;
        while (g++ < 40) {
          const a = split(cur());
          const p_ = (t: string) => a.findIndex((x) => kk(x) === kk(t));
          if (p_(puI) >= 0 && p_(puJ) === p_(puI) + 1 && p_(ps) === p_(puJ) + 1 && p_(pc) === p_(ps) + 1) break;
          const score = (e: string) => {
            const X = split(e);
            const q = (t: string) => X.findIndex((x) => kk(x) === kk(t));
            let s = Math.max(q(puI), q(puJ), q(ps), q(pc)) - Math.min(q(puI), q(puJ), q(ps), q(pc));
            if (!(q(puI) < q(puJ))) s += 10;
            if (!(q(puJ) < q(ps))) s += 10;
            if (!(q(ps) < q(pc))) s += 10;
            return s;
          };
          let best: string | null = null,
            bestS = score(cur());
          for (let k = 0; k + 1 < a.length; k++) {
            const n = a.slice();
            [n[k], n[k + 1]] = [n[k + 1]!, n[k]!];
            if (!hop(cur(), join(n))) continue;
            const sc = score(join(n));
            if (sc < bestS) {
              bestS = sc;
              best = join(n);
            }
          }
          if (!best) throw new Error('arr');
          go(best, 'arr');
        }
        {
          const a = split(cur());
          a.splice(
            a.findIndex((x) => kk(x) === kk(pc)),
            1
          );
          go(join(a), 'dropPc');
        }
        {
          const a = split(cur());
          a[a.findIndex((x) => kk(x) === kk(ps))] = pc;
          go(join(a), '196');
        }
        if (hop(cur(), R)) go(R, 't');
        else {
          const m2 = reorderIsCpo(cur(), R);
          if (!m2) throw new Error('re');
          for (const x of m2) go(x, 'r');
          go(R, 't');
        }
      });
      if (p) return p;
    }
  }

  // one-atom drop/add of nPu or similar
  if (drop.length + add.length === 1) {
    if (add.length === 1) {
      for (let pos = 0; pos <= A.length; pos++) {
        const n = A.slice();
        n.splice(pos, 0, add[0]!);
        if (!hop(L, join(n))) continue;
        const p = build(L, R, (go, cur) => {
          go(join(n), 'add');
          if (hop(cur(), R)) go(R, 't');
          else {
            const m2 = reorderIsCpo(cur(), R);
            if (!m2) throw new Error('re');
            for (const x of m2) go(x, 'r');
            go(R, 't');
          }
        });
        if (p) return p;
      }
    }
    if (drop.length === 1) {
      const idx = A.findIndex((x) => kk(x) === kk(drop[0]!));
      if (idx >= 0) {
        const n = A.slice();
        n.splice(idx, 1);
        if (hop(L, join(n))) {
          return build(L, R, (go, cur) => {
            go(join(n), 'drop');
            if (hop(cur(), R)) go(R, 't');
            else {
              const m2 = reorderIsCpo(cur(), R);
              if (!m2) throw new Error('re');
              for (const x of m2) go(x, 'r');
              go(R, 't');
            }
          });
        }
      }
    }
  }

  // hyp application sometimes needed — try with reorder after hyp-ish multi change via unfold
  return reorderIsCpo(L, R);
}

let steps = stepsFor(THM, 'then', 0).map(fp);
console.log('hyp', !!hyp, 'n', steps.length);
const brief: string[] = [];
for (let pass = 0; pass < 50; pass++) {
  const fails: number[] = [];
  for (let i = 0; i + 1 < steps.length; i++) if (!hop(steps[i]!, steps[i + 1]!)) fails.push(i);
  console.log(`pass ${pass} fails=${fails.length}`, fails.slice(0, 12).join(','));
  if (!fails.length) break;
  let progressed = false;
  for (const i of [...fails].sort((a, b) => b - a)) {
    console.log(` try ${i} drop/add`, msDiff(split(steps[i]!), split(steps[i + 1]!)));
    const mids = findMids(steps[i]!, steps[i + 1]!);
    if (!mids) {
      brief.push(`${i}?`);
      console.log('  NO');
      continue;
    }
    brief.push(`${i}+${mids.length}`);
    console.log(`  +${mids.length}`);
    steps.splice(i + 1, 0, ...mids.map(fp));
    progressed = true;
    break;
  }
  if (!progressed) break;
}

const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8'));
const key = Object.keys(ind.proofs).find((k: string) => k.startsWith('Recursive_Function_Rcpo::80::'))!;
ind.proofs[key][0].then = steps;
fs.writeFileSync('public/induction-display.json', JSON.stringify(ind, null, 2));
console.log('brief', brief.join(', '));
dumpFails(THM, 'then', 0);
