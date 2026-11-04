/**
 * Finish remaining easy hops on 81–84 after clear2 partial progress.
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
function hop(thm: number, a: string, b: string, hyp: Hyp) {
  return just(thm, a, b, hyp) ?? null;
}

function parseIsCpo(tok: string) {
  const m = tok.match(/^IsCpo\(([^;]+);([^)]+)\)$/);
  return m ? { i: m[1]!.trim(), r: m[2]!.trim() } : null;
}

/** Drop i nPc when IsCpo(i;r) present: if nPc before IsCpo, unfold/undup/fold. */
function pathDropNpcBesideIsCpo(thm: number, hyp: Hyp, L: string, R: string): string[] | null {
  const A = split(L);
  const B = split(R);
  // find nPc in L not in R (multiset)
  const ca = new Map<string, number>(),
    cb = new Map<string, number>();
  A.forEach((x) => ca.set(kk(x), (ca.get(kk(x)) ?? 0) + 1));
  B.forEach((x) => cb.set(kk(x), (cb.get(kk(x)) ?? 0) + 1));
  const dropped = [...ca.entries()].filter(([k, n]) => n > (cb.get(k) ?? 0) && /\\nPc/.test(k));
  if (dropped.length !== 1) return null;
  const npcK = dropped[0]![0];
  const npcTok = A.find((x) => kk(x) === npcK)!;
  const m = npcTok.match(/^(.+?)\\nPc\s+(.+)$/);
  if (!m) return null;
  const i = m[1]!.trim(),
    r = m[2]!.trim();
  const isK = kk(`IsCpo(${i};${r})`);
  if (!A.some((x) => kk(x) === isK)) return null;

  const path: string[] = [];
  let cur = L;
  const go = (next: string) => {
    if (!hop(thm, cur, next, hyp)) return false;
    cur = fp(next);
    path.push(cur);
    return true;
  };

  // Try move IsCpo before nPc then drop
  {
    const X = split(cur);
    const iNpc = X.findIndex((x) => kk(x) === npcK);
    const iIs = X.findIndex((x) => kk(x) === isK);
    if (iIs > iNpc) {
      // bubble IsCpo left to before nPc
      let guard = 0;
      while (guard++ < 20) {
        const Y = split(cur);
        const a = Y.findIndex((x) => kk(x) === isK);
        const b = Y.findIndex((x) => kk(x) === npcK);
        if (a < 0 || b < 0 || a < b) break;
        const n = Y.slice();
        [n[a - 1], n[a]] = [n[a]!, n[a - 1]!];
        if (!go(join(n))) break;
      }
    }
  }
  // drop if IsCpo before nPc
  {
    const X = split(cur);
    const iNpc = X.findIndex((x) => kk(x) === npcK);
    const iIs = X.findIndex((x) => kk(x) === isK);
    if (iIs >= 0 && iNpc >= 0 && iIs < iNpc) {
      const n = X.slice();
      n.splice(iNpc, 1);
      if (go(join(n))) {
        if (fp(cur) !== fp(R) && hop(thm, cur, R, hyp)) go(R);
        if (fp(cur) === fp(R) || (path.length && fp(path[path.length - 1]!) === fp(R)))
          return path.filter((p) => fp(p) !== fp(R));
      }
    }
  }

  // unfold / undup / fold
  cur = L;
  path.length = 0;
  {
    const X = split(cur);
    const iIs = X.findIndex((x) => kk(x) === isK);
    const n = X.slice();
    n.splice(iIs, 1, `${i} \\nPc ${r}`, `${r} \\Pu`);
    if (!go(join(n))) return null;
  }
  // undup adjacent or any duplicate nPc via connectivity-105
  {
    const X = split(cur);
    const idxs = X.map((x, idx) => (kk(x) === npcK ? idx : -1)).filter((x) => x >= 0);
    if (idxs.length < 2) return null;
    // bubble two nPc together then undup
    let guard = 0;
    while (guard++ < 30) {
      const Y = split(cur);
      const ix = Y.map((x, idx) => (kk(x) === npcK ? idx : -1)).filter((x) => x >= 0);
      if (ix.length >= 2 && ix[1] === ix[0]! + 1) {
        const n = Y.slice();
        n.splice(ix[1]!, 1);
        if (!go(join(n))) return null;
        break;
      }
      if (ix.length < 2) break;
      // move second left toward first
      const n = Y.slice();
      const j = ix[1]!;
      [n[j - 1], n[j]] = [n[j]!, n[j - 1]!];
      if (!go(join(n))) return null;
    }
  }
  // fold nPc + r Pu -> IsCpo
  {
    let guard = 0;
    while (guard++ < 30) {
      const Y = split(cur);
      const a = Y.map(kk);
      const i1 = a.indexOf(npcK);
      const i2 = a.indexOf(kk(`${r} \\Pu`));
      if (i1 < 0 || i2 < 0) return null;
      if (Math.abs(i1 - i2) === 1) {
        const lo = Math.min(i1, i2);
        const n = Y.slice();
        n.splice(lo, 2, `IsCpo(${i};${r})`);
        if (!go(join(n))) return null;
        break;
      }
      if (i1 < i2) {
        const n = Y.slice();
        [n[i1], n[i1 + 1]] = [n[i1 + 1]!, n[i1]!];
        if (!go(join(n))) return null;
      } else {
        const n = Y.slice();
        [n[i1 - 1], n[i1]] = [n[i1]!, n[i1 - 1]!];
        if (!go(join(n))) return null;
      }
    }
  }
  if (fp(cur) !== fp(R)) {
    if (!hop(thm, cur, R, hyp)) return null;
    go(R);
  }
  return path.filter((p) => fp(p) !== fp(R));
}

/** nsiin-35: bubble In Ps next to i On, convert */
function pathNsiin35(thm: number, hyp: Hyp, L: string, R: string): string[] | null {
  const A = split(L);
  const B = split(R);
  const dIn = A.find((x) => /^\\In\s+\\Ps\s+/.test(x));
  const aIn = B.find((x) => /^\\In\s+\\Pn\s+/.test(x));
  if (!dIn || !aIn) return null;
  const subj = dIn.replace(/^\\In\s+\\Ps\s+/, '').trim();
  const path: string[] = [];
  let cur = L;
  const go = (next: string) => {
    if (!hop(thm, cur, next, hyp)) return false;
    cur = fp(next);
    path.push(cur);
    return true;
  };
  // bubble In next to subj On (In left of On)
  let guard = 0;
  while (guard++ < 50) {
    const X = split(cur);
    const iIn = X.findIndex((x) => /^\\In\s+\\Ps\s+/.test(x) && x.includes(subj));
    const iOn = X.findIndex((x) => kk(x) === kk(`${subj} \\On`));
    if (iIn < 0 || iOn < 0) return null;
    if (iIn + 1 === iOn) break;
    if (iIn < iOn) {
      const n = X.slice();
      [n[iIn], n[iIn + 1]] = [n[iIn + 1]!, n[iIn]!];
      if (!go(join(n))) return null;
    } else {
      // In after On — swap left
      const n = X.slice();
      [n[iIn - 1], n[iIn]] = [n[iIn]!, n[iIn - 1]!];
      if (!go(join(n))) return null;
    }
  }
  // nsiin-35
  {
    const X = split(cur);
    const iIn = X.findIndex((x) => /^\\In\s+\\Ps\s+/.test(x) && x.includes(subj));
    const iOn = X.findIndex((x) => kk(x) === kk(`${subj} \\On`));
    if (iIn + 1 !== iOn) return null;
    const n = X.slice();
    n.splice(iIn, 2, `${subj} \\On`, `\\In \\Pn ${subj}`);
    if (!go(join(n))) return null;
  }
  if (fp(cur) !== fp(R)) {
    // may need more reorder — try adjacent bubble only
    guard = 0;
    while (fp(cur) !== fp(R) && guard++ < 80) {
      const X = split(cur);
      const Y = split(R);
      const pos = new Map<string, number[]>();
      Y.forEach((g, i) => {
        const k = kk(g);
        if (!pos.has(k)) pos.set(k, []);
        pos.get(k)!.push(i);
      });
      const used = new Map<string, number>();
      let swapped = false;
      for (let i = 0; i + 1 < X.length; i++) {
        const k0 = kk(X[i]!),
          k1 = kk(X[i + 1]!);
        const u0 = used.get(k0) ?? 0;
        const p0 = pos.get(k0)?.[u0];
        const p1 = pos.get(k1)?.[used.get(k1) ?? 0];
        used.set(k0, u0 + 1);
        if (p0 == null || p1 == null || p0 <= p1) continue;
        const n = X.slice();
        [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
        if (!hop(thm, cur, join(n), hyp)) continue;
        go(join(n));
        swapped = true;
        break;
      }
      if (!swapped) {
        if (hop(thm, cur, R, hyp)) go(R);
        break;
      }
    }
  }
  if (fp(cur) !== fp(R)) return null;
  return path.filter((p) => fp(p) !== fp(R));
}

function writeSteps(thm: number, part: 'base' | 'then' | 'flat', proofIdx: number, steps: string[]) {
  if (part === 'flat') {
    const table = JSON.parse(fs.readFileSync('proof-steps-table.json', 'utf8'));
    const tk = Object.keys(table).find((k) => k.startsWith(`Recursive_Function_Rcpo::${thm}::`))!;
    table[tk] = steps;
    fs.writeFileSync('proof-steps-table.json', JSON.stringify(table, null, 2));
  } else {
    const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8'));
    const key = Object.keys(ind.proofs).find((k: string) =>
      k.startsWith(`Recursive_Function_Rcpo::${thm}::`)
    )!;
    ind.proofs[key][proofIdx][part] = steps;
    fs.writeFileSync('public/induction-display.json', JSON.stringify(ind, null, 2));
  }
}

function finish(thm: number, part: 'base' | 'then' | 'flat', proofIdx: number) {
  const hyp = part === 'then' ? hypFor(thm, proofIdx) : null;
  let steps =
    part === 'flat' ? stepsFor(thm, 'flat').map(fp) : stepsFor(thm, part, proofIdx).map(fp);
  let changed = false;
  for (let pass = 0; pass < 40; pass++) {
    let progressed = false;
    for (let i = steps.length - 2; i >= 0; i--) {
      if (hop(thm, steps[i]!, steps[i + 1]!, hyp)) continue;
      let mids =
        pathDropNpcBesideIsCpo(thm, hyp, steps[i]!, steps[i + 1]!) ||
        pathNsiin35(thm, hyp, steps[i]!, steps[i + 1]!);
      if (!mids) continue;
      console.log(`  ${thm} ${part}${proofIdx}:${i}+${mids.length}`);
      steps.splice(i + 1, 0, ...mids.map(fp));
      progressed = true;
      changed = true;
      break;
    }
    if (!progressed) break;
  }
  if (changed) writeSteps(thm, part, proofIdx, steps);
  const n =
    part === 'flat' ? dumpFails(thm, 'flat') : dumpFails(thm, part, proofIdx);
  console.log(`=> ${thm} ${part}p${proofIdx} dumpFails=${n === 0 ? 'OK' : n}`);
  return n;
}

console.log('finish remaining');
for (const j of [
  [81, 'base', 0],
  [81, 'then', 0],
  [81, 'then', 1],
  [82, 'then', 0],
  [83, 'flat', 0],
  [84, 'base', 0],
  [84, 'then', 0],
] as const) {
  console.log(`\n## ${j[0]} ${j[1]} p${j[2]}`);
  finish(j[0], j[1], j[2]);
}
