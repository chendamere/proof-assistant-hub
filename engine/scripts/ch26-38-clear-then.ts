/**
 * Clear thm38 then fails with hyp; write premise-2 TeX fragment.
 */
import fs from 'fs';
import { just, stepsFor, fingerprint, ensure, hypFor, dumpFails } from './ch26-lab';

const hyp = hypFor(38);
function hop(a: string, b: string) {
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
  if (i < 0) throw new Error('missing ' + tok + '\n' + fp(join(a)));
  return i;
}

function bubbleToTarget(start: string, target: string, max = 100): string[] {
  let cur = fp(start);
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
      const k0 = kk(A[i]!);
      const k1 = kk(A[i + 1]!);
      const u0 = used.get(k0) ?? 0;
      const u1 = used.get(k1) ?? 0;
      const p0 = pos.get(k0)?.[u0];
      const p1 = pos.get(k1)?.[u1];
      if (p0 != null && p1 != null && p0 > p1) {
        const n = A.slice();
        [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
        const next = join(n);
        if (hop(cur, next)) {
          cur = fp(next);
          path.push(cur);
          swapped = true;
          break;
        }
      }
      used.set(k0, u0 + 1);
    }
    if (!swapped) {
      if (hop(cur, target)) {
        path.push(fp(target));
        cur = fp(target);
      }
      break;
    }
  }
  if (fp(cur) !== fp(target)) throw new Error('bubble stuck\n' + fp(cur) + '\n' + fp(target));
  return path;
}

function failsOf(path: string[]): number[] {
  const out: number[] = [];
  for (let i = 0; i < path.length - 1; i++) {
    if (!hop(path[i]!, path[i + 1]!)) out.push(i);
  }
  return out;
}

function buildFrom(
  L: string,
  R: string,
  fn: (go: (n: string, lab: string) => void, cur: () => string) => void
): string[] {
  let cur = L;
  const path: string[] = [];
  const go = (next: string, lab: string) => {
    const j = hop(cur, next);
    console.log(`  ${lab}: ${j ?? 'FAIL'}`);
    if (!j) {
      console.log('   L', fp(cur));
      console.log('   R', fp(next));
      throw new Error(lab);
    }
    cur = fp(next);
    path.push(cur);
  };
  fn(go, () => cur);
  if (fp(cur) !== fp(R)) {
    if (hop(cur, R)) path.push(fp(R));
    else path.push(...bubbleToTarget(cur, R));
  }
  return fp(path[path.length - 1]!) === fp(R) ? path.slice(0, -1) : path;
}

function diff(L: string, R: string) {
  const count = (arr: string[]) => {
    const m = new Map<string, number>();
    for (const x of arr) m.set(x, (m.get(x) ?? 0) + 1);
    return m;
  };
  const mL = count(split(L).map(kk));
  const mR = count(split(R).map(kk));
  const added: string[] = [];
  const removed: string[] = [];
  for (const [k, v] of mR) {
    const d = v - (mL.get(k) ?? 0);
    if (d > 0) for (let n = 0; n < d; n++) added.push(k);
  }
  for (const [k, v] of mL) {
    const d = v - (mR.get(k) ?? 0);
    if (d > 0) for (let n = 0; n < d; n++) removed.push(k);
  }
  return { added, removed };
}

let then = stepsFor(38, 'then').map(fp);
console.log('start', failsOf(then));

function applyAt(i: number, mids: string[]) {
  console.log(`insert ${mids.length} at ${i}`);
  then.splice(i + 1, 0, ...mids.map(fp));
}

function handleFail(i: number): boolean {
  const L = then[i]!;
  const R = then[i + 1]!;
  if (hop(L, R)) return false;
  const { added, removed } = diff(L, R);
  console.log(`\n## ${i} +[${added}] -[${removed}]`);

  // reorder
  if (!added.length && !removed.length) {
    applyAt(i, bubbleToTarget(L, R).slice(0, -1));
    return true;
  }

  // add nPs (derived works in-place)
  if (added.every((x) => x.includes('nPs')) && !removed.length) {
    const mids = buildFrom(L, R, (go, cur) => {
      for (const [r, r10] of [
        ['r_1', 'r_10'],
        ['r_2', 'r_20'],
      ] as const) {
        if (!added.includes(`${r}\\nPs${r10}`)) continue;
        const a = split(cur());
        // insert after Pc
        a.splice(find(a, `${r} \\Pc ${r10}`) + 1, 0, `${r} \\nPs ${r10}`);
        go(join(a), `nPs ${r}`);
      }
    });
    applyAt(i, mids);
    return true;
  }

  // dup Pne
  if (added.length === 1 && added[0] === 'r_1\\Pner_2' && !removed.length) {
    const mids = buildFrom(L, R, (go, cur) => {
      const a = split(cur());
      a.splice(find(a, 'r_1 \\Pne r_2') + 1, 0, 'r_1 \\Pne r_2');
      go(join(a), 'dup Pne');
    });
    applyAt(i, mids);
    return true;
  }

  // In Pn -> In Ps via On adjacency (next-order-35)
  if (removed.includes('\\In\\Pnr_1') && added.includes('\\In\\Psr_1')) {
    const mids = buildFrom(L, R, (go, cur) => {
      // need: r1 On, In Pn  -> In Ps, r1 On
      {
        let g = 0;
        while (g++ < 25) {
          const a = split(cur());
          const iIn = find(a, '\\In \\Pn r_1');
          const iOn = find(a, 'r_1 \\On');
          if (iOn + 1 === iIn) break;
          if (iIn < iOn) {
            [a[iIn], a[iIn + 1]] = [a[iIn + 1]!, a[iIn]!];
          } else if (iOn > iIn) {
            // move On left toward In? or In right toward after On
            [a[iIn - 1], a[iIn]] = [a[iIn]!, a[iIn - 1]!];
          } else {
            [a[iOn], a[iOn + 1]] = [a[iOn + 1]!, a[iOn]!];
          }
          go(join(a), `On before In ${g}`);
        }
      }
      {
        const a = split(cur());
        const iOn = find(a, 'r_1 \\On');
        const iIn = find(a, '\\In \\Pn r_1');
        if (iOn + 1 !== iIn) throw new Error('On not before In');
        a[iIn] = '\\In \\Ps r_1';
        [a[iOn], a[iIn]] = [a[iIn]!, a[iOn]!]; // result: In Ps, On
        go(join(a), 'Pn->Ps');
      }
    });
    applyAt(i, mids);
    return true;
  }

  // drop On+Op
  if (removed.includes('r_1\\On') && removed.includes('r_1\\Op') && !added.length) {
    const mids = buildFrom(L, R, (go, cur) => {
      for (const n of ['r_1', 'r_2'] as const) {
        {
          let g = 0;
          while (g++ < 20) {
            const a = split(cur());
            const iOn = find(a, `${n} \\On`);
            const iOp = find(a, `${n} \\Op`);
            if (iOp === iOn + 1) break;
            if (iOp > iOn) [a[iOp - 1], a[iOp]] = [a[iOp]!, a[iOp - 1]!];
            else [a[iOp], a[iOp + 1]] = [a[iOp + 1]!, a[iOp]!];
            go(join(a), `OnOp ${n} ${g}`);
          }
        }
        {
          const a = split(cur());
          const iOn = find(a, `${n} \\On`);
          a.splice(iOn, 2);
          go(join(a), `drop OnOp ${n}`);
        }
      }
    });
    applyAt(i, mids);
    return true;
  }

  // nPc restore: r2 nPc r10, r1 nPc r20 -> r2 nPc r1, r1 nPc r2 (+ keep r1 nPc r2)
  if (
    removed.includes('r_2\\nPcr_10') &&
    removed.includes('r_1\\nPcr_20') &&
    added.includes('r_2\\nPcr_1')
  ) {
    const mids = buildFrom(L, R, (go, cur) => {
      // 14: r2 nPc r10 -> r10 nPc r2
      {
        const a = split(cur());
        a[find(a, 'r_2 \\nPc r_10')] = 'r_10 \\nPc r_2';
        go(join(a), '14 swap r2/r10');
      }
      // 14: r1 nPc r20 -> r20 nPc r1
      {
        const a = split(cur());
        a[find(a, 'r_1 \\nPc r_20')] = 'r_20 \\nPc r_1';
        go(join(a), '14 swap r1/r20');
      }
      // 108rev: r20 nPc r1 -> r2 nPc r1 (need r2 Pc r20 adj?)
      {
        let g = 0;
        while (g++ < 15) {
          const a = split(cur());
          const iPc = find(a, 'r_2 \\Pc r_20');
          const iNpc = find(a, 'r_20 \\nPc r_1');
          if (Math.abs(iPc - iNpc) === 1) break;
          if (iNpc > iPc) [a[iNpc - 1], a[iNpc]] = [a[iNpc]!, a[iNpc - 1]!];
          else [a[iNpc], a[iNpc + 1]] = [a[iNpc + 1]!, a[iNpc]!];
          go(join(a), `adj r20nPc ${g}`);
        }
        const a = split(cur());
        a[find(a, 'r_20 \\nPc r_1')] = 'r_2 \\nPc r_1';
        go(join(a), '108rev r20->r2');
      }
      // 108rev: r10 nPc r2 -> r1 nPc r2
      {
        let g = 0;
        while (g++ < 15) {
          const a = split(cur());
          const iPc = find(a, 'r_1 \\Pc r_10');
          const iNpc = find(a, 'r_10 \\nPc r_2');
          if (Math.abs(iPc - iNpc) === 1) break;
          if (iNpc > iPc) [a[iNpc - 1], a[iNpc]] = [a[iNpc]!, a[iNpc - 1]!];
          else [a[iNpc], a[iNpc + 1]] = [a[iNpc + 1]!, a[iNpc]!];
          go(join(a), `adj r10nPc ${g}`);
        }
        const a = split(cur());
        a[find(a, 'r_10 \\nPc r_2')] = 'r_1 \\nPc r_2';
        go(join(a), '108rev r10->r1');
      }
    });
    applyAt(i, mids);
    return true;
  }

  // drop nPs
  if (
    removed.includes('r_1\\nPsr_10') &&
    removed.includes('r_2\\nPsr_20') &&
    !added.length
  ) {
    const mids = buildFrom(L, R, (go, cur) => {
      for (const [r, r10] of [
        ['r_1', 'r_10'],
        ['r_2', 'r_20'],
      ] as const) {
        const a = split(cur());
        a.splice(find(a, `${r} \\nPs ${r10}`), 1);
        go(join(a), `drop nPs ${r}`);
      }
    });
    applyAt(i, mids);
    return true;
  }

  // drop r2 nPc r1 + extra r1 nPc r2
  if (removed.includes('r_2\\nPcr_1') && removed.includes('r_1\\nPcr_2') && !added.length) {
    const mids = buildFrom(L, R, (go, cur) => {
      // 14: r2 nPc r1 -> r1 nPc r2
      {
        const a = split(cur());
        a[find(a, 'r_2 \\nPc r_1')] = 'r_1 \\nPc r_2';
        go(join(a), '14 r2nPc->r1nPc');
      }
      // 105 needs adjacent duplicates — bubble then drop until one remains
      {
        let g = 0;
        while (g++ < 20) {
          const a = split(cur());
          const idxs = a.map((x, i) => (kk(x) === 'r_1\\nPcr_2' ? i : -1)).filter((i) => i >= 0);
          if (idxs.length <= 1) break;
          // make first two adjacent
          if (idxs[1]! !== idxs[0]! + 1) {
            const i2 = idxs[1]!;
            [a[i2 - 1], a[i2]] = [a[i2]!, a[i2 - 1]!];
            go(join(a), `adj nPc ${g}`);
            continue;
          }
          a.splice(idxs[1]!, 1);
          go(join(a), `105 drop ${g}`);
        }
      }
    });
    applyAt(i, mids);
    return true;
  }

  console.log('UNHANDLED');
  console.log('L', L);
  console.log('R', R);
  return false;
}

for (let guard = 0; guard < 25; guard++) {
  const fails = failsOf(then);
  console.log(`\n**** ${guard} fails`, fails);
  if (!fails.length) break;
  let ok = false;
  for (const i of [...fails].reverse()) {
    try {
      if (handleFail(i)) {
        ok = true;
        break;
      }
    } catch (e) {
      console.log('err', i, e);
    }
  }
  if (!ok) {
    console.log('STUCK');
    break;
  }
}

{
  let n = 0;
  for (let i = 0; i < then.length - 1; i++) {
    if (!hop(then[i]!, then[i + 1]!)) {
      n++;
      console.log('FAIL', i, '\n L', then[i], '\n R', then[i + 1]);
    }
  }
  console.log(n === 0 ? 'THEN PATH OK' : `then path fails=${n}`);
}

const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8'));
const key = Object.keys(ind.proofs).find((k: string) => k.startsWith('Function_Cpo::38::'))!;
ind.proofs[key][0].then = then;
fs.writeFileSync('public/induction-display.json', JSON.stringify(ind, null, 2));
dumpFails(38, 'then');
dumpFails(38, 'base');

function toTexBody(s: string): string {
  return s
    .replace(/^,/, '')
    .replace(/,$/, '')
    .replace(/\br_10\b/g, 'r_{10}')
    .replace(/\br_20\b/g, 'r_{20}');
}
fs.writeFileSync(
  'out/ch26-38-then-premise2.tex',
  then
    .map((s, i) => {
      const body = toTexBody(s);
      return i === 0 ? `,${body},\\\\` : `\\Rq,${body},\\\\`;
    })
    .join('\n') + '\n'
);
console.log('wrote then', then.length);
