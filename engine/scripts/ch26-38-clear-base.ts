/**
 * Build every remaining thm38 base mid-path, splice into induction-display, verify,
 * then emit TeX \Rq fragment for premise 1.
 */
import fs from 'fs';
import { just, stepsFor, fingerprint, ensure, dumpFails, hypFor } from './ch26-lab';

type Hyp = { leftSide: string; rightSide: string } | null;

function hop(a: string, b: string, hyp: Hyp = null) {
  const j = just(38, a, b, hyp);
  return j && j !== 'thm-empty-branch-null' ? j : null;
}
function split(expr: string): string[] {
  const s = ensure(expr);
  const items: string[] = [];
  let depth = 0;
  let start = 0;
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
function join(items: string[]): string {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');
const fp = fingerprint;
function find(a: string[], tok: string) {
  const i = a.findIndex((x) => kk(x) === kk(tok));
  if (i < 0) throw new Error('missing ' + tok + '\n in ' + fp(join(a)));
  return i;
}

/** A* mid search for one failing hop */
function searchMids(L: string, R: string, hyp: Hyp, ms = 20000): string[] | null {
  if (fp(L) === fp(R)) return [];
  if (hop(L, R, hyp)) return [];
  const goal = split(R);
  const start = split(L);
  type N = { st: string[]; parent: N | null; g: number };
  const open: N[] = [{ st: start, parent: null, g: 0 }];
  const seen = new Set<string>([kk(join(start))]);
  const t0 = Date.now();
  let exp = 0;
  const neighbors = (st: string[]): string[][] => {
    const out: string[][] = [];
    // adjacent swaps
    for (let i = 0; i + 1 < st.length; i++) {
      if (kk(st[i]!) === kk(st[i + 1]!)) continue;
      const n = st.slice();
      [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
      out.push(n);
    }
    const ca = new Map<string, number>();
    const cb = new Map<string, number>();
    const rep = new Map<string, string>();
    st.forEach((x) => {
      ca.set(kk(x), (ca.get(kk(x)) ?? 0) + 1);
      rep.set(kk(x), x);
    });
    goal.forEach((x) => {
      cb.set(kk(x), (cb.get(kk(x)) ?? 0) + 1);
      rep.set(kk(x), x);
    });
    const toDel: string[] = [];
    const toIns: string[] = [];
    for (const [k, n] of ca) for (let i = 0; i < n - (cb.get(k) ?? 0); i++) toDel.push(k);
    for (const [k, n] of cb) for (let i = 0; i < n - (ca.get(k) ?? 0); i++) toIns.push(k);
    for (let i = 0; i < st.length; i++) if (toDel.includes(kk(st[i]!))) out.push([...st.slice(0, i), ...st.slice(i + 1)]);
    for (const k of [...new Set(toIns)]) {
      const atom = rep.get(k)!;
      const gi = goal.findIndex((x) => kk(x) === k);
      for (const pos of [gi, Math.max(0, gi), st.length]) {
        if (pos < 0 || pos > st.length) continue;
        const n = st.slice();
        n.splice(pos, 0, atom);
        out.push(n);
      }
    }
    // replace
    for (let i = 0; i < st.length; i++) {
      if (!toDel.includes(kk(st[i]!))) continue;
      for (const k of [...new Set(toIns)]) {
        const n = st.slice();
        n[i] = rep.get(k)!;
        out.push(n);
      }
    }
    // Pc<->Ps / Cpo rename
    for (let i = 0; i < st.length; i++) {
      const m = st[i]!.match(/^(.+) \\Pc (.+)$/);
      if (m) {
        const alt = `${m[1]} \\Ps ${m[2]}`;
        if (toIns.includes(kk(alt)) || goal.some((x) => kk(x) === kk(alt))) {
          const n = st.slice();
          n[i] = alt;
          out.push(n);
        }
      }
      const m2 = st[i]!.match(/^(.+) \\Ps (.+)$/);
      if (m2) {
        const alt = `${m2[1]} \\Pc ${m2[2]}`;
        if (toIns.includes(kk(alt)) || goal.some((x) => kk(x) === kk(alt))) {
          const n = st.slice();
          n[i] = alt;
          out.push(n);
        }
      }
      if (/^Cpo\(/.test(st[i]!)) {
        for (const k of toIns) {
          if (k.startsWith('Cpo(')) {
            const n = st.slice();
            n[i] = rep.get(k)!;
            out.push(n);
          }
        }
      }
    }
    return out;
  };
  while (open.length && exp < 5000 && Date.now() - t0 < ms) {
    const n = open.shift()!;
    exp++;
    for (const c of neighbors(n.st)) {
      const key = kk(join(c));
      if (seen.has(key)) continue;
      if (!hop(join(n.st), join(c), hyp)) continue;
      seen.add(key);
      const node: N = { st: c, parent: n, g: n.g + 1 };
      if (key === kk(join(goal)) || hop(join(c), join(goal), hyp)) {
        const stack: string[] = [];
        for (let p: N | null = node; p; p = p.parent) stack.unshift(join(p.st));
        // stack[0] === L
        if (fp(stack[stack.length - 1]!) !== fp(R)) stack.push(R);
        return stack.slice(1, -1).map(fp);
      }
      open.push(node);
    }
  }
  return null;
}

const base = stepsFor(38, 'base');
console.log('base n', base.length);
const failIdx: number[] = [];
for (let i = 0; i < base.length - 1; i++) {
  if (!hop(base[i]!, base[i + 1]!)) failIdx.push(i);
}
console.log('fails', failIdx);

const midsByI: Record<number, string[]> = {};

// Hand-built paths for known patterns + search fallback
function tryBuild(i: number): string[] | null {
  const L = base[i]!;
  const R = base[i + 1]!;
  const clf = (() => {
    const A = split(L);
    const B = split(R);
    const ca = new Map<string, number>();
    const cb = new Map<string, number>();
    A.forEach((x) => ca.set(kk(x), (ca.get(kk(x)) ?? 0) + 1));
    B.forEach((x) => cb.set(kk(x), (cb.get(kk(x)) ?? 0) + 1));
    const onlyA: string[] = [];
    const onlyB: string[] = [];
    for (const [k, n] of ca) for (let j = 0; j < n - (cb.get(k) ?? 0); j++) onlyA.push(k);
    for (const [k, n] of cb) for (let j = 0; j < n - (ca.get(k) ?? 0); j++) onlyB.push(k);
    return { onlyA, onlyB, same: onlyA.length === 0 && onlyB.length === 0 };
  })();
  console.log(`\n-- ${i} same=${clf.same} -A=${clf.onlyA.join('|')} +B=${clf.onlyB.join('|')}`);

  // Pe add
  if (clf.onlyA.length === 0 && clf.onlyB.length === 1 && clf.onlyB[0]!.includes('\\Pen_')) {
    let cur = L;
    const path: string[] = [];
    const go = (n: string) => {
      if (!hop(cur, n)) throw new Error('pe');
      cur = n;
      path.push(fp(cur));
    };
    {
      const a = split(cur);
      const i2 = find(a, 'n_2 \\Pu');
      a.splice(i2 + 1, 0, 'n_2 \\Pu');
      go(join(a));
    }
    {
      const a = split(cur);
      let i2 = -1;
      for (let j = 0; j < a.length; j++) if (kk(a[j]!) === 'n_2\\Pu') {
        i2 = j;
        break;
      }
      a.splice(i2, 1);
      a.splice(find(a, 'n_1 \\Pu') + 1, 0, 'n_1 \\Pe n_2');
      go(join(a));
    }
    if (fp(cur) !== fp(R) && hop(cur, R)) path.push(fp(R));
    if (fp(path[path.length - 1]!) !== fp(R)) throw new Error('pe final');
    return path.slice(0, -1);
  }

  // ops5rev: n Pu -> r Pu
  if (
    clf.onlyA.includes('n_1\\Pu') &&
    clf.onlyA.includes('n_2\\Pu') &&
    clf.onlyB.includes('r_1\\Pu') &&
    clf.onlyB.includes('r_2\\Pu')
  ) {
    let cur = L;
    const path: string[] = [];
    const go = (n: string, lab: string) => {
      const j = hop(cur, n);
      if (!j) {
        console.log('fail', lab, fp(cur), '->', fp(n));
        throw new Error(lab);
      }
      cur = n;
      path.push(fp(cur));
    };
    for (const [r, n] of [
      ['r_1', 'n_1'],
      ['r_2', 'n_2'],
    ] as const) {
      {
        const a = split(cur);
        const iOn = find(a, `${n} \\On`);
        const iPu = find(a, `${n} \\Pu`);
        if (iPu === iOn + 1) {
          [a[iOn], a[iPu]] = [a[iPu]!, a[iOn]!];
          go(join(a), `bubble ${n}`);
        }
      }
      {
        const a = split(cur);
        const iOc = find(a, `${r} \\Oc ${n}`);
        const iPu = find(a, `${n} \\Pu`);
        if (iPu !== iOc + 1) {
          // move Pu right after Oc
          const [item] = a.splice(iPu, 1);
          a.splice(find(a, `${r} \\Oc ${n}`) + 1, 0, item!);
          go(join(a), `move ${n} Pu`);
        }
      }
      {
        const a = split(cur);
        const iOc = find(a, `${r} \\Oc ${n}`);
        const iPu = find(a, `${n} \\Pu`);
        a.splice(iPu, 1);
        a.splice(find(a, `${r} \\Oc ${n}`), 0, `${r} \\Pu`);
        go(join(a), `ops5rev ${r}`);
      }
    }
    // gradual reorder to R
    if (fp(cur) !== fp(R)) {
      const sm = searchMids(cur, R, null, 30000);
      if (!sm) {
        console.log('ops5rev cur', fp(cur));
        console.log('ops5rev R  ', fp(R));
        throw new Error('ops5rev final search');
      }
      for (const m of sm) {
        if (!hop(cur, m)) throw new Error('ops5rev mid');
        cur = m;
        path.push(fp(cur));
      }
      if (fp(cur) !== fp(R)) {
        if (!hop(cur, R)) throw new Error('ops5rev R');
        path.push(fp(R));
      }
    }
    return path.slice(0, -1);
  }

  // ops6 fwd: r nPu -> n nPu
  if (
    clf.onlyA.includes('r_1\\nPu') &&
    clf.onlyA.includes('r_2\\nPu') &&
    clf.onlyB.includes('n_1\\nPu') &&
    clf.onlyB.includes('n_2\\nPu')
  ) {
    let cur = L;
    const path: string[] = [];
    const go = (n: string) => {
      if (!hop(cur, n)) throw new Error('ops6');
      cur = n;
      path.push(fp(cur));
    };
    for (const [r, n] of [
      ['r_1', 'n_1'],
      ['r_2', 'n_2'],
    ] as const) {
      {
        const a = split(cur);
        const iN = find(a, `${r} \\nPu`);
        const iOc = find(a, `${r} \\Oc ${n}`);
        if (iOc !== iN + 1) {
          const [item] = a.splice(iN, 1);
          a.splice(find(a, `${r} \\Oc ${n}`), 0, item!);
          go(join(a));
        }
      }
      {
        const a = split(cur);
        const iN = find(a, `${r} \\nPu`);
        a.splice(iN, 1);
        a.splice(find(a, `${r} \\Oc ${n}`) + 1, 0, `${n} \\nPu`);
        go(join(a));
      }
    }
    if (fp(cur) !== fp(R)) {
      const sm = searchMids(cur, R, null, 20000);
      if (!sm) throw new Error('ops6 final');
      for (const m of sm) {
        path.push(fp(m));
        cur = m;
      }
      if (fp(cur) !== fp(R) && hop(cur, R)) path.push(fp(R));
    }
    return path.slice(0, -1);
  }

  // ops6 rev
  if (
    clf.onlyA.includes('n_1\\nPu') &&
    clf.onlyA.includes('n_2\\nPu') &&
    clf.onlyB.includes('r_1\\nPu') &&
    clf.onlyB.includes('r_2\\nPu')
  ) {
    let cur = L;
    const path: string[] = [];
    const go = (n: string) => {
      if (!hop(cur, n)) throw new Error('ops6rev');
      cur = n;
      path.push(fp(cur));
    };
    for (const [r, n] of [
      ['r_1', 'n_1'],
      ['r_2', 'n_2'],
    ] as const) {
      {
        const a = split(cur);
        const iOc = find(a, `${r} \\Oc ${n}`);
        const iN = find(a, `${n} \\nPu`);
        if (iN !== iOc + 1) {
          const [item] = a.splice(iN, 1);
          a.splice(find(a, `${r} \\Oc ${n}`) + 1, 0, item!);
          go(join(a));
        }
      }
      {
        const a = split(cur);
        const iOc = find(a, `${r} \\Oc ${n}`);
        const iN = find(a, `${n} \\nPu`);
        a.splice(iN, 1);
        a.splice(iOc, 0, `${r} \\nPu`);
        go(join(a));
      }
    }
    if (fp(cur) !== fp(R)) {
      const sm = searchMids(cur, R, null, 20000);
      if (!sm) throw new Error('ops6rev final');
      for (const m of sm) {
        path.push(fp(m));
        cur = m;
      }
      if (fp(cur) !== fp(R) && hop(cur, R)) path.push(fp(R));
    }
    return path.slice(0, -1);
  }

  // Cpo restore at end: Cpo(r1),Cpo(r2) -> Cpo(r10),Cpo(r20) with reorder
  if (clf.onlyA.includes('Cpo(r_1)') && clf.onlyB.includes('Cpo(r_10)')) {
    // Need Ps for f5. L may have Pc and missing r2 Pu.
    let cur = L;
    const path: string[] = [];
    const go = (n: string, lab: string) => {
      const j = hop(cur, n);
      console.log('cpo', lab, j);
      if (!j) throw new Error(lab);
      cur = n;
      path.push(fp(cur));
    };
    // If missing r2 Pu, add via null-56 from nowhere — need r2 Pu.
    // Prefer: if we still have Ps form earlier, but here L has Pc.
    // Add r2 Pu by: r20 Pu + ?  Or use path from Ps pivot.
    // Check if r2 Pu present
    const hasR2Pu = split(cur).some((x) => kk(x) === 'r_2\\Pu');
    const hasPs = split(cur).some((x) => kk(x) === 'r_1\\Psr_10');
    if (!hasPs && hasR2Pu) {
      go(
        join(
          split(cur).map((x) => (kk(x) === 'r_1\\Pcr_10' ? 'r_1 \\Ps r_10' : x))
        ),
        '196 r1'
      );
      go(
        join(
          split(cur).map((x) => (kk(x) === 'r_2\\Pcr_20' ? 'r_2 \\Ps r_20' : x))
        ),
        '196 r2'
      );
    } else if (!hasPs && !hasR2Pu) {
      // Insert r2 Pu before 196: use search
      const sm = searchMids(cur, R, null, 40000);
      if (!sm) throw new Error('cpo search');
      return sm;
    }
    if (split(cur).some((x) => kk(x) === 'r_1\\Psr_10')) {
      go(
        join(
          split(cur).map((x) => (kk(x) === 'Cpo(r_1)' ? 'Cpo(r_10)' : x))
        ),
        'f5 r1'
      );
      go(
        join(
          split(cur).map((x) => (kk(x) === 'Cpo(r_2)' ? 'Cpo(r_20)' : x))
        ),
        'f5 r2'
      );
      if (split(cur).some((x) => kk(x) === 'r_1\\Psr_10')) {
        go(
          join(
            split(cur).map((x) => (kk(x) === 'r_1\\Psr_10' ? 'r_1 \\Pc r_10' : x))
          ),
          '196back r1'
        );
        go(
          join(
            split(cur).map((x) => (kk(x) === 'r_2\\Psr_20' ? 'r_2 \\Pc r_20' : x))
          ),
          '196back r2'
        );
      }
    }
    if (fp(cur) !== fp(R)) {
      const sm = searchMids(cur, R, null, 30000);
      if (!sm) {
        console.log('cpo stuck', fp(cur));
        console.log('want', fp(R));
        throw new Error('cpo final');
      }
      for (const m of sm) {
        path.push(fp(m));
        cur = m;
      }
      if (fp(cur) !== fp(R) && hop(cur, R)) path.push(fp(R));
    }
    return path.slice(0, -1);
  }

  // generic search
  const sm = searchMids(L, R, null, 45000);
  if (sm) {
    console.log('  search mids', sm.length);
    return sm;
  }
  console.log('  UNSOLVED');
  return null;
}

for (const i of failIdx) {
  try {
    const m = tryBuild(i);
    if (m) midsByI[i] = m;
  } catch (e) {
    console.log('build err', i, e);
    const sm = searchMids(base[i]!, base[i + 1]!, null, 60000);
    if (sm) {
      console.log('  fallback search', sm.length);
      midsByI[i] = sm;
    }
  }
}

// Apply high to low
const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8'));
const key = Object.keys(ind.proofs).find((k: string) => k.startsWith('Function_Cpo::38::'))!;
const newBase = [...ind.proofs[key][0].base];
const idxs = Object.keys(midsByI)
  .map(Number)
  .sort((a, b) => b - a);
for (const i of idxs) {
  console.log('insert', midsByI[i]!.length, 'at', i);
  newBase.splice(i + 1, 0, ...midsByI[i]!);
}
ind.proofs[key][0].base = newBase;
fs.writeFileSync('public/induction-display.json', JSON.stringify(ind, null, 2));
fs.writeFileSync('out/ch26-38-base-mids-final.json', JSON.stringify(midsByI, null, 2));
console.log('\n=== dumpFails base ===');
const n = dumpFails(38, 'base');

// Emit TeX
const tex = newBase
  .map((s: string, i: number) => {
    const body = fp(s).replace(/^,/, '').replace(/,$/, '');
    if (i === 0) return `, ${body},\\\\`;
    return `\\Rq, ${body},\\\\`;
  })
  .join('\n');
fs.writeFileSync('out/ch26-38-base-premise1.tex', tex);
console.log('wrote premise1 tex', newBase.length, 'exit', n);
