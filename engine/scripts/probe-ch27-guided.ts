/**
 * Guided mid-path builders for ch27 stubborn patterns, then BFS fallback.
 */
import fs from 'fs';
import { ensure, just, hypFor, stepsFor, fingerprint, dumpFails } from './ch27-lab';

const kk = (s: string) => s.replace(/\s+/g, '');
const fp = fingerprint;

function split(expr: string): string[] {
  const items: string[] = [];
  let depth = 0;
  let start = 0;
  const s = ensure(expr);
  for (let i = 0; i < s.length; i++) {
    const c = s[i]!;
    if (c === '{') depth++;
    else if (c === '}') depth--;
    else if (c === ',' && depth === 0) {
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

type Hyp = { leftSide: string; rightSide: string } | null;

function hop(thm: number, a: string, b: string, hyp: Hyp) {
  return just(thm, a, b, hyp);
}

function check(thm: number, path: string[], hyp: Hyp): boolean {
  for (let i = 0; i < path.length - 1; i++) {
    if (!hop(thm, path[i]!, path[i + 1]!, hyp)) return false;
  }
  return true;
}

/** Bubble-sort toward goal order using only justified adjacent swaps. */
function bubbleReorder(thm: number, L: string, R: string, hyp: Hyp): string[] | null {
  if (fp(L) === fp(R)) return [L];
  if (hop(thm, L, R, hyp)) return [L, R];
  let cur = split(L);
  const goal = split(R);
  // same multiset?
  const ca = [...cur].map(kk).sort().join('|');
  const cb = [...goal].map(kk).sort().join('|');
  if (ca !== cb) return null;
  const path = [join(cur)];
  for (let guard = 0; guard < 80; guard++) {
    if (fp(join(cur)) === fp(R)) return path;
    const used = new Array(goal.length).fill(false);
    const targetPos: number[] = [];
    for (const x of cur) {
      let f = -1;
      for (let j = 0; j < goal.length; j++)
        if (!used[j] && kk(goal[j]!) === kk(x)) {
          f = j;
          break;
        }
      if (f < 0) return null;
      used[f] = true;
      targetPos.push(f);
    }
    let progress = false;
    for (let i = 0; i + 1 < cur.length; i++) {
      if (targetPos[i]! <= targetPos[i + 1]!) continue;
      const nxt = cur.slice();
      [nxt[i], nxt[i + 1]] = [nxt[i + 1]!, nxt[i]!];
      if (!hop(thm, join(cur), join(nxt), hyp)) continue;
      cur = nxt;
      path.push(join(cur));
      progress = true;
      break;
    }
    if (!progress) return null;
  }
  return fp(join(cur)) === fp(R) ? path : null;
}

/**
 * In Ps ↔ In Pn via next-order-35: need `In Ps i, i On` ↔ `i On, In Pn i`.
 * Move On adjacent, rewrite, then bubble to goal.
 */
function inPsPnViaOn(thm: number, L: string, R: string, hyp: Hyp): string[] | null {
  const goalHasPn = split(R).some((x) => kk(x) === kk('\\In \\Pn i'));
  const goalHasPs = split(R).some((x) => kk(x) === kk('\\In \\Ps i'));
  const startHasPs = split(L).some((x) => kk(x) === kk('\\In \\Ps i'));
  const startHasPn = split(L).some((x) => kk(x) === kk('\\In \\Pn i'));
  const toPn = startHasPs && goalHasPn;
  const toPs = startHasPn && goalHasPs;
  if (!toPn && !toPs) return null;
  if (!split(L).some((x) => kk(x) === kk('i \\On'))) return null;

  let cur = split(L);
  const path = [join(cur)];
  const from = toPn ? '\\In \\Ps i' : '\\In \\Pn i';
  const to = toPn ? '\\In \\Pn i' : '\\In \\Ps i';

  // bring i On next to In (after In for Ps→Pn: In Ps, On; for Pn→Ps: On, In Pn then reverse)
  const moveOn = (wantAfterIn: boolean) => {
    for (let g = 0; g < 40; g++) {
      const iIn = cur.findIndex((x) => kk(x) === kk(from));
      const iOn = cur.findIndex((x) => kk(x) === kk('i \\On'));
      if (iIn < 0 || iOn < 0) return false;
      const target = wantAfterIn ? iIn + 1 : iIn - 1;
      if (iOn === target || (wantAfterIn && iOn === iIn + 1) || (!wantAfterIn && iOn + 1 === iIn))
        return true;
      // swap On one step toward target
      if (iOn < target) {
        const nxt = cur.slice();
        [nxt[iOn], nxt[iOn + 1]] = [nxt[iOn + 1]!, nxt[iOn]!];
        if (!hop(thm, join(cur), join(nxt), hyp)) return false;
        cur = nxt;
        path.push(join(cur));
      } else {
        const nxt = cur.slice();
        [nxt[iOn - 1], nxt[iOn]] = [nxt[iOn]!, nxt[iOn - 1]!];
        if (!hop(thm, join(cur), join(nxt), hyp)) return false;
        cur = nxt;
        path.push(join(cur));
      }
    }
    return false;
  };

  if (toPn) {
    if (!moveOn(true)) return null;
    // rewrite In Ps, On -> On, In Pn
    const iIn = cur.findIndex((x) => kk(x) === kk(from));
    const iOn = cur.findIndex((x) => kk(x) === kk('i \\On'));
    if (iOn !== iIn + 1) return null;
    const nxt = cur.slice();
    nxt[iIn] = 'i \\On';
    nxt[iOn] = to;
    if (!hop(thm, join(cur), join(nxt), hyp)) return null;
    cur = nxt;
    path.push(join(cur));
  } else {
    // Pn → Ps: need On, In Pn then rewrite to In Ps, On
    if (!moveOn(false)) {
      // try make On immediately before In Pn
      for (let g = 0; g < 40; g++) {
        const iIn = cur.findIndex((x) => kk(x) === kk(from));
        const iOn = cur.findIndex((x) => kk(x) === kk('i \\On'));
        if (iOn + 1 === iIn) break;
        if (iOn < iIn - 1) {
          const nxt = cur.slice();
          [nxt[iOn], nxt[iOn + 1]] = [nxt[iOn + 1]!, nxt[iOn]!];
          if (!hop(thm, join(cur), join(nxt), hyp)) return null;
          cur = nxt;
          path.push(join(cur));
        } else if (iOn > iIn) {
          const nxt = cur.slice();
          [nxt[iOn - 1], nxt[iOn]] = [nxt[iOn]!, nxt[iOn - 1]!];
          if (!hop(thm, join(cur), join(nxt), hyp)) return null;
          cur = nxt;
          path.push(join(cur));
        } else return null;
      }
    }
    const iIn = cur.findIndex((x) => kk(x) === kk(from));
    const iOn = cur.findIndex((x) => kk(x) === kk('i \\On'));
    if (iOn + 1 !== iIn) return null;
    const nxt = cur.slice();
    nxt[iOn] = to;
    nxt[iIn] = 'i \\On';
    if (!hop(thm, join(cur), join(nxt), hyp)) return null;
    cur = nxt;
    path.push(join(cur));
  }

  const rest = bubbleReorder(thm, join(cur), R, hyp);
  if (!rest) return null;
  return [...path, ...rest.slice(1)];
}

/** Try insert atoms one-at-a-time then reorder. */
function insertThenReorder(thm: number, L: string, R: string, hyp: Hyp): string[] | null {
  const A = split(L);
  const B = split(R);
  const ca = new Map<string, number>();
  const cb = new Map<string, number>();
  const rep = new Map<string, string>();
  A.forEach((x) => {
    ca.set(kk(x), (ca.get(kk(x)) ?? 0) + 1);
    rep.set(kk(x), x);
  });
  B.forEach((x) => {
    cb.set(kk(x), (cb.get(kk(x)) ?? 0) + 1);
    rep.set(kk(x), x);
  });
  const toIns: string[] = [];
  for (const [k, n] of cb) for (let i = 0; i < n - (ca.get(k) ?? 0); i++) toIns.push(k);
  const toDel: string[] = [];
  for (const [k, n] of ca) for (let i = 0; i < n - (cb.get(k) ?? 0); i++) toDel.push(k);
  if (!toIns.length && !toDel.length) return bubbleReorder(thm, L, R, hyp);

  let cur = A.slice();
  const path = [join(cur)];

  // deletes first
  for (const k of toDel) {
    const i = cur.findIndex((x) => kk(x) === k);
    if (i < 0) return null;
    const nxt = [...cur.slice(0, i), ...cur.slice(i + 1)];
    if (!hop(thm, join(cur), join(nxt), hyp)) return null;
    cur = nxt;
    path.push(join(cur));
  }
  // inserts at goal-ish positions
  for (const k of toIns) {
    const atom = rep.get(k)!;
    const goalIdx = B.findIndex((x) => kk(x) === k);
    let placed = false;
    for (const pos of [Math.min(goalIdx, cur.length), cur.length, 0, Math.floor(cur.length / 2)]) {
      if (pos < 0 || pos > cur.length) continue;
      const nxt = cur.slice();
      nxt.splice(pos, 0, atom);
      if (!hop(thm, join(cur), join(nxt), hyp)) continue;
      cur = nxt;
      path.push(join(cur));
      placed = true;
      break;
    }
    // create-next-prev pair
    if (!placed && (k.endsWith('\\On') || k.endsWith('\\Op'))) {
      const v = atom.split(' ')[0]!;
      const on = `${v} \\On`;
      const op = `${v} \\Op`;
      if (toIns.includes(kk(on)) && toIns.includes(kk(op)) && k === kk(on)) {
        const nxt = cur.slice();
        nxt.push(on, op);
        if (hop(thm, join(cur), join(nxt), hyp)) {
          cur = nxt;
          path.push(join(cur));
          // mark op as done by removing from conceptual list - handled by loop skip if already present
          placed = true;
        }
      }
    }
    if (!placed) return null;
  }
  const rest = bubbleReorder(thm, join(cur), R, hyp);
  if (!rest) return null;
  return [...path, ...rest.slice(1)];
}

function solveOne(thm: number, L: string, R: string, hyp: Hyp): string[] | null {
  if (hop(thm, L, R, hyp)) return [L, R];
  return (
    bubbleReorder(thm, L, R, hyp) ||
    inPsPnViaOn(thm, L, R, hyp) ||
    insertThenReorder(thm, L, R, hyp)
  );
}

function run(thm: number, part: 'base' | 'then' | 'flat') {
  const steps = stepsFor(thm, part === 'flat' ? 'flat' : part);
  const hyp = part === 'then' ? hypFor(thm) : null;
  console.log(`\n=== thm ${thm} ${part} ===`);
  const results: Array<{ i: number; mids: string[]; unsolved?: boolean }> = [];
  for (let i = 0; i < steps.length - 1; i++) {
    if (hop(thm, steps[i]!, steps[i + 1]!, hyp)) continue;
    const sol = solveOne(thm, steps[i]!, steps[i + 1]!, hyp);
    if (!sol || !check(thm, sol, hyp)) {
      console.log(`FAIL ${i}->${i + 1} UNSOLVED`);
      results.push({ i, mids: [], unsolved: true });
      continue;
    }
    const mids = sol.slice(1, -1).map(fp);
    console.log(`FAIL ${i}->${i + 1} solved mids=${mids.length}`);
    results.push({ i, mids });
  }
  fs.writeFileSync(`out/ch27-${thm}-${part}-guided.json`, JSON.stringify(results, null, 2));
  console.log(
    `wrote guided solved=${results.filter((r) => !r.unsolved).length} unsolved=${results.filter((r) => r.unsolved).length}`
  );
}

fs.mkdirSync('out', { recursive: true });
const arg = process.argv[2];
for (const [thm, part] of [
  [65, 'base'],
  [65, 'then'],
  [69, 'then'],
  [70, 'flat'],
  [64, 'base'],
  [64, 'then'],
  [63, 'base'],
  [63, 'then'],
] as const) {
  if (arg && arg !== String(thm)) continue;
  run(thm, part);
}
