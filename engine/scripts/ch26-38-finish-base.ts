/**
 * Clear remaining thm38 base fails by inserting mid-paths into induction-display.
 */
import fs from 'fs';
import { just, stepsFor, fingerprint, ensure, dumpFails } from './ch26-lab';

function hop(a: string, b: string) {
  const j = just(38, a, b, null);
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

const steps = stepsFor(38, 'base');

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
      const A = split(cur), B = split(R);
      for (let i = 0; i < Math.max(A.length, B.length); i++) {
        if (kk(A[i] ?? '') !== kk(B[i] ?? '')) console.log('  diff', i, A[i], '|', B[i]);
      }
      throw new Error('final');
    }
    path.push(fp(R));
  }
  // path includes R as last; mids are everything before R
  if (fp(path[path.length - 1]!) === fp(R)) return path.slice(0, -1);
  return path;
}

/** Adjacent IndependentItemReorder bubbles toward target order among shared multiset. */
function bubbleToward(go: (n: string, lab: string) => void, cur: () => string, target: string, max = 40) {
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
      const p0 = pos.get(k0)?.[u0];
      const p1 = pos.get(k1)?.[u1];
      used.set(k0, u0 + 1);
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
  const onlyA = A.filter((x) => !B.some((y) => kk(y) === kk(x)));
  const onlyB = B.filter((x) => !A.some((y) => kk(y) === kk(x)));
  // crude multiset only
  const ca = new Map<string, number>(), cb = new Map<string, number>();
  A.forEach((x) => ca.set(kk(x), (ca.get(kk(x)) ?? 0) + 1));
  B.forEach((x) => cb.set(kk(x), (cb.get(kk(x)) ?? 0) + 1));
  const drop: string[] = [];
  const add: string[] = [];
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

  // Case: nPu transfer r→n (ops-rel-6) for both r1 and r2
  if (
    drop.includes('r_1\\nPu') &&
    drop.includes('r_2\\nPu') &&
    add.includes('n_1\\nPu') &&
    add.includes('n_2\\nPu')
  ) {
    mids = buildPath(f.L, f.R, (go, cur) => {
      for (const [r, n] of [
        ['r_1', 'n_1'],
        ['r_2', 'n_2'],
      ] as const) {
        {
          const a = split(cur());
          const iNpu = find(a, `${r} \\nPu`);
          const iOc = find(a, `${r} \\Oc ${n}`);
          if (iOc !== iNpu + 1) {
            const [item] = a.splice(iNpu, 1);
            a.splice(find(a, `${r} \\Oc ${n}`), 0, item!);
            go(join(a), `move ${r} nPu before Oc`);
          }
        }
        {
          const a = split(cur());
          a.splice(find(a, `${r} \\nPu`), 1);
          a.splice(find(a, `${r} \\Oc ${n}`) + 1, 0, `${n} \\nPu`);
          go(join(a), `ops6 ${r}`);
        }
      }
      bubbleToward(go, cur, f.R);
    });
  }
  // Case: Pu transfer n→r (ops-rel-5 rev)
  // Path: bubble nPu before On; f6 Cpo past Oc; derived nPu past Cpo;
  //       ops5; f6 Cpo before Oc → rPu, Cpo, Oc, On
  else if (
    drop.includes('n_1\\Pu') &&
    drop.includes('n_2\\Pu') &&
    add.includes('r_1\\Pu') &&
    add.includes('r_2\\Pu')
  ) {
    mids = buildPath(f.L, f.R, (go, cur) => {
      for (const [r, n] of [
        ['r_1', 'n_1'],
        ['r_2', 'n_2'],
      ] as const) {
        {
          const a = split(cur());
          const iOn = find(a, `${n} \\On`);
          const iPu = find(a, `${n} \\Pu`);
          if (iPu === iOn + 1) {
            [a[iOn], a[iPu]] = [a[iPu]!, a[iOn]!];
            go(join(a), `bubble ${n} Pu before On`);
          }
        }
        {
          const a = split(cur());
          const iC = find(a, `Cpo(${r})`);
          const iOc = find(a, `${r} \\Oc ${n}`);
          if (iC + 1 === iOc) {
            [a[iC], a[iOc]] = [a[iOc]!, a[iC]!];
            go(join(a), `f6 ${r} Cpo past Oc`);
          }
        }
        {
          const a = split(cur());
          const iC = find(a, `Cpo(${r})`);
          const iPu = find(a, `${n} \\Pu`);
          if (iPu === iC + 1) {
            [a[iC], a[iPu]] = [a[iPu]!, a[iC]!];
            go(join(a), `derived ${n} Pu past Cpo`);
          }
        }
        {
          const a = split(cur());
          const iOc = find(a, `${r} \\Oc ${n}`);
          const iPu = find(a, `${n} \\Pu`);
          if (iPu !== iOc + 1) throw new Error(`${n} Pu not after Oc`);
          a.splice(iPu, 1);
          a.splice(find(a, `${r} \\Oc ${n}`), 0, `${r} \\Pu`);
          go(join(a), `ops5rev ${r}`);
        }
        {
          const a = split(cur());
          // rPu, Oc, Cpo, On → rPu, Cpo, Oc, On
          const iOc = find(a, `${r} \\Oc ${n}`);
          const iC = find(a, `Cpo(${r})`);
          if (iOc + 1 === iC) {
            [a[iOc], a[iC]] = [a[iC]!, a[iOc]!];
            go(join(a), `f6 ${r} Cpo before Oc`);
          }
        }
      }
      bubbleToward(go, cur, f.R);
    });
  }
  // Case: drop On atoms via release-next (On beside Os)
  else if (drop.includes('n_1\\On') && drop.includes('n_2\\On') && add.length === 0) {
    mids = buildPath(f.L, f.R, (go, cur) => {
      for (const n of ['n_1', 'n_2'] as const) {
        let guard = 0;
        while (guard++ < 20) {
          const a = split(cur());
          const iOn = find(a, `${n} \\On`);
          const iOs = find(a, `${n} \\Os`);
          if (iOn + 1 === iOs) break;
          if (iOn > iOs) throw new Error(`${n} On after Os`);
          [a[iOn], a[iOn + 1]] = [a[iOn + 1]!, a[iOn]!];
          go(join(a), `bubble ${n} On right ${guard}`);
        }
        {
          const a = split(cur());
          a.splice(find(a, `${n} \\On`), 1);
          go(join(a), `release-next ${n}`);
        }
      }
      bubbleToward(go, cur, f.R);
    });
  }
  // Case: end Cpo transfer r→r10/r20 (f5 needs Ps immediately before Cpo;
  // if Pc present, 196-rev first; then bubble Cpo beside Ps; f5; 196 back)
  else if (
    (drop.includes('Cpo(r_1)') || drop.includes('r_1\\Psr_10')) &&
    (add.includes('Cpo(r_10)') || add.includes('r_1\\Pcr_10'))
  ) {
    mids = buildPath(f.L, f.R, (go, cur) => {
      for (const [r, rt] of [
        ['r_1', 'r_10'],
        ['r_2', 'r_20'],
      ] as const) {
        if (split(cur()).some((x) => kk(x) === `${r}\\Pc${rt}`)) {
          const a = split(cur());
          a[find(a, `${r} \\Pc ${rt}`)] = `${r} \\Ps ${rt}`;
          go(join(a), `196rev ${r}`);
        }
        {
          let guard = 0;
          while (guard++ < 20) {
            const a = split(cur());
            const iPs = find(a, `${r} \\Ps ${rt}`);
            const iC = find(a, `Cpo(${r})`);
            if (iC === iPs + 1) break;
            if (iC > iPs) {
              [a[iC - 1], a[iC]] = [a[iC]!, a[iC - 1]!];
              go(join(a), `bubble Cpo(${r}) left ${guard}`);
            } else {
              [a[iC], a[iC + 1]] = [a[iC + 1]!, a[iC]!];
              go(join(a), `bubble Cpo(${r}) right ${guard}`);
            }
          }
        }
        {
          const a = split(cur());
          a[find(a, `Cpo(${r})`)] = `Cpo(${rt})`;
          go(join(a), `f5 ${r}`);
        }
        if (split(cur()).some((x) => kk(x) === `${r}\\Ps${rt}`)) {
          const a = split(cur());
          a[find(a, `${r} \\Ps ${rt}`)] = `${r} \\Pc ${rt}`;
          go(join(a), `196 ${r}`);
        }
      }
      bubbleToward(go, cur, f.R, 60);
    });
  }
  // Pure reorder
  else if (drop.length === 0 && add.length === 0) {
    mids = buildPath(f.L, f.R, (go, cur) => bubbleToward(go, cur, f.R, 60));
  } else {
    // Generic: try bubble then one-atom add/drop guesses
    console.log('  generic attempt');
    mids = buildPath(f.L, f.R, (go, cur) => {
      // Try one-atom changes matching residual
      for (const d of drop) {
        // find original token
        const a0 = split(cur());
        const tok = a0.find((x) => kk(x) === d);
        if (!tok) continue;
        const a = a0.slice();
        a.splice(find(a, tok), 1);
        const next = join(a);
        if (hop(cur(), next)) go(next, `drop ${d}`);
      }
      for (const ad of add) {
        // can't invent position easily — skip
        void ad;
      }
      bubbleToward(go, cur, f.R, 60);
    });
  }

  console.log('  mids', mids.length);
  insertAt.push({ i: f.i, mids });
}

// Apply inserts high-to-low index
const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8'));
const key = Object.keys(ind.proofs).find((k: string) => k.startsWith('Function_Cpo::38::'))!;
let base: string[] = ind.proofs[key][0].base.map((s: string) => fp(s));

for (const { i, mids } of insertAt.sort((a, b) => b.i - a.i)) {
  console.log('insert', mids.length, 'at', i);
  base.splice(i + 1, 0, ...mids);
}

ind.proofs[key][0].base = base;
fs.writeFileSync('public/induction-display.json', JSON.stringify(ind, null, 2));
console.log('\n=== dumpFails base ===');
dumpFails(38, 'base');
