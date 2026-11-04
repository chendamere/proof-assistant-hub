/**
 * Probe & clear the 4 remaining thm38 base fails; patch TeX premise 1.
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
console.log('n', steps.length);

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
    if (!j) {
      console.log('  cur', fp(cur));
      console.log('  tgt', fp(steps[Ri]!));
      throw new Error(`${Li} final`);
    }
    path.push(fp(steps[Ri]!));
  }
  return fp(path[path.length - 1]!) === fp(steps[Ri]!) ? path.slice(0, -1) : path;
}

const mids: Record<number, string[]> = {};

// 45: ops5rev both sides
console.log('\n=== 45 ops5rev ===');
mids[45] = build(45, 46, (go, cur) => {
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
        go(join(a), `bubble ${n}`);
      }
    }
    {
      const a = split(cur());
      const iOc = find(a, `${r} \\Oc ${n}`);
      const iPu = find(a, `${n} \\Pu`);
      if (iPu !== iOc + 1) throw new Error(`${n} not after Oc`);
      a.splice(iPu, 1);
      a.splice(find(a, `${r} \\Oc ${n}`), 0, `${r} \\Pu`);
      go(join(a), `ops5rev ${r}`);
    }
  }
});

// 53: ops6 both sides
console.log('\n=== 53 ops6 ===');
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
        go(join(a), `move ${r} nPu`);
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

// 58: drop both On — probe first
console.log('\n=== 58 On drop probe ===');
{
  const L = steps[58]!;
  const R = steps[59]!;
  console.log('L', fp(L));
  console.log('R', fp(R));
  // Try: reverse create — need Op. Add Op then reverse?
  // create was: Os -> On, Op, Os then drop Op. Reverse: On, Op, Os -> Os
  // Here we have nPu, n On — want nPu (drop On). Different.
  // Try adjacent swaps to move On next to something that absorbs
  // Or: n On with r Oc n — ops reverse?
  const probes: [string, string, string][] = [
    ['drop n1 On', fp(L).replace('n_1 \\On,', ''), ''],
    ['drop n2 On', fp(L).replace('n_2 \\On,', ''), ''],
    ['drop both On', fp(L).replace('n_1 \\On,', '').replace('n_2 \\On,', ''), ''],
  ];
  for (const [lab, next] of [
    ['drop n1 On', join(split(L).filter((x) => kk(x) !== 'n_1\\On'))],
    ['drop n2 On', join(split(L).filter((x) => kk(x) !== 'n_2\\On'))],
    ['drop both', join(split(L).filter((x) => kk(x) !== 'n_1\\On' && kk(x) !== 'n_2\\On'))],
    ['swap n1On/n2nPu', (() => {
      const a = split(L);
      const i = find(a, 'n_1 \\On');
      [a[i], a[i + 1]] = [a[i + 1]!, a[i]!];
      return join(a);
    })()],
    ['bubble On past nPu to after Oc?', (() => {
      // L: ... r2 Oc n2, n1 nPu, n1 On, n2 nPu, n2 On, Rc
      // move n1 On left past n1 nPu? 
      const a = split(L);
      const i = find(a, 'n_1 \\nPu');
      if (kk(a[i + 1]!) === 'n_1\\On') {
        [a[i], a[i + 1]] = [a[i + 1]!, a[i]!];
      }
      return join(a);
    })()],
  ] as [string, string][]) {
    console.log(lab, hop(L, next));
  }
  // Check if R is reachable via reorder (same multiset?)
  const mL = split(L).map(kk).sort().join('|');
  const mR = split(R).map(kk).sort().join('|');
  console.log('same multiset?', mL === mR);
  console.log('L-R', split(L).map(kk).filter((x) => !split(R).map(kk).includes(x)));
  console.log('R-L', split(R).map(kk).filter((x) => !split(L).map(kk).includes(x)));
}

// 79: Cpo restore — need Ps + both Pu for f5
console.log('\n=== 79 Cpo probe ===');
{
  const L = steps[79]!;
  const R = steps[80]!;
  console.log('L', fp(L));
  console.log('R', fp(R));
  // L missing r2 Pu and has Pc not Ps; Cpo(r1) not Cpo(r10)
  // Find earlier step with Ps + both Pu
  for (let i = 70; i < 81; i++) {
    const s = steps[i]!;
    const has =
      s.includes('r_1 \\Ps r_10') &&
      s.includes('r_2 \\Ps r_20') &&
      s.includes('r_1 \\Pu') &&
      s.includes('r_2 \\Pu') &&
      s.includes('Cpo(r_1)') &&
      s.includes('Cpo(r_2)');
    console.log(i, has ? 'PIVOT' : '', fp(s).slice(0, 120));
  }
}
