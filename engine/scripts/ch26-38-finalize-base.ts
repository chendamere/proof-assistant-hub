/**
 * Apply all thm38 base mids onto freshly extracted induction-display; verify; emit TeX.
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
  if (i < 0) throw new Error('missing ' + tok + ' in ' + fp(join(a)));
  return i;
}

const steps0 = stepsFor(38, 'base');
console.log('fresh base n', steps0.length);

// Collect mids keyed by ORIGINAL fail index
const mids: Record<number, string[]> = JSON.parse(fs.readFileSync('out/ch26-38-mids-applied.json', 'utf8'));

// Fix 11: add final f6 step from path11 if missing
{
  const p11 = mids[11]!;
  const last = p11[p11.length - 1]!;
  const R = fp(steps0[12]!);
  if (fp(last) !== R) {
    // last should go to R via two f6 swaps
    let cur = last;
    const a = split(cur);
    // Oc, Cpo -> Cpo, Oc for r1
    const i1 = a.findIndex((x, i) => kk(x) === 'r_1\\Ocn_1' && kk(a[i + 1] ?? '') === 'Cpo(r_1)');
    if (i1 >= 0) {
      [a[i1], a[i1 + 1]] = [a[i1 + 1]!, a[i1]!];
      const n1 = join(a);
      console.log('11 f6r1', hop(cur, n1));
      p11.push(fp(n1));
      cur = n1;
    }
    const b = split(cur);
    const i2 = b.findIndex((x, i) => kk(x) === 'r_2\\Ocn_2' && kk(b[i + 1] ?? '') === 'Cpo(r_2)');
    if (i2 >= 0) {
      [b[i2], b[i2 + 1]] = [b[i2 + 1]!, b[i2]!];
      const n2 = join(b);
      console.log('11 f6r2', hop(cur, n2));
      p11.push(fp(n2));
      cur = n2;
    }
    console.log('11 ends at R', fp(cur) === R);
  }
}

// Build 23 path
{
  const L = steps0[23]!;
  const R = steps0[24]!;
  let cur = L;
  const path: string[] = [];
  const go = (next: string, lab: string) => {
    const j = hop(cur, next);
    console.log('23', lab, j);
    if (!j) throw new Error('23 ' + lab);
    cur = next;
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
      a.splice(iPu, 1);
      const iOc2 = find(a, `${r} \\Oc ${n}`);
      a.splice(iOc2, 0, `${r} \\Pu`);
      go(join(a), `ops5rev ${r}`);
    }
  }
  if (fp(cur) !== fp(R)) {
    const j = hop(cur, R);
    console.log('23 final', j, 'eq', fp(cur) === fp(R));
    if (j) path.push(fp(R));
    else throw new Error('23 final');
  }
  mids[23] = path.slice(0, -1); // mids only, not including R
  // path includes all after L; if last is R, slice off
  if (fp(path[path.length - 1]!) === fp(R)) mids[23] = path.slice(0, -1);
  console.log('23 mids', mids[23].length);
}

// Build 28, 37 from earlier logic  
function buildTransfer(
  Li: number,
  Ri: number,
  kind: 'fwd' | 'rev'
): string[] {
  const L = steps0[Li]!;
  const R = steps0[Ri]!;
  let cur = L;
  const path: string[] = [];
  const go = (next: string, lab: string) => {
    const j = hop(cur, next);
    console.log(Li, lab, j);
    if (!j) throw new Error(String(Li) + lab);
    cur = next;
    path.push(fp(cur));
  };
  for (const [r, n] of [
    ['r_1', 'n_1'],
    ['r_2', 'n_2'],
  ] as const) {
    if (kind === 'fwd') {
      {
        const a = split(cur);
        const iNpu = find(a, `${r} \\nPu`);
        const iOc = find(a, `${r} \\Oc ${n}`);
        if (iOc !== iNpu + 1) {
          const [item] = a.splice(iNpu, 1);
          a.splice(find(a, `${r} \\Oc ${n}`), 0, item!);
          go(join(a), `move ${r}`);
        }
      }
      {
        const a = split(cur);
        const iNpu = find(a, `${r} \\nPu`);
        const iOc = find(a, `${r} \\Oc ${n}`);
        a.splice(iNpu, 1);
        a.splice(find(a, `${r} \\Oc ${n}`) + 1, 0, `${n} \\nPu`);
        go(join(a), `ops6 ${r}`);
      }
    } else {
      {
        const a = split(cur);
        const iOc = find(a, `${r} \\Oc ${n}`);
        const iNpu = find(a, `${n} \\nPu`);
        if (iNpu !== iOc + 1) {
          const [item] = a.splice(iNpu, 1);
          a.splice(find(a, `${r} \\Oc ${n}`) + 1, 0, item!);
          go(join(a), `move ${n}`);
        }
      }
      {
        const a = split(cur);
        const iOc = find(a, `${r} \\Oc ${n}`);
        const iNpu = find(a, `${n} \\nPu`);
        a.splice(iNpu, 1);
        a.splice(iOc, 0, `${r} \\nPu`);
        go(join(a), `ops6rev ${r}`);
      }
    }
  }
  if (fp(cur) !== fp(R)) {
    const j = hop(cur, R);
    console.log(Li, 'final', j);
    if (!j) throw new Error('final ' + Li);
    path.push(fp(R));
  }
  return fp(path[path.length - 1]!) === fp(R) ? path.slice(0, -1) : path;
}
mids[28] = buildTransfer(28, 29, 'fwd');
mids[37] = buildTransfer(37, 38, 'rev');

// 46: from step with both Pus and Ps (index 42 in original = Ps form before Pc)
// Original fails: 42 Ps->Pc, 46 Cpo. Looking at steps:
// 42: Ps + both Pu + Cpo(r1,r2)
// 43: Pc + both Pu + Cpo(r1,r2)
// ...
// 46: Pc missing r2 Pu + Cpo(r1,r2)
// 47: Cpo(r10,r20)
// Fix: at 42, do f5 BEFORE converting to Pc, then 196 to Pc, then reorder to 47.
// Replace steps 42..47 region with a clean path.
{
  const s42 = steps0[42]!; // Ps form with both Pu
  console.log('42', fp(s42));
  const s47 = steps0[47]!;
  let cur = s42;
  const path: string[] = [];
  const go = (next: string, lab: string) => {
    const j = hop(cur, next);
    console.log('42path', lab, j);
    if (!j) throw new Error('42 ' + lab);
    cur = next;
    path.push(fp(cur));
  };
  // f5 both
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
  // 196 Ps->Pc both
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
  // drop r2 Pu then r1 Pu extras? R has no r2 Pu. L42 has both.
  // R47: r1 Pu, r1 Pne r2, r1 Pc r10, r2 Pc r20, r1 nPc r2, r10 Pu, r20 Pu, Cpo(r10), Cpo(r20), r1 Pne r2
  // From cur after 196: has r1 Pu, r2 Pu, r10 Pu, r20 Pu, Pcs, Cpos, Pne
  // Need to drop r2 Pu - how?
  // Look at TeX 517-523: they convert r2 Pu into duplicate r1 Pu then drop one r1 Pu
  // null-56 reverse? or just use 193?
  // Try: move r2 Pu next to r1 Pu and absorb?
  {
    // Drop r2 Pu via... create reverse? 
    // Actually check if we can reorder to R while keeping r2 Pu - R doesn't have it
    console.log('cur', fp(cur));
    console.log('R47', fp(s47));
  }
  // Path: dup then drop using null patterns — or insert mid that goes to R via dropping r2 Pu with a rule
  // Try hop to a version without r2 Pu
  {
    const a = split(cur);
    a.splice(find(a, 'r_2 \\Pu'), 1);
    const without = join(a);
    console.log('drop r2 Pu', hop(cur, without));
    // if fail, try via r1 Pu dup absorb
  }
  // Save partial - we'll handle 42-47 as replacing the whole span
  mids['_42to47'] = path as unknown as string[];
  (mids as any).replace42to47 = { from: 42, to: 47, path: [fp(s42), ...path] };
}

// Apply standard mids
const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8'));
const key = Object.keys(ind.proofs).find((k: string) => k.startsWith('Function_Cpo::38::'))!;
let base: string[] = ind.proofs[key][0].base.map(fp);

// First replace 42-47 region if we have a full path to 47
// For now apply index mids high to low, skipping 42 and 46 if we replace region

const skip = new Set([42, 46]);
const idxs = Object.keys(mids)
  .map(Number)
  .filter((n) => !Number.isNaN(n) && !skip.has(n))
  .sort((a, b) => b - a);

for (const i of idxs) {
  const ms = mids[i]!;
  if (!ms?.length) continue;
  console.log('insert', ms.length, 'at', i);
  base.splice(i + 1, 0, ...ms.map(fp));
}

// Now fix the end: find the Ps+bothPu+Cpo(r1)r2 step and splice clean path to final
{
  const target47 = fp(steps0[47]!);
  // Find last occurrence of Ps form with Cpo(r_1) and Cpo(r_2)
  let idx = -1;
  for (let i = 0; i < base.length; i++) {
    const s = base[i]!;
    if (s.includes('r_1 \\Ps r_10') && s.includes('Cpo(r_1)') && s.includes('Cpo(r_2)') && s.includes('r_2 \\Pu'))
      idx = i;
  }
  console.log('Ps pivot idx', idx, idx >= 0 ? base[idx] : '');
  if (idx >= 0) {
    // Build path from base[idx] to target47
    let cur = base[idx]!;
    const extra: string[] = [];
    const go = (next: string, lab: string) => {
      const j = hop(cur, next);
      console.log('end', lab, j);
      if (!j) throw new Error('end ' + lab);
      cur = fp(next);
      extra.push(cur);
    };
    {
      const a = split(cur);
      a[find(a, 'Cpo(r_1)')] = 'Cpo(r_10)';
      go(join(a), 'f5r1');
    }
    {
      const a = split(cur);
      a[find(a, 'Cpo(r_2)')] = 'Cpo(r_20)';
      go(join(a), 'f5r2');
    }
    {
      const a = split(cur);
      a[find(a, 'r_1 \\Ps r_10')] = 'r_1 \\Pc r_10';
      go(join(a), '196r1');
    }
    {
      const a = split(cur);
      a[find(a, 'r_2 \\Ps r_20')] = 'r_2 \\Pc r_20';
      go(join(a), '196r2');
    }
    // drop r2 Pu: try null / reorder. TeX uses r2 Pu -> r1 Pu dup then drop
    {
      const a = split(cur);
      // convert r2 Pu to extra r1 Pu (???) — try: move r2 Pu next to r1 Pu, apply something
      // Simpler: use create-copy reverse? 
      // Check theorems for dropping Pu when another Pu exists
      const i = find(a, 'r_2 \\Pu');
      a.splice(i, 1);
      const without = join(a);
      const j = hop(cur, without);
      console.log('drop r2 Pu', j);
      if (j) {
        cur = fp(without);
        extra.push(cur);
      } else {
        // r2 Pu, r1 Pu -> r1 Pu, r1 Pu via ... then drop
        // Try: r2 Pu with r2 Pc r20 and r20 Pu — can't
        // Keep r2 Pu and see if we can still reach R with reorder+identity if R gained r2 Pu
        // Modify target to allow r2 Pu then drop at very end via TeX fix keeping r2 Pu in conclusion?
        // Conclusion theorem doesn't need r2 Pu. Final step 47 doesn't have r2 Pu.
        // Use: r1 Pu, r2 Pu => r1 Pu, r1 Pe r2 (null-62) then drop Pe? messy
        // null-62: r1 Pu, r2 Pu -> r1 Pu, r1 Pe r2 (drops r2 Pu!)
        const a2 = split(cur);
        const i2 = find(a2, 'r_2 \\Pu');
        a2.splice(i2, 1);
        const i1 = find(a2, 'r_1 \\Pu');
        a2.splice(i1 + 1, 0, 'r_1 \\Pe r_2');
        const mid = join(a2);
        console.log('62 drop r2', hop(cur, mid));
        if (hop(cur, mid)) {
          cur = fp(mid);
          extra.push(cur);
          // drop Pe
          const a3 = split(cur);
          a3.splice(find(a3, 'r_1 \\Pe r_2'), 1);
          const mid2 = join(a3);
          console.log('drop Pe', hop(cur, mid2));
          if (hop(cur, mid2)) {
            cur = fp(mid2);
            extra.push(cur);
          }
        }
      }
    }
    console.log('cur vs 47', fp(cur) === target47, hop(cur, target47));
    if (fp(cur) !== target47 && hop(cur, target47)) {
      extra.push(target47);
      cur = target47;
    }
    // Replace base[idx+1 .. end_of_old_path_before_47] 
    // Find index of target47 in base
    let i47 = base.findIndex((s, i) => i > idx && fp(s) === target47);
    if (i47 < 0) i47 = base.length - 1;
    console.log('replace', idx + 1, '..', i47, 'with', extra.length, 'steps');
    base.splice(idx + 1, i47 - idx, ...extra);
  }
}

ind.proofs[key][0].base = base;
fs.writeFileSync('public/induction-display.json', JSON.stringify(ind, null, 2));
console.log('\n=== dumpFails ===');
dumpFails(38, 'base');

// Emit TeX lines for premise 1
const texLines = base.map((s, i) => {
  const body = s.replace(/^,/, '').replace(/,$/, '');
  if (i === 0) return `, ${body},\\\\`;
  return `\\Rq, ${body},\\\\`;
});
fs.writeFileSync('out/ch26-38-base-tex-frag.txt', texLines.join('\n'));
console.log('wrote tex frag', texLines.length);
