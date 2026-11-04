/**
 * Focused fixer for thm 80 base proof0 using proven mid-path patterns.
 */
import fs from 'fs';
import { just, fingerprint as fp, ensure, stepsFor, dumpFails } from './ch27-lab';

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
    console.log('  build fail', (e as Error).message);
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
      const p = parseIsCpo(A[idx]!)!;
      go(join(unfold(A, idx)), `unfold`);
      unfolded.push(p);
    }
    let target = R;
    {
      let T = split(R);
      for (let i = 0; i < T.length; ) {
        if (parseIsCpo(T[i]!)) T = unfold(T, i);
        else i++;
      }
      target = join(T);
    }
    if (hop(cur(), target)) go(target, 'derived');
    else throw new Error('no derived reorder');
    for (const p of unfolded) {
      let guard = 0;
      while (guard++ < 30) {
        const A = split(cur());
        const a = A.map(kk);
        const i1 = a.indexOf(`${kk(p.i)}\\nPc${kk(p.r)}`);
        const i2 = a.indexOf(`${kk(p.r)}\\Pu`);
        if (i1 < 0 || i2 < 0) throw new Error('missing');
        if (i2 === i1 + 1) {
          const n = A.slice();
          n.splice(i1, 2, `IsCpo(${p.i};${p.r})`);
          go(join(n), 'fold');
          break;
        }
        if (i1 === i2 + 1) {
          const n = A.slice();
          n.splice(i2, 2, `IsCpo(${p.i};${p.r})`);
          go(join(n), 'fold');
          break;
        }
        if (i1 < i2) {
          const n = A.slice();
          [n[i1], n[i1 + 1]] = [n[i1 + 1]!, n[i1]!];
          go(join(n), 'bub');
        } else {
          const n = A.slice();
          [n[i1 - 1], n[i1]] = [n[i1]!, n[i1 - 1]!];
          go(join(n), 'bub');
        }
      }
    }
    if (fp(cur()) !== fp(R)) {
      if (hop(cur(), R)) go(R, 'toR');
      else throw new Error('post-fold');
    }
  });
}

function addPs(L: string, R: string, psTok: string): string[] | null {
  const m = psTok.match(/^(.+?)\\Ps\s+(.+)$/);
  if (!m) return null;
  const i = m[1]!.trim(),
    j = m[2]!.trim();
  const pc = `${i} \\Pc ${j}`,
    ps = `${i} \\Ps ${j}`,
    puI = `${i} \\Pu`,
    puJ = `${j} \\Pu`;
  return build(L, R, (go, cur) => {
    // gather Pu Pu Pc
    let guard = 0;
    while (guard++ < 40) {
      const A = split(cur());
      const i1 = A.findIndex((x) => kk(x) === kk(puI));
      const i2 = A.findIndex((x) => kk(x) === kk(puJ));
      const iPc = A.findIndex((x) => kk(x) === kk(pc));
      const min = Math.min(i1, i2, iPc),
        max = Math.max(i1, i2, iPc);
      if (max - min === 2 && iPc === max) break;
      let moved = false;
      for (const pu of [puI, puJ]) {
        const iPu = A.findIndex((x) => kk(x) === kk(pu));
        if (iPu > iPc) {
          const n = A.slice();
          [n[iPc], n[iPc + 1]] = [n[iPc + 1]!, n[iPc]!];
          if (hop(cur(), join(n))) {
            go(join(n), 'PcR');
            moved = true;
            break;
          }
        } else if (iPu < iPc - 1) {
          const n = A.slice();
          [n[iPu], n[iPu + 1]] = [n[iPu + 1]!, n[iPu]!];
          if (hop(cur(), join(n))) {
            go(join(n), 'PuR');
            moved = true;
            break;
          }
        }
      }
      if (!moved) {
        const ii = A.findIndex((x) => parseIsCpo(x));
        if (ii >= 0) {
          go(join(unfold(A, ii)), 'unf');
          continue;
        }
        throw new Error('gather');
      }
    }
    {
      const A = split(cur());
      A[A.findIndex((x) => kk(x) === kk(pc))] = ps;
      go(join(A), '196rev');
    }
    {
      const A = split(cur());
      const iPs = A.findIndex((x) => kk(x) === kk(ps));
      A.splice(iPs + 1, 0, pc);
      go(join(A), '193');
    }
    // fold IsCpo if needed
    for (;;) {
      const A = split(cur());
      let did = false;
      for (const tok of split(R)) {
        const p = parseIsCpo(tok);
        if (!p || A.some((x) => kk(x) === kk(tok))) continue;
        const a = A.map(kk);
        const i1 = a.indexOf(`${kk(p.i)}\\nPc${kk(p.r)}`);
        const i2 = a.indexOf(`${kk(p.r)}\\Pu`);
        if (i1 >= 0 && i2 === i1 + 1) {
          const n = A.slice();
          n.splice(i1, 2, `IsCpo(${p.i};${p.r})`);
          go(join(n), 'fold');
          did = true;
          break;
        }
      }
      if (!did) break;
    }
    if (hop(cur(), R)) go(R, 'toR');
    else {
      const m = reorderIsCpo(cur(), R);
      if (!m) throw new Error('addPs re');
      for (const x of m) go(x, 're');
      go(R, 'toR');
    }
  });
}

function transferNpc(L: string, R: string): string[] | null {
  const { drop, add } = msDiff(split(L), split(R));
  if (drop.length !== 1 || add.length !== 1) return null;
  const dm = drop[0]!.match(/^(.+?)\\nPc\s+(.+)$/);
  const am = add[0]!.match(/^(.+?)\\nPc\s+(.+)$/);
  if (!dm || !am || kk(dm[2]!) !== kk(am[2]!)) return null;
  const i = dm[1]!.trim(),
    j = am[1]!.trim(),
    r = dm[2]!.trim();
  return build(L, R, (go, cur) => {
    {
      const a = split(cur());
      a.splice(
        a.findIndex((x) => kk(x) === kk(`${i} \\nPc ${r}`)),
        1
      );
      go(join(a), 'drop');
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
}

function dropPs(L: string, R: string): string[] | null {
  const { drop, add } = msDiff(split(L), split(R));
  if (add.length || drop.length !== 1) return null;
  const dm = drop[0]!.match(/^(.+?)\\Ps\s+(.+)$/);
  if (!dm || /nPs/.test(drop[0]!)) return null;
  const i = dm[1]!.trim(),
    j = dm[2]!.trim();
  const pc = `${i} \\Pc ${j}`,
    ps = `${i} \\Ps ${j}`,
    puI = `${i} \\Pu`,
    puJ = `${j} \\Pu`;
  return build(L, R, (go, cur) => {
    let guard = 0;
    while (guard++ < 40) {
      const a = split(cur());
      const p = (t: string) => a.findIndex((x) => kk(x) === kk(t));
      const i1 = p(puI),
        i2 = p(puJ),
        iPs = p(ps),
        iPc = p(pc);
      if (i1 >= 0 && i2 === i1 + 1 && iPs === i2 + 1 && iPc === iPs + 1) break;
      const score = (expr: string) => {
        const X = split(expr);
        const q = (t: string) => X.findIndex((x) => kk(x) === kk(t));
        let s = 0;
        if (!(q(puI) < q(puJ))) s += 10;
        if (!(q(puJ) < q(ps))) s += 10;
        if (!(q(ps) < q(pc))) s += 10;
        s += Math.max(q(puI), q(puJ), q(ps), q(pc)) - Math.min(q(puI), q(puJ), q(ps), q(pc));
        return s;
      };
      let best: string | null = null,
        bestS = score(cur());
      for (let k = 0; k + 1 < a.length; k++) {
        const n = a.slice();
        [n[k], n[k + 1]] = [n[k + 1]!, n[k]!];
        const next = join(n);
        if (!hop(cur(), next)) continue;
        const sc = score(next);
        if (sc < bestS) {
          bestS = sc;
          best = next;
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
    if (hop(cur(), R)) go(R, 'toR');
    else {
      const m = reorderIsCpo(cur(), R);
      if (!m) {
        // try direct derived
        if (!hop(cur(), R)) throw new Error('re');
      } else {
        for (const x of m) go(x, 're');
        go(R, 'toR');
      }
    }
  });
}

function dropNpc(L: string, R: string): string[] | null {
  const { drop, add } = msDiff(split(L), split(R));
  if (add.length || drop.length !== 1) return null;
  if (!/\\nPc\s+/.test(drop[0]!)) return null;
  return build(L, R, (go, cur) => {
    const a = split(cur());
    a.splice(
      a.findIndex((x) => kk(x) === kk(drop[0]!)),
      1
    );
    go(join(a), 'dropNpc');
    if (hop(cur(), R)) go(R, 'toR');
    else {
      const m = reorderIsCpo(cur(), R);
      if (!m) throw new Error('re');
      for (const x of m) go(x, 're');
      go(R, 'toR');
    }
  });
}

function findMids(L: string, R: string): string[] | null {
  if (hop(L, R)) return [];
  const { drop, add } = msDiff(split(L), split(R));
  if (drop.length === 0 && add.length === 0) return reorderIsCpo(L, R);
  const addPsTok = add.find((x) => /\\Ps\s+/.test(x) && !/nPs/.test(x));
  if (addPsTok) {
    const p = addPs(L, R, addPsTok);
    if (p) return p;
  }
  {
    const p = transferNpc(L, R);
    if (p) return p;
  }
  {
    const p = dropPs(L, R);
    if (p) return p;
  }
  {
    const p = dropNpc(L, R);
    if (p) return p;
  }
  // reverse transfer / add nPc alone via IsCpo property
  if (drop.length === 0 && add.length === 1 && /\\nPc\s+/.test(add[0]!)) {
    const a = split(L);
    for (let pos = 0; pos <= a.length; pos++) {
      const n = a.slice();
      n.splice(pos, 0, add[0]!);
      if (hop(L, join(n))) {
        return build(L, R, (go, cur) => {
          go(join(n), 'add');
          if (hop(cur(), R)) go(R, 't');
          else {
            const m = reorderIsCpo(cur(), R);
            if (!m) throw new Error('x');
            for (const x of m) go(x, 'r');
            go(R, 't');
          }
        });
      }
    }
  }
  return null;
}

let steps = stepsFor(80, 'base').map(fp);
const brief: string[] = [];
for (let pass = 0; pass < 40; pass++) {
  const fails: number[] = [];
  for (let i = 0; i + 1 < steps.length; i++) if (!hop(steps[i]!, steps[i + 1]!)) fails.push(i);
  console.log(`pass ${pass} fails=${fails.length}`, fails.join(','));
  if (!fails.length) break;
  let progressed = false;
  for (const i of [...fails].sort((a, b) => b - a)) {
    console.log(` try ${i}`);
    const mids = findMids(steps[i]!, steps[i + 1]!);
    if (!mids) {
      brief.push(`${i}?`);
      console.log(`  NO PATH`);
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
ind.proofs[key][0].base = steps;
fs.writeFileSync('public/induction-display.json', JSON.stringify(ind, null, 2));
console.log('mids', brief.join(', '));
dumpFails(80, 'base');
