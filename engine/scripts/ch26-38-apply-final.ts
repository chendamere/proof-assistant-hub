/**
 * Clear remaining thm38 base fails (ops5rev, On-drop, Cpo-end); patch TeX premise 1.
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
console.log('start:');
dumpFails(38, 'base');

let base = [...steps0];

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

function applyMidsAt(i: number, mids: string[]) {
  console.log(`insert ${mids.length} at ${i}`);
  base.splice(i + 1, 0, ...mids.map(fp));
}

// ---- ops5rev ----
{
  for (const fi of [...failsOf(base)].reverse()) {
    const L = base[fi]!;
    const R = base[fi + 1]!;
    if (!(L.includes('n_1 \\Pu') && R.includes('r_1 \\Pu') && !R.includes('n_1 \\Pu'))) continue;
    console.log('\n=== ops5rev', fi, '===');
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
          let g = 0;
          while (g++ < 8) {
            const a = split(cur());
            const iOc = find(a, `${r} \\Oc ${n}`);
            const iPu = find(a, `${n} \\Pu`);
            if (iPu === iOc + 1) break;
            [a[iPu - 1], a[iPu]] = [a[iPu]!, a[iPu - 1]!];
            go(join(a), `bubble ${n} ${g}`);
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
    applyMidsAt(fi, mids);
  }
}

// ---- On drop via release-next ----
{
  for (const fi of [...failsOf(base)].reverse()) {
    const L = base[fi]!;
    const R = base[fi + 1]!;
    const onL = (L.match(/\\On/g) || []).length;
    const onR = (R.match(/\\On/g) || []).length;
    if (!(onL > 0 && onR === 0)) continue;
    console.log('\n=== On drop', fi, '===');
    const mids = buildFrom(L, R, (go, cur) => {
      for (const n of ['n_1', 'n_2'] as const) {
        {
          let g = 0;
          while (g++ < 20) {
            const a = split(cur());
            const iOn = find(a, `${n} \\On`);
            const iOs = find(a, `${n} \\Os`);
            if (iOn + 1 === iOs) break;
            [a[iOn], a[iOn + 1]] = [a[iOn + 1]!, a[iOn]!];
            go(join(a), `bubble On ${n} ${g}`);
          }
        }
        {
          const a = split(cur());
          const iOn = find(a, `${n} \\On`);
          if (kk(a[iOn + 1] ?? '') !== kk(`${n} \\Os`)) throw new Error('not before Os');
          a.splice(iOn, 1);
          go(join(a), `release ${n}`);
        }
      }
    });
    applyMidsAt(fi, mids);
  }
}

// ---- Cpo end: from step with Pu,Pu,Ps order (like step 75) ----
{
  const target = base[base.length - 1]!;
  // Find last step that has Ps + both r Pus + Cpo(r1/r2) and r1 Pu before r1 Ps (f5-ready-ish)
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
    ) {
      const a = split(s);
      const iPu = find(a, 'r_1 \\Pu');
      const i10 = a.findIndex((x) => kk(x) === 'r_10\\Pu');
      const iPs = find(a, 'r_1 \\Ps r_10');
      if (iPu < iPs && i10 < iPs) pivot = i;
    }
  }
  console.log('\n=== Cpo pivot', pivot, '===');
  if (pivot < 0) throw new Error('no f5-ready pivot');

  let cur = base[pivot]!;
  const extra: string[] = [];
  const go = (next: string, lab: string) => {
    const j = hop(cur, next);
    console.log(' end', lab, j ?? 'FAIL');
    if (!j) throw new Error('end ' + lab);
    cur = fp(next);
    extra.push(cur);
  };

  // Ensure r1 Pu, r10 Pu contiguous before Ps
  {
    let g = 0;
    while (g++ < 20) {
      const a = split(cur);
      const iPu = find(a, 'r_1 \\Pu');
      const i10 = find(a, 'r_10 \\Pu');
      const iPs = find(a, 'r_1 \\Ps r_10');
      if (iPu + 1 === i10 && i10 + 1 === iPs) break;
      if (iPu + 1 !== i10) {
        if (iPu < i10) [a[iPu], a[iPu + 1]] = [a[iPu + 1]!, a[iPu]!];
        else [a[iPu - 1], a[iPu]] = [a[iPu]!, a[iPu - 1]!];
        go(join(a), `r1pu-r10 ${g}`);
        continue;
      }
      if (i10 + 1 < iPs) {
        [a[iPs - 1], a[iPs]] = [a[iPs]!, a[iPs - 1]!];
        go(join(a), `Ps1 left ${g}`);
        continue;
      }
      break;
    }
  }
  // Cpo(r1) after Ps
  {
    let g = 0;
    while (g++ < 20) {
      const a = split(cur);
      const iPs = find(a, 'r_1 \\Ps r_10');
      const iC = find(a, 'Cpo(r_1)');
      if (iC === iPs + 1) break;
      if (iC > iPs) [a[iC - 1], a[iC]] = [a[iC]!, a[iC - 1]!];
      else [a[iC], a[iC + 1]] = [a[iC + 1]!, a[iC]!];
      go(join(a), `Cpo1 ${g}`);
    }
  }
  {
    const a = split(cur);
    a[find(a, 'Cpo(r_1)')] = 'Cpo(r_10)';
    go(join(a), 'f5 r1');
  }

  // r2 cluster
  {
    let g = 0;
    while (g++ < 20) {
      const a = split(cur);
      const iPu = find(a, 'r_2 \\Pu');
      const i20 = find(a, 'r_20 \\Pu');
      const iPs = find(a, 'r_2 \\Ps r_20');
      if (iPu + 1 === i20 && i20 + 1 === iPs) break;
      if (iPu + 1 !== i20) {
        if (iPu < i20) [a[iPu], a[iPu + 1]] = [a[iPu + 1]!, a[iPu]!];
        else [a[iPu - 1], a[iPu]] = [a[iPu]!, a[iPu - 1]!];
        go(join(a), `r2pu-r20 ${g}`);
        continue;
      }
      if (i20 + 1 < iPs) {
        [a[iPs - 1], a[iPs]] = [a[iPs]!, a[iPs - 1]!];
        go(join(a), `Ps2 left ${g}`);
        continue;
      }
      break;
    }
  }
  {
    let g = 0;
    while (g++ < 20) {
      const a = split(cur);
      const iPs = find(a, 'r_2 \\Ps r_20');
      const iC = find(a, 'Cpo(r_2)');
      if (iC === iPs + 1) break;
      if (iC > iPs) [a[iC - 1], a[iC]] = [a[iC]!, a[iC - 1]!];
      else [a[iC], a[iC + 1]] = [a[iC + 1]!, a[iC]!];
      go(join(a), `Cpo2 ${g}`);
    }
  }
  {
    const a = split(cur);
    a[find(a, 'Cpo(r_2)')] = 'Cpo(r_20)';
    go(join(a), 'f5 r2');
  }

  // 196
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

  // Convert r2 Pu -> r1 Pu via 137 (needs Pne adjacent to r2 Pu)
  if (cur.includes('r_2 \\Pu')) {
    {
      let g = 0;
      while (g++ < 20) {
        const a = split(cur);
        const iPne = find(a, 'r_1 \\Pne r_2');
        const i2 = find(a, 'r_2 \\Pu');
        // want Pne, r2 Pu or r1 Pu, Pne, r2 Pu
        if (i2 === iPne + 1) break;
        if (i2 === iPne - 1 && kk(a[iPne - 2] ?? '') === 'r_1\\Pu') break; // r1Pu, Pne, r2Pu pattern - move r2 after Pne
        if (i2 > iPne) {
          [a[i2 - 1], a[i2]] = [a[i2]!, a[i2 - 1]!];
        } else {
          [a[i2], a[i2 + 1]] = [a[i2 + 1]!, a[i2]!];
        }
        go(join(a), `r2Pu to Pne ${g}`);
      }
    }
    {
      const a = split(cur);
      const i2 = find(a, 'r_2 \\Pu');
      a[i2] = 'r_1 \\Pu';
      go(join(a), '137 r2Pu->r1Pu');
    }
    // drop duplicate r1 Pu via 56
    {
      const a = split(cur);
      // find two r1 Pu and remove one
      const idxs = a.map((x, i) => (kk(x) === 'r_1\\Pu' ? i : -1)).filter((i) => i >= 0);
      if (idxs.length < 2) throw new Error('need 2 r1 Pu');
      // make them adjacent then drop
      let g = 0;
      while (g++ < 15) {
        const b = split(cur);
        const ii = b.map((x, i) => (kk(x) === 'r_1\\Pu' ? i : -1)).filter((i) => i >= 0);
        if (ii[1] === ii[0]! + 1) break;
        const i1 = ii[0]!;
        const i2 = ii[1]!;
        [b[i2 - 1], b[i2]] = [b[i2]!, b[i2 - 1]!];
        go(join(b), `adj r1Pu ${g}`);
      }
      const c = split(cur);
      const ii = c.map((x, i) => (kk(x) === 'r_1\\Pu' ? i : -1)).filter((i) => i >= 0);
      c.splice(ii[1]!, 1);
      go(join(c), '56 drop r1Pu');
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
}

// Verify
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

const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8'));
const key = Object.keys(ind.proofs).find((k: string) => k.startsWith('Function_Cpo::38::'))!;
ind.proofs[key][0].base = base;
fs.writeFileSync('public/induction-display.json', JSON.stringify(ind, null, 2));
console.log('\n=== dumpFails base ===');
const nFail = dumpFails(38, 'base');

function toTexBody(s: string): string {
  return s
    .replace(/^,/, '')
    .replace(/,$/, '')
    .replace(/\br_10\b/g, 'r_{10}')
    .replace(/\br_20\b/g, 'r_{20}');
}
const texLines = base.map((s, i) => {
  const body = toTexBody(s);
  if (i === 0) return `, ${body},\\\\`;
  return `\\Rq,${body},\\\\`;
});
fs.writeFileSync('out/ch26-38-base-premise1.tex', texLines.join('\n') + '\n');
console.log('wrote premise1', base.length, 'fails', nFail);
