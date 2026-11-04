/**
 * Clear all remaining thm38 base fails; write TeX premise 1; leave induction-display ready.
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

function bubbleToTarget(start: string, target: string, max = 50): string[] {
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

const steps0 = stepsFor(38, 'base').map(fp);
console.log('start fails:');
dumpFails(38, 'base');

let base = [...steps0];

function applyMidsAt(i: number, mids: string[]) {
  if (!mids.length) return;
  console.log(`insert ${mids.length} at ${i}`);
  base.splice(i + 1, 0, ...mids.map(fp));
}

function buildFrom(L: string, R: string, fn: (go: (n: string, lab: string) => void, cur: () => string) => void): string[] {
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

// Find current fail indices on `base`
function failsOf(path: string[]): number[] {
  const out: number[] = [];
  for (let i = 0; i < path.length - 1; i++) {
    if (!hop(path[i]!, path[i + 1]!)) out.push(i);
  }
  return out;
}

// ---- Fix ops5rev (n Pu -> r Pu) wherever it fails ----
{
  const fails = failsOf(base);
  console.log('\ncurrent fails', fails);
  for (const fi of [...fails].reverse()) {
    const L = base[fi]!;
    const R = base[fi + 1]!;
    const dA = split(L).map(kk);
    const dB = split(R).map(kk);
    const losingNpu = dA.includes('n_1\\Pu') && !dB.includes('n_1\\Pu') && dB.includes('r_1\\Pu');
    if (!losingNpu) continue;
    console.log('\n=== ops5rev at', fi, '===');
    const mids = buildFrom(L, R, (go, cur) => {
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
            if (iPu < 0 || iOc < 0) break;
            if (iPu === iOc + 1) break;
            [a[iPu - 1], a[iPu]] = [a[iPu]!, a[iPu - 1]!];
            go(join(a), `bubble ${n} ${guard}`);
          }
        }
        {
          const a = split(cur());
          const iOc = find(a, `${r} \\Oc ${n}`);
          const iPu = find(a, `${n} \\Pu`);
          if (iPu !== iOc + 1) throw new Error('not adj ops5');
          a.splice(iPu, 1);
          a.splice(iOc, 0, `${r} \\Pu`);
          go(join(a), `ops5rev ${r}`);
        }
      }
    });
    applyMidsAt(fi, mids);
  }
}

// ---- Fix ops6 (r nPu -> n nPu) ----
{
  const fails = failsOf(base);
  console.log('\nafter ops5 fails', fails);
  for (const fi of [...fails].reverse()) {
    const L = base[fi]!;
    const R = base[fi + 1]!;
    const hasRnpu = L.includes('r_1 \\nPu') && R.includes('n_1 \\nPu') && !R.includes('r_1 \\nPu');
    if (!hasRnpu) continue;
    console.log('\n=== ops6 at', fi, '===');
    const mids = buildFrom(L, R, (go, cur) => {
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
    applyMidsAt(fi, mids);
  }
}

// ---- Fix On drop via release-next ----
{
  const fails = failsOf(base);
  console.log('\nafter ops6 fails', fails);
  for (const fi of [...fails].reverse()) {
    const L = base[fi]!;
    const R = base[fi + 1]!;
    const onL = (L.match(/\\On/g) || []).length;
    const onR = (R.match(/\\On/g) || []).length;
    if (!(onL > 0 && onR === 0)) continue;
    console.log('\n=== On drop at', fi, '===');
    const mids = buildFrom(L, R, (go, cur) => {
      for (const n of ['n_1', 'n_2'] as const) {
        // bubble On right next to Os
        {
          let guard = 0;
          while (guard++ < 20) {
            const a = split(cur());
            const iOn = find(a, `${n} \\On`);
            const iOs = find(a, `${n} \\Os`);
            if (iOn + 1 === iOs) break;
            if (iOn > iOs) throw new Error('On after Os');
            [a[iOn], a[iOn + 1]] = [a[iOn + 1]!, a[iOn]!];
            go(join(a), `bubble ${n} On ${guard}`);
          }
        }
        // release-next: On, Os -> Os
        {
          const a = split(cur());
          const iOn = find(a, `${n} \\On`);
          if (kk(a[iOn + 1] ?? '') !== kk(`${n} \\Os`)) throw new Error('On not before Os');
          a.splice(iOn, 1);
          go(join(a), `release ${n} On`);
        }
      }
    });
    applyMidsAt(fi, mids);
  }
}

// ---- Fix end Cpo: replace from last clean Ps+bothPu+Cpo(r1/r2) through final ----
{
  const target = base[base.length - 1]!;
  let pivot = -1;
  for (let i = 0; i < base.length; i++) {
    const s = base[i]!;
    if (
      s.includes('r_1 \\Ps r_10') &&
      s.includes('r_2 \\Ps r_20') &&
      s.includes('r_1 \\Pu') &&
      s.includes('r_2 \\Pu') &&
      s.includes('Cpo(r_1)') &&
      s.includes('Cpo(r_2)') &&
      !s.includes('\\Oc') &&
      !s.includes('\\On')
    )
      pivot = i;
  }
  console.log('\n=== Cpo end pivot', pivot, '===');
  if (pivot < 0) {
    // fallback: allow Oc but try to strip first
    for (let i = 0; i < base.length; i++) {
      const s = base[i]!;
      if (
        s.includes('r_1 \\Ps r_10') &&
        s.includes('r_2 \\Ps r_20') &&
        s.includes('r_1 \\Pu') &&
        s.includes('r_2 \\Pu') &&
        s.includes('Cpo(r_1)') &&
        s.includes('Cpo(r_2)')
      )
        pivot = i;
    }
    console.log('fallback pivot', pivot);
  }
  if (pivot < 0) throw new Error('no pivot');

  let cur = base[pivot]!;
  const extra: string[] = [];
  const go = (next: string, lab: string) => {
    const j = hop(cur, next);
    console.log(' end', lab, j ?? 'FAIL');
    if (!j) throw new Error('end ' + lab);
    cur = fp(next);
    extra.push(cur);
  };

  // If pivot still has Oc/junk, strip via release / reverse create first
  if (cur.includes('\\Oc') || cur.includes('\\On')) {
    console.log('pivot still dirty', fp(cur));
    // Prefer finding cleaner later pivot — already searched. Try strip Rc/Pe/Os/Oc.
  }

  // Must be clean for f5
  if (!cur.includes('\\Oc')) {
    {
      const a = split(cur);
      a[find(a, 'Cpo(r_1)')] = 'Cpo(r_10)';
      go(join(a), 'f5 r1');
    }
    {
      const a = split(cur);
      a[find(a, 'Cpo(r_2)')] = 'Cpo(r_20)';
      go(join(a), 'f5 r2');
    }
    {
      const a = split(cur);
      a[find(a, 'r_1 \\Ps r_10')] = 'r_1 \\Pc r_10';
      go(join(a), '196 r1');
    }
    {
      const a = split(cur);
      a[find(a, 'r_2 \\Ps r_20')] = 'r_2 \\Pc r_20';
      go(join(a), '196 r2');
    }
    // Drop r2 Pu via null-62 then drop Pe
    if (cur.includes('r_2 \\Pu') && !target.includes('r_2 \\Pu')) {
      {
        const a = split(cur);
        a.splice(find(a, 'r_2 \\Pu'), 1);
        a.splice(find(a, 'r_1 \\Pu') + 1, 0, 'r_1 \\Pe r_2');
        go(join(a), '62 consume r2 Pu');
      }
      {
        const a = split(cur);
        a.splice(find(a, 'r_1 \\Pe r_2'), 1);
        go(join(a), 'drop Pe');
      }
    }
    if (fp(cur) !== fp(target)) {
      if (hop(cur, target)) {
        extra.push(fp(target));
        cur = fp(target);
      } else {
        extra.push(...bubbleToTarget(cur, target));
        cur = fp(target);
      }
    }
    console.log('end match', fp(cur) === fp(target));
    base.splice(pivot + 1, base.length - pivot - 1, ...extra);
  } else {
    console.log('SKIP dirty pivot — will handle separately');
  }
}

// Verify
console.log('\n=== verify base path ===');
{
  let n = 0;
  for (let i = 0; i < base.length - 1; i++) {
    if (!hop(base[i]!, base[i + 1]!)) {
      n++;
      console.log('FAIL', i);
      console.log(' L', base[i]);
      console.log(' R', base[i + 1]);
    }
  }
  console.log(n === 0 ? 'PATH OK' : `path fails=${n}`);
}

// Write induction-display
const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8'));
const key = Object.keys(ind.proofs).find((k: string) => k.startsWith('Function_Cpo::38::'))!;
ind.proofs[key][0].base = base;
fs.writeFileSync('public/induction-display.json', JSON.stringify(ind, null, 2));
console.log('\n=== dumpFails base ===');
dumpFails(38, 'base');

// Emit TeX fragment (use braced subscripts for consistency with file)
function toTexBody(s: string): string {
  return s
    .replace(/^,/, '')
    .replace(/,$/, '')
    .replace(/r_10/g, 'r_{10}')
    .replace(/r_20/g, 'r_{20}')
    .replace(/r_1/g, 'r_1')
    .replace(/r_2/g, 'r_2');
}
const texLines = base.map((s, i) => {
  const body = toTexBody(s);
  if (i === 0) return `, ${body},\\\\`;
  return `\\Rq,${body},\\\\`;
});
fs.writeFileSync('out/ch26-38-base-premise1.tex', texLines.join('\n') + '\n');
console.log('wrote premise1', base.length);
