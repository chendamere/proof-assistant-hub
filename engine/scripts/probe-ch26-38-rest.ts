/**
 * Build remaining unsolved base paths: 18,23,28,37,46 + apply all mids into induction-display.
 */
import fs from 'fs';
import { just, stepsFor, fingerprint, ensure, hypFor, dumpFails } from './ch26-lab';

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
  if (i < 0) throw new Error('missing ' + tok);
  return i;
}

function buildPath(L: string, R: string, builder: (go: (n: string, lab: string) => void, cur: () => string) => void): string[] {
  let cur = L;
  const path = [cur];
  const go = (next: string, lab: string) => {
    const j = hop(cur, next);
    console.log(`  ${lab}: ${j ?? 'FAIL'}`);
    if (!j) {
      console.log('   L', fp(cur));
      console.log('   R', fp(next));
      throw new Error(lab);
    }
    cur = next;
    path.push(cur);
  };
  builder(go, () => cur);
  if (fp(cur) !== fp(R)) {
    const j = hop(cur, R);
    console.log(`  final->R: ${j ?? 'FAIL'}`);
    if (!j) throw new Error('final');
    path.push(R);
  }
  return path;
}

const steps = stepsFor(38, 'base');
const midsByFail: Record<number, string[]> = {};

// Load solved mids from probe
const solved = JSON.parse(fs.readFileSync('out/ch26-38-base-mids.json', 'utf8')) as {
  i: number;
  mids: string[];
  unsolved?: boolean;
}[];
for (const s of solved) {
  if (!s.unsolved && s.mids.length) midsByFail[s.i] = s.mids;
}

// 11->12 from path11.json (trim corrupt tail)
{
  const p11 = JSON.parse(fs.readFileSync('out/ch26-38-path11.json', 'utf8')) as string[];
  // Keep until we reach R
  const R = fp(steps[12]!);
  const path = [fp(steps[11]!)];
  for (let i = 1; i < p11.length; i++) {
    path.push(fp(p11[i]!));
    if (fp(p11[i]!) === R) break;
  }
  // verify
  console.log('\n=== verify 11 path ===');
  let ok = true;
  for (let i = 0; i < path.length - 1; i++) {
    const j = hop(path[i]!, path[i + 1]!);
    if (!j) {
      console.log('break', i, j);
      ok = false;
      break;
    }
  }
  console.log('11 path ok', ok, 'len', path.length);
  if (ok) midsByFail[11] = path.slice(1, -1);
}

// 18->19 Pe duplex
console.log('\n=== 18->19 Pe ===');
try {
  const path = buildPath(steps[18]!, steps[19]!, (go, cur) => {
    // dup n2 Pu via null-56
    {
      const a = split(cur());
      const i = find(a, 'n_2 \\Pu');
      a.splice(i + 1, 0, 'n_2 \\Pu');
      go(join(a), 'dup n2 Pu');
    }
    // 62: n1 Pu, n2 Pu -> n1 Pu, n1 Pe n2 (consumes one n2 Pu)
    {
      const a = split(cur());
      const i1 = find(a, 'n_1 \\Pu');
      // find n2 Pu after n1 Pu
      let i2 = -1;
      for (let j = 0; j < a.length; j++) if (kk(a[j]!) === 'n_2\\Pu') { i2 = j; break; }
      // remove that n2 Pu and insert Pe after n1 Pu
      a.splice(i2, 1);
      const i1b = find(a, 'n_1 \\Pu');
      a.splice(i1b + 1, 0, 'n_1 \\Pe n_2');
      go(join(a), 'null-62');
    }
    // reorder Pe to before Os (match R)
  });
  midsByFail[18] = path.slice(1, -1);
} catch (e) {
  console.log('18 fail', e);
}

// 23->24: n1 Pu -> r1 Pu (ops5 rev), need adjacency
console.log('\n=== 23->24 Pu reverse ===');
try {
  const path = buildPath(steps[23]!, steps[24]!, (go, cur) => {
    // L has: ... r1 Oc n1, n1 On, n1 Pu, ... r2 Oc n2, n2 On, n2 Pu, ...
    // Need: bubble n1 Pu next to Oc, then ops5 rev
    // Target order around: r1 Pu, Cpo(r1), r1 Oc n1, n1 On
    for (const [r, n] of [
      ['r_1', 'n_1'],
      ['r_2', 'n_2'],
    ] as const) {
      // bubble n Pu left past On to sit after Oc
      {
        const a = split(cur());
        const iOn = find(a, `${n} \\On`);
        const iPu = find(a, `${n} \\Pu`);
        if (iPu === iOn + 1) {
          [a[iOn], a[iPu]] = [a[iPu]!, a[iOn]!];
          go(join(a), `bubble ${n} Pu before On`);
        }
      }
      // now Oc, n Pu, n On — ops5 rev: Oc, n Pu -> r Pu, Oc
      {
        const a = split(cur());
        const iOc = find(a, `${r} \\Oc ${n}`);
        const iPu = find(a, `${n} \\Pu`);
        if (iPu !== iOc + 1) throw new Error(`${n} Pu not after Oc`);
        a.splice(iPu, 1);
        a.splice(iOc, 0, `${r} \\Pu`); // insert r Pu before Oc
        go(join(a), `ops5rev ${r}`);
      }
    }
  });
  midsByFail[23] = path.slice(1, -1);
} catch (e) {
  console.log('23 fail', e);
}

// 28->29: r nPu -> n nPu
console.log('\n=== 28->29 nPu transfer ===');
try {
  const path = buildPath(steps[28]!, steps[29]!, (go, cur) => {
    for (const [r, n] of [
      ['r_1', 'n_1'],
      ['r_2', 'n_2'],
    ] as const) {
      // ensure r nPu immediately before r Oc n
      {
        const a = split(cur());
        const iNpu = find(a, `${r} \\nPu`);
        const iOc = find(a, `${r} \\Oc ${n}`);
        if (iOc !== iNpu + 1) {
          // move nPu to just before Oc
          const [item] = a.splice(iNpu, 1);
          const iOc2 = find(a, `${r} \\Oc ${n}`);
          a.splice(iOc2, 0, item!);
          go(join(a), `move ${r} nPu before Oc`);
        }
      }
      // ops6
      {
        const a = split(cur());
        const iNpu = find(a, `${r} \\nPu`);
        const iOc = find(a, `${r} \\Oc ${n}`);
        if (iOc !== iNpu + 1) throw new Error('not adj');
        a.splice(iNpu, 1);
        const iOc2 = find(a, `${r} \\Oc ${n}`);
        a.splice(iOc2 + 1, 0, `${n} \\nPu`);
        go(join(a), `ops6 ${r}`);
      }
      // bubble n nPu past to sit before On if needed
      {
        const a = split(cur());
        const iNpu = find(a, `${n} \\nPu`);
        const iOn = find(a, `${n} \\On`);
        if (iOn === iNpu + 1) {
          // goal has n nPu, n On — already; R has n nPu, n On order
        } else if (iNpu === iOn + 1) {
          [a[iOn], a[iNpu]] = [a[iNpu]!, a[iOn]!];
          go(join(a), `swap ${n} nPu/On`);
        }
      }
    }
  });
  midsByFail[28] = path.slice(1, -1);
} catch (e) {
  console.log('28 fail', e);
}

// 37->38: n nPu -> r nPu (reverse ops6)
console.log('\n=== 37->38 nPu reverse ===');
try {
  const path = buildPath(steps[37]!, steps[38]!, (go, cur) => {
    for (const [r, n] of [
      ['r_1', 'n_1'],
      ['r_2', 'n_2'],
    ] as const) {
      {
        const a = split(cur());
        const iOc = find(a, `${r} \\Oc ${n}`);
        const iNpu = find(a, `${n} \\nPu`);
        if (iNpu !== iOc + 1) {
          const [item] = a.splice(iNpu, 1);
          const iOc2 = find(a, `${r} \\Oc ${n}`);
          a.splice(iOc2 + 1, 0, item!);
          go(join(a), `move ${n} nPu after Oc`);
        }
      }
      {
        const a = split(cur());
        const iOc = find(a, `${r} \\Oc ${n}`);
        const iNpu = find(a, `${n} \\nPu`);
        if (iNpu !== iOc + 1) throw new Error('not adj rev');
        a.splice(iNpu, 1);
        a.splice(iOc, 0, `${r} \\nPu`);
        go(join(a), `ops6rev ${r}`);
      }
    }
  });
  midsByFail[37] = path.slice(1, -1);
} catch (e) {
  console.log('37 fail', e);
}

// 46->47: Cpo via Pc->Ps
console.log('\n=== 46->47 Cpo ===');
try {
  const path = buildPath(steps[46]!, steps[47]!, (go, cur) => {
    // L has Pc; need Ps for f5. Also missing r2 Pu?
    console.log('L', fp(cur()));
    // 196 for r1
    {
      const a = split(cur());
      const i = find(a, 'r_1 \\Pc r_10');
      a[i] = 'r_1 \\Ps r_10';
      go(join(a), '196 r1');
    }
    {
      const a = split(cur());
      const i = find(a, 'r_2 \\Pc r_20');
      a[i] = 'r_2 \\Ps r_20';
      go(join(a), '196 r2');
    }
    // f5 Cpo transfers
    {
      const a = split(cur());
      const i = find(a, 'Cpo(r_1)');
      a[i] = 'Cpo(r_10)';
      go(join(a), 'f5 r1');
    }
    {
      const a = split(cur());
      const i = find(a, 'Cpo(r_2)');
      a[i] = 'Cpo(r_20)';
      go(join(a), 'f5 r2');
    }
    // Ps back to Pc
    {
      const a = split(cur());
      const i = find(a, 'r_1 \\Ps r_10');
      a[i] = 'r_1 \\Pc r_10';
      go(join(a), '196back r1');
    }
    {
      const a = split(cur());
      const i = find(a, 'r_2 \\Ps r_20');
      a[i] = 'r_2 \\Pc r_20';
      go(join(a), '196back r2');
    }
  });
  midsByFail[46] = path.slice(1, -1);
} catch (e) {
  console.log('46 fail', e);
}

// Apply all mids into induction-display base
const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8'));
const key = Object.keys(ind.proofs).find((k: string) => k.startsWith('Function_Cpo::38::'));
if (!key) throw new Error('no key');
const base: string[] = [...ind.proofs[key][0].base];
// Insert from highest index to lowest
const fails = Object.keys(midsByFail)
  .map(Number)
  .sort((a, b) => b - a);
for (const i of fails) {
  const mids = midsByFail[i]!;
  console.log(`insert ${mids.length} mids at ${i}`);
  base.splice(i + 1, 0, ...mids);
}
ind.proofs[key][0].base = base;
fs.writeFileSync('public/induction-display.json', JSON.stringify(ind, null, 2));
fs.writeFileSync('out/ch26-38-mids-applied.json', JSON.stringify(midsByFail, null, 2));
console.log('\n=== dumpFails base ===');
dumpFails(38, 'base');
