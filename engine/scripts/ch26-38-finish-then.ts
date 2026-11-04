/**
 * Clear remaining thm38 then fails by inserting mid-paths into induction-display.
 */
import fs from 'fs';
import { just, stepsFor, fingerprint, ensure, dumpFails, hypFor } from './ch26-lab';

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

function bubbleToward(go: (n: string, lab: string) => void, cur: () => string, target: string, max = 60) {
  let guard = 0;
  while (fp(cur()) !== fp(target) && guard++ < max) {
    const A = split(cur());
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
      used.set(k0, u0 + 1);
      const p0 = pos.get(k0)?.[u0];
      const p1 = pos.get(k1)?.[u1];
      if (p0 != null && p1 != null && p0 > p1) {
        const n = A.slice();
        [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
        const next = join(n);
        if (!hop(cur(), next)) continue;
        go(next, `swap ${i}`);
        swapped = true;
        break;
      }
    }
    if (!swapped) break;
  }
}

function buildPath(L: string, R: string, fn: (go: (n: string, lab: string) => void, cur: () => string) => void): string[] {
  let cur = L;
  const path: string[] = [];
  const go = (next: string, lab: string) => {
    const j = hop(cur, next);
    console.log(`  ${lab}: ${j ?? 'FAIL'}`);
    if (!j) {
      console.log('  L', fp(cur));
      console.log('  R', fp(next));
      throw new Error(lab);
    }
    cur = next;
    path.push(fp(cur));
  };
  fn(go, () => cur);
  if (fp(cur) !== fp(R)) {
    const j = hop(cur, R);
    console.log(`  final: ${j ?? 'FAIL'}`);
    if (!j) {
      console.log('  cur', fp(cur));
      console.log('  tgt', fp(R));
      throw new Error('final');
    }
    path.push(fp(R));
  }
  if (fp(path[path.length - 1]!) === fp(R)) return path.slice(0, -1);
  return path;
}

const steps = stepsFor(38, 'then');
const fails: { i: number; L: string; R: string }[] = [];
for (let i = 0; i + 1 < steps.length; i++) {
  if (!hop(steps[i]!, steps[i + 1]!)) fails.push({ i, L: steps[i]!, R: steps[i + 1]! });
}
console.log('fails', fails.map((f) => f.i));

const insertAt: { i: number; mids: string[] }[] = [];

for (const f of fails) {
  console.log('\n=== build', f.i, '===');
  const A = split(f.L);
  const B = split(f.R);
  const ca = new Map<string, number>(), cb = new Map<string, number>();
  A.forEach((x) => ca.set(kk(x), (ca.get(kk(x)) ?? 0) + 1));
  B.forEach((x) => cb.set(kk(x), (cb.get(kk(x)) ?? 0) + 1));
  const drop: string[] = [], add: string[] = [];
  for (const [k, n] of ca) {
    const d = n - (cb.get(k) ?? 0);
    for (let t = 0; t < d; t++) drop.push(k);
  }
  for (const [k, n] of cb) {
    const d = n - (ca.get(k) ?? 0);
    for (let t = 0; t < d; t++) add.push(k);
  }
  console.log('  drop', drop, 'add', add);

  let mids: string[] = [];

  if (add.includes('r_1\\nPsr_10') && add.includes('r_2\\nPsr_20')) {
    mids = buildPath(f.L, f.R, (go, cur) => {
      for (const [r, rt] of [
        ['r_1', 'r_10'],
        ['r_2', 'r_20'],
      ] as const) {
        const a = split(cur());
        const iPu = find(a, `${rt} \\Pu`);
        a.splice(iPu + 1, 0, `${r} \\nPs ${rt}`);
        go(join(a), `add ${r} nPs`);
      }
      bubbleToward(go, cur, f.R);
    });
  } else if (drop.includes('r_1\\nPsr_10') && drop.includes('r_2\\nPsr_20') && add.length === 0) {
    mids = buildPath(f.L, f.R, (go, cur) => {
      for (const [r, rt] of [
        ['r_1', 'r_10'],
        ['r_2', 'r_20'],
      ] as const) {
        const a = split(cur());
        a.splice(find(a, `${r} \\nPs ${rt}`), 1);
        go(join(a), `drop ${r} nPs`);
      }
      bubbleToward(go, cur, f.R);
    });
  } else if (add.includes('r_1\\Pner_2') && drop.length === 0) {
    mids = buildPath(f.L, f.R, (go, cur) => {
      const a = split(cur());
      const i = find(a, 'r_1 \\Pne r_2');
      a.splice(i + 1, 0, 'r_1 \\Pne r_2');
      go(join(a), 'dup Pne');
      bubbleToward(go, cur, f.R);
    });
  } else if (
    (drop.includes('r_1\\On') || drop.includes('r_1\\Op')) &&
    add.length === 0
  ) {
    mids = buildPath(f.L, f.R, (go, cur) => {
      for (const r of ['r_1', 'r_2'] as const) {
        // Ensure On, Op adjacent then create-next-prev reverse
        let guard = 0;
        while (guard++ < 15) {
          const a = split(cur());
          const iOn = a.findIndex((x) => kk(x) === `${r}\\On`);
          const iOp = a.findIndex((x) => kk(x) === `${r}\\Op`);
          if (iOn < 0 && iOp < 0) break;
          if (iOn >= 0 && iOp >= 0 && Math.abs(iOn - iOp) === 1) break;
          if (iOn >= 0 && iOp >= 0) {
            if (iOn < iOp) {
              [a[iOn], a[iOn + 1]] = [a[iOn + 1]!, a[iOn]!];
            } else {
              [a[iOp], a[iOp + 1]] = [a[iOp + 1]!, a[iOp]!];
            }
            go(join(a), `bubble ${r} On/Op`);
            continue;
          }
          break;
        }
        {
          const a = split(cur());
          const iOn = a.findIndex((x) => kk(x) === `${r}\\On`);
          const iOp = a.findIndex((x) => kk(x) === `${r}\\Op`);
          if (iOn >= 0 && iOp >= 0) {
            const lo = Math.min(iOn, iOp);
            a.splice(lo, 2);
            go(join(a), `cnp drop ${r} On Op`);
          }
        }
      }
      bubbleToward(go, cur, f.R);
    });
  } else if (drop.includes('\\In\\Pnr_1') && add.includes('\\In\\Psr_1')) {
    // nsiin: i On, In Pn i  <=>  In Ps i, i On
    mids = buildPath(f.L, f.R, (go, cur) => {
      let guard = 0;
      while (guard++ < 20) {
        const a = split(cur());
        const iOn = find(a, 'r_1 \\On');
        const iIn = find(a, '\\In \\Pn r_1');
        if (iOn + 1 === iIn) break;
        if (iIn > iOn) {
          [a[iIn - 1], a[iIn]] = [a[iIn]!, a[iIn - 1]!];
          go(join(a), `bubble In Pn left ${guard}`);
        } else {
          [a[iIn], a[iIn + 1]] = [a[iIn + 1]!, a[iIn]!];
          go(join(a), `bubble In Pn right ${guard}`);
        }
      }
      {
        const a = split(cur());
        const iOn = find(a, 'r_1 \\On');
        const iIn = find(a, '\\In \\Pn r_1');
        if (iOn + 1 !== iIn) throw new Error('In Pn not after On');
        a[iOn] = '\\In \\Ps r_1';
        a[iIn] = 'r_1 \\On';
        go(join(a), 'nsiin Pn->Ps');
      }
      bubbleToward(go, cur, f.R, 80);
    });
  } else if (drop.length === 0 && add.length === 0) {
    mids = buildPath(f.L, f.R, (go, cur) => bubbleToward(go, cur, f.R, 80));
  } else if (
    drop.includes('r_2\\nPcr_10') &&
    drop.includes('r_1\\nPcr_20') &&
    add.includes('r_2\\nPcr_1') &&
    add.includes('r_1\\nPcr_2')
  ) {
    // nPc-sym + connectivity-108: i Pc j, j nPc m => i nPc m
    mids = buildPath(f.L, f.R, (go, cur) => {
      {
        const a = split(cur());
        a[find(a, 'r_1 \\nPc r_20')] = 'r_20 \\nPc r_1';
        go(join(a), 'sym nPc r1/r20');
      }
      {
        const a = split(cur());
        a[find(a, 'r_20 \\nPc r_1')] = 'r_2 \\nPc r_1';
        go(join(a), '108 r2 Pc r20');
      }
      {
        const a = split(cur());
        a[find(a, 'r_2 \\nPc r_10')] = 'r_10 \\nPc r_2';
        go(join(a), 'sym nPc r2/r10');
      }
      {
        const a = split(cur());
        a[find(a, 'r_10 \\nPc r_2')] = 'r_1 \\nPc r_2';
        go(join(a), '108 r1 Pc r10');
      }
      bubbleToward(go, cur, f.R);
    });
  } else if (
    drop.includes('r_2\\nPcr_1') &&
    drop.includes('r_1\\nPcr_2') &&
    add.length === 0
  ) {
    // Undup duplex r1 nPc r2 (105); sym r2 nPc r1 → r1 nPc r2; bubble adjacent; undup again
    mids = buildPath(f.L, f.R, (go, cur) => {
      {
        const a = split(cur());
        const idxs = a.map((x, i) => (kk(x) === 'r_1\\nPcr_2' ? i : -1)).filter((i) => i >= 0);
        a.splice(idxs[1]!, 1);
        go(join(a), 'undup r1 nPc r2');
      }
      {
        const a = split(cur());
        a[find(a, 'r_2 \\nPc r_1')] = 'r_1 \\nPc r_2';
        go(join(a), 'sym r2 nPc r1');
      }
      {
        let guard = 0;
        while (guard++ < 15) {
          const a = split(cur());
          const idxs = a.map((x, i) => (kk(x) === 'r_1\\nPcr_2' ? i : -1)).filter((i) => i >= 0);
          if (idxs.length === 2 && idxs[1]! === idxs[0]! + 1) break;
          const i = idxs[1]!;
          [a[i - 1], a[i]] = [a[i]!, a[i - 1]!];
          go(join(a), `bubble nPc adj ${guard}`);
        }
      }
      {
        const a = split(cur());
        const idxs = a.map((x, i) => (kk(x) === 'r_1\\nPcr_2' ? i : -1)).filter((i) => i >= 0);
        a.splice(idxs[1]!, 1);
        go(join(a), 'undup again');
      }
      bubbleToward(go, cur, f.R);
    });
  } else {
    console.log('  UNKNOWN — trying generic one-atom');
    mids = buildPath(f.L, f.R, (go, cur) => {
      for (const d of drop) {
        const a = split(cur());
        const tok = a.find((x) => kk(x) === d);
        if (!tok) continue;
        a.splice(find(a, tok), 1);
        const next = join(a);
        if (hop(cur(), next)) go(next, `drop ${d}`);
      }
      bubbleToward(go, cur, f.R, 80);
    });
  }

  console.log('  mids', mids.length);
  insertAt.push({ i: f.i, mids });
}

const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8'));
const key = Object.keys(ind.proofs).find((k: string) => k.startsWith('Function_Cpo::38::'))!;
let thenSteps: string[] = ind.proofs[key][0].then.map((s: string) => fp(s));

for (const { i, mids } of insertAt.sort((a, b) => b.i - a.i)) {
  console.log('insert', mids.length, 'at', i);
  thenSteps.splice(i + 1, 0, ...mids);
}

ind.proofs[key][0].then = thenSteps;
fs.writeFileSync('public/induction-display.json', JSON.stringify(ind, null, 2));
console.log('\n=== dumpFails then ===');
dumpFails(38, 'then');
