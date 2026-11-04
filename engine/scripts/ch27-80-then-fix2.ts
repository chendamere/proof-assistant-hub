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
const hyp: Hyp = hypFor(80, 0);
function hop(a: string, b: string) {
  return just(80, a, b, hyp);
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

function bubbleReorder(L: string, R: string): string[] | null {
  return build(L, R, (go, cur) => {
    let guard = 0;
    const score = (e: string) => {
      const X = split(e).map(kk);
      const Y = split(R).map(kk);
      let s = 0;
      for (let i = 0; i < Math.max(X.length, Y.length); i++) if (X[i] !== Y[i]) s++;
      return s;
    };
    while (fp(cur()) !== fp(R) && guard++ < 80) {
      const A = split(cur());
      let best: string | null = null;
      let bestS = score(cur());
      for (let i = 0; i + 1 < A.length; i++) {
        const n = A.slice();
        [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
        const next = join(n);
        if (!hop(cur(), next)) continue;
        const sc = score(next);
        if (sc < bestS) {
          bestS = sc;
          best = next;
        }
      }
      if (!best) throw new Error('bubble stuck');
      go(best, 'bub');
    }
  });
}

function nsiinPath(L: string, R: string): string[] | null {
  const { drop, add } = msDiff(split(L), split(R));
  if (drop.length !== 1 || add.length !== 1) return null;
  if (!/^\\In\s+\\P[sn]/.test(drop[0]!) || !/^\\In\s+\\P[sn]/.test(add[0]!)) return null;
  const toPn = /\\Pn/.test(add[0]!);
  return build(L, R, (go, cur) => {
    // subject from In token
    const subj = (drop[0]!.match(/\\In\s+\\P[sn]\s+(.+)$/) || [])[1]?.trim();
    if (!subj) throw new Error('subj');
    const onTok = `${subj} \\On`;
    // bubble In next to On (In then On for Ps→Pn)
    let g = 0;
    while (g++ < 40) {
      const a = split(cur());
      const iIn = a.findIndex((x) => kk(x) === kk(drop[0]!));
      const iOn = a.findIndex((x) => kk(x) === kk(onTok));
      if (iIn < 0) throw new Error('lost In');
      if (iOn < 0) throw new Error('lost On');
      if (toPn && iIn + 1 === iOn) break;
      if (!toPn && iOn + 1 === iIn) break; // for Pn→Ps reverse: On, In Pn
      if (toPn) {
        if (iIn < iOn) {
          const n = a.slice();
          [n[iIn], n[iIn + 1]] = [n[iIn + 1]!, n[iIn]!];
          go(join(n), 'InR');
        } else {
          const n = a.slice();
          [n[iIn - 1], n[iIn]] = [n[iIn]!, n[iIn - 1]!];
          go(join(n), 'InL');
        }
      } else {
        // want On, In Pn adjacent then apply reverse
        if (iOn < iIn) {
          const n = a.slice();
          [n[iOn], n[iOn + 1]] = [n[iOn + 1]!, n[iOn]!];
          go(join(n), 'OnR');
        } else {
          const n = a.slice();
          [n[iOn - 1], n[iOn]] = [n[iOn]!, n[iOn - 1]!];
          go(join(n), 'OnL');
        }
      }
    }
    {
      const a = split(cur());
      if (toPn) {
        const iIn = a.findIndex((x) => kk(x) === kk(drop[0]!));
        a.splice(iIn, 2, onTok, add[0]!);
        go(join(a), 'nsiin35');
      } else {
        const iOn = a.findIndex((x) => kk(x) === kk(onTok));
        a.splice(iOn, 2, add[0]!, onTok); // In Ps, On from On, In Pn
        // reverse of 35: i On, In Pn => In Ps, i On
        // Actually left of 35 is In Ps, On and right is On, In Pn
        // reverse: On, In Pn => In Ps, On
        const a2 = split(cur());
        const iOn2 = a2.findIndex((x) => kk(x) === kk(onTok));
        a2.splice(iOn2, 2, add[0]!, onTok);
        go(join(a2), 'nsiin35rev');
      }
    }
    if (fp(cur()) !== fp(R)) {
      const m = bubbleReorder(cur(), R);
      if (!m) throw new Error('nsiin re');
      for (const x of m) go(x, 're');
      go(R, 't');
    }
  });
}

function dropDup(L: string, R: string): string[] | null {
  const { drop, add } = msDiff(split(L), split(R));
  if (add.length || drop.length !== 1) return null;
  const tok = drop[0]!;
  // duplicate: L has 2, R has 1
  const countL = split(L).filter((x) => kk(x) === kk(tok)).length;
  const countR = split(R).filter((x) => kk(x) === kk(tok)).length;
  if (!(countL === countR + 1 && countR >= 1)) return null;
  return build(L, R, (go, cur) => {
    // bubble duplicates adjacent then try drop; or try each drop position
    let g = 0;
    while (g++ < 30) {
      const a = split(cur());
      const idxs = a.map((x, i) => (kk(x) === kk(tok) ? i : -1)).filter((x) => x >= 0);
      if (idxs.length >= 2 && idxs[1] === idxs[0]! + 1) break;
      if (idxs.length < 2) break;
      const i1 = idxs[1]!;
      const n = a.slice();
      [n[i1 - 1], n[i1]] = [n[i1]!, n[i1 - 1]!];
      if (!hop(cur(), join(n))) throw new Error('dup bub');
      go(join(n), 'dupBub');
    }
    // try drop each occurrence
    const a = split(cur());
    const idxs = a.map((x, i) => (kk(x) === kk(tok) ? i : -1)).filter((x) => x >= 0);
    for (const ix of [...idxs].reverse()) {
      const n = a.slice();
      n.splice(ix, 1);
      if (hop(cur(), join(n))) {
        go(join(n), 'dropDup');
        if (fp(cur()) !== fp(R)) {
          const m = bubbleReorder(cur(), R);
          if (!m) throw new Error('re');
          for (const x of m) go(x, 're');
          go(R, 't');
        }
        return;
      }
    }
    throw new Error('dropDup');
  });
}

function findMids(L: string, R: string): string[] | null {
  if (hop(L, R)) return [];
  const { drop, add } = msDiff(split(L), split(R));
  if (!drop.length && !add.length) return bubbleReorder(L, R);
  {
    const p = nsiinPath(L, R);
    if (p) return p;
  }
  {
    const p = dropDup(L, R);
    if (p) return p;
  }
  // one-atom add
  if (!drop.length && add.length === 1) {
    const A = split(L);
    for (let pos = 0; pos <= A.length; pos++) {
      const n = A.slice();
      n.splice(pos, 0, add[0]!);
      if (!hop(L, join(n))) continue;
      const p = build(L, R, (go, cur) => {
        go(join(n), 'add');
        if (hop(cur(), R)) go(R, 't');
        else {
          const m = bubbleReorder(cur(), R);
          if (!m) throw new Error('re');
          for (const x of m) go(x, 'r');
          go(R, 't');
        }
      });
      if (p) return p;
    }
  }
  // one-atom drop
  if (!add.length && drop.length === 1) {
    const A = split(L);
    const idx = A.findIndex((x) => kk(x) === kk(drop[0]!));
    if (idx >= 0) {
      const n = A.slice();
      n.splice(idx, 1);
      if (hop(L, join(n))) {
        return build(L, R, (go, cur) => {
          go(join(n), 'drop');
          if (hop(cur(), R)) go(R, 't');
          else {
            const m = bubbleReorder(cur(), R);
            if (!m) throw new Error('re');
            for (const x of m) go(x, 'r');
            go(R, 't');
          }
        });
      }
    }
  }
  // multi: try bubble if same length else fail
  if (split(L).length === split(R).length) return bubbleReorder(L, R);
  return null;
}

let steps = stepsFor(80, 'then', 0).map(fp);
const brief: string[] = [];
for (let pass = 0; pass < 40; pass++) {
  const fails: number[] = [];
  for (let i = 0; i + 1 < steps.length; i++) if (!hop(steps[i]!, steps[i + 1]!)) fails.push(i);
  console.log(`pass ${pass} fails=${fails.length}`, fails.join(','));
  if (!fails.length) break;
  let progressed = false;
  for (const i of [...fails].sort((a, b) => b - a)) {
    console.log(' try', i, msDiff(split(steps[i]!), split(steps[i + 1]!)));
    const mids = findMids(steps[i]!, steps[i + 1]!);
    if (!mids) {
      brief.push(`${i}?`);
      console.log('  NO');
      continue;
    }
    brief.push(`${i}+${mids.length}`);
    console.log(' +', mids.length);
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
dumpFails(80, 'then', 0);
dumpFails(80, 'base', 0);
