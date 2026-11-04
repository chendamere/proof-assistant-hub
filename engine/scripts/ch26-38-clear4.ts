/**
 * Clear the 4 remaining thm38 base fails; splice into TeX premise 1; re-extract.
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

function bubbleToTarget(start: string, target: string, max = 40): string[] {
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
          cur = next;
          path.push(fp(cur));
          swapped = true;
          break;
        }
      }
      used.set(k0, u0 + 1);
    }
    if (!swapped) {
      if (hop(cur, target)) {
        path.push(fp(target));
        cur = target;
      }
      break;
    }
  }
  if (fp(cur) !== fp(target)) throw new Error('bubble stuck\n' + fp(cur) + '\n' + fp(target));
  return path;
}

const steps = stepsFor(38, 'base');
const mids: Record<number, string[]> = {};

function build(
  Li: number,
  Ri: number,
  fn: (go: (n: string, lab: string) => void, cur: () => string) => void
): string[] {
  let cur = steps[Li]!;
  const path: string[] = [];
  const go = (next: string, lab: string) => {
    const j = hop(cur, next);
    console.log(` ${Li} ${lab}: ${j ?? 'FAIL'}`);
    if (!j) {
      console.log('  L', fp(cur));
      console.log('  R', fp(next));
      throw new Error(`${Li} ${lab}`);
    }
    cur = next;
    path.push(fp(cur));
  };
  fn(go, () => cur);
  if (fp(cur) !== fp(steps[Ri]!)) {
    const j = hop(cur, steps[Ri]!);
    console.log(` ${Li} final: ${j ?? 'FAIL'}`);
    if (j) path.push(fp(steps[Ri]!));
    else {
      const bub = bubbleToTarget(cur, steps[Ri]!);
      console.log(` ${Li} bubbled ${bub.length}`);
      path.push(...bub);
    }
  }
  return fp(path[path.length - 1]!) === fp(steps[Ri]!) ? path.slice(0, -1) : path;
}

// ---- 45: f6 + bubble + ops5rev + f6 back ----
console.log('\n=== 45 ===');
mids[45] = build(45, 46, (go, cur) => {
  for (const [r, n] of [
    ['r_1', 'n_1'],
    ['r_2', 'n_2'],
  ] as const) {
    {
      const a = split(cur());
      const iC = find(a, `Cpo(${r})`);
      const iOc = find(a, `${r} \\Oc ${n}`);
      if (iOc === iC + 1) {
        [a[iC], a[iOc]] = [a[iOc]!, a[iC]!];
        go(join(a), `f6 ${r}`);
      }
    }
    {
      let guard = 0;
      while (guard++ < 8) {
        const a = split(cur());
        const iOc = find(a, `${r} \\Oc ${n}`);
        const iPu = find(a, `${n} \\Pu`);
        if (iPu === iOc + 1) break;
        [a[iPu - 1], a[iPu]] = [a[iPu]!, a[iPu - 1]!];
        go(join(a), `bubble ${n} ${guard}`);
      }
    }
    {
      const a = split(cur());
      const iOc = find(a, `${r} \\Oc ${n}`);
      const iPu = find(a, `${n} \\Pu`);
      a.splice(iPu, 1);
      a.splice(iOc, 0, `${r} \\Pu`);
      go(join(a), `ops5rev ${r}`);
    }
  }
});
console.log('45 mids', mids[45].length);

// ---- 53: ops6 ----
console.log('\n=== 53 ===');
mids[53] = build(53, 54, (go, cur) => {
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
        go(join(a), `move ${r}`);
      }
    }
    {
      const a = split(cur());
      a.splice(find(a, `${r} \\nPu`), 1);
      a.splice(find(a, `${r} \\Oc ${n}`) + 1, 0, `${n} \\nPu`);
      go(join(a), `ops6 ${r}`);
    }
  }
});
console.log('53 mids', mids[53].length);

// ---- 58: drop On ----
console.log('\n=== 58 ===');
{
  const L = steps[58]!;
  const R = steps[59]!;
  console.log('L', fp(L));
  console.log('R', fp(R));
  console.log(
    'L-R',
    split(L)
      .map(kk)
      .filter((x) => !split(R).some((y) => kk(y) === x))
  );
  console.log(
    'R-L',
    split(R)
      .map(kk)
      .filter((x) => !split(L).some((y) => kk(y) === x))
  );
  // Probe reverse-create of On: need Op. Path11 created On via Os->On,Op,Os then drop Op.
  // Reverse: add Op, then On,Op,Os -> Os, then... but we don't have Os next to n.
  // Actually looking at later TeX - they drop On early then never reverse-create.
  // Maybe the TeX path is wrong and we should KEEP On until reverse create at end.
  // Simpler: replace steps 58..end-of-Oc region with a correct reverse-create path.
  // For now try: reverse create-copy of On individually.

  // create-next-prev style reverse for On?
  const probes = [
    ['n1 On -> n1 Op, n1 On?', (() => {
      const a = split(L);
      a.splice(find(a, 'n_1 \\On') + 1, 0, 'n_1 \\Op');
      return join(a);
    })()],
    ['add Op before On', (() => {
      const a = split(L);
      a.splice(find(a, 'n_1 \\On'), 0, 'n_1 \\Op');
      return join(a);
    })()],
    ['n On, n Os reverse?', (() => {
      // do we have Os? yes at end
      return null as unknown as string;
    })()],
  ] as [string, string][];

  for (const [lab, next] of [
    [
      'add n1 Op after On',
      (() => {
        const a = split(L);
        a.splice(find(a, 'n_1 \\On') + 1, 0, 'n_1 \\Op');
        return join(a);
      })(),
    ],
    [
      'add n1 Op before On',
      (() => {
        const a = split(L);
        a.splice(find(a, 'n_1 \\On'), 0, 'n_1 \\Op');
        return join(a);
      })(),
    ],
    [
      'On+Os adjacent reverse create',
      (() => {
        // move n1 On next to n1 Os
        const a = split(L);
        const [on] = a.splice(find(a, 'n_1 \\On'), 1);
        a.splice(find(a, 'n_1 \\Os'), 0, on!);
        return join(a);
      })(),
    ],
  ] as [string, string][]) {
    console.log(lab, hop(L, next));
  }

  // Try reverse of create: n On, n Op, n Os -> n Os
  {
    let cur = L;
    const a = split(cur);
    // insert Op after each On, move near Os, reverse
    a.splice(find(a, 'n_1 \\On') + 1, 0, 'n_1 \\Op');
    const n1 = join(a);
    console.log('ins Op n1', hop(cur, n1));
  }
}

// ---- 79: Cpo ----
console.log('\n=== 79 ===');
{
  for (let i = 70; i < steps.length; i++) {
    const s = steps[i]!;
    const pivot =
      s.includes('r_1 \\Ps r_10') &&
      s.includes('r_2 \\Ps r_20') &&
      (s.match(/r_1 \\Pu/g) || []).length >= 1 &&
      (s.match(/r_2 \\Pu/g) || []).length >= 1 &&
      s.includes('Cpo(r_1)') &&
      s.includes('Cpo(r_2)');
    if (pivot) console.log('pivot', i, fp(s));
  }
  console.log('79', fp(steps[79]!));
  console.log('80', fp(steps[80]!));
}
