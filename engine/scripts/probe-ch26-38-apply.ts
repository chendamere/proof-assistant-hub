/**
 * Build mid-paths for thm 38 base fails and verify; emit TeX-ready mid lines.
 */
import fs from 'fs';
import { just, stepsFor, fingerprint, ensure, hypFor, dumpFails } from './ch26-lab';

function hop(a: string, b: string, hyp: { leftSide: string; rightSide: string } | null = null) {
  const j = just(38, a, b, hyp);
  if (j === 'thm-empty-branch-null') return null;
  return j;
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
const fp = fingerprint;

function checkPath(path: string[], hyp = null as { leftSide: string; rightSide: string } | null) {
  for (let i = 0; i < path.length - 1; i++) {
    const j = hop(path[i]!, path[i + 1]!, hyp);
    if (!j) {
      console.log(`  BREAK ${i}->${i + 1}`);
      console.log('  L', fp(path[i]!));
      console.log('  R', fp(path[i + 1]!));
      return false;
    }
    console.log(`  ${i}->${i + 1}: ${j}`);
  }
  return true;
}

// --- helpers to mutate ---
function replaceOnce(expr: string, from: string, to: string): string {
  const a = split(expr);
  const fi = from.replace(/\s+/g, '');
  const idx = a.findIndex((x) => x.replace(/\s+/g, '') === fi);
  if (idx < 0) throw new Error('missing ' + from + ' in ' + fp(expr));
  if (!to) a.splice(idx, 1);
  else a[idx] = to;
  return join(a);
}
function insertAfter(expr: string, after: string, atom: string): string {
  const a = split(expr);
  const fi = after.replace(/\s+/g, '');
  const idx = a.findIndex((x) => x.replace(/\s+/g, '') === fi);
  if (idx < 0) throw new Error('missing after ' + after);
  a.splice(idx + 1, 0, atom);
  return join(a);
}
function insertBefore(expr: string, before: string, atom: string): string {
  const a = split(expr);
  const fi = before.replace(/\s+/g, '');
  const idx = a.findIndex((x) => x.replace(/\s+/g, '') === fi);
  if (idx < 0) throw new Error('missing before ' + before);
  a.splice(idx, 0, atom);
  return join(a);
}
function swapAdj(expr: string, left: string, right: string): string {
  const a = split(expr);
  const l = left.replace(/\s+/g, '');
  const r = right.replace(/\s+/g, '');
  for (let i = 0; i + 1 < a.length; i++) {
    if (a[i]!.replace(/\s+/g, '') === l && a[i + 1]!.replace(/\s+/g, '') === r) {
      [a[i], a[i + 1]] = [a[i + 1]!, a[i]!];
      return join(a);
    }
  }
  throw new Error('not adj ' + left + ' / ' + right);
}
function moveToken(expr: string, token: string, beforeToken: string | null, afterToken: string | null): string {
  const a = split(expr);
  const t = token.replace(/\s+/g, '');
  const idx = a.findIndex((x) => x.replace(/\s+/g, '') === t);
  if (idx < 0) throw new Error('no token ' + token);
  const [item] = a.splice(idx, 1);
  if (beforeToken) {
    const b = beforeToken.replace(/\s+/g, '');
    const j = a.findIndex((x) => x.replace(/\s+/g, '') === b);
    a.splice(j, 0, item!);
  } else if (afterToken) {
    const b = afterToken.replace(/\s+/g, '');
    const j = a.findIndex((x) => x.replace(/\s+/g, '') === b);
    a.splice(j + 1, 0, item!);
  }
  return join(a);
}

console.log('=== nPc along Oc derived ===');
console.log(
  hop(
    ',r_1 \\nPc r_2, r_1 \\Oc n_1, n_1 \\On,',
    ',r_1 \\Oc n_1, n_1 \\nPc r_2, n_1 \\On,'
  )
);
console.log(
  hop(
    ',r_1 \\Oc n_1, n_1 \\nPc r_2, n_1 \\On,',
    ',r_1 \\nPc r_2, r_1 \\Oc n_1, n_1 \\On,'
  )
);

// ========== BASE 11->12 ==========
console.log('\n=== build 11->12 ===');
{
  const L = stepsFor(38, 'base')[11]!;
  const R = stepsFor(38, 'base')[12]!;
  let cur = L;
  const path: string[] = [cur];
  const go = (next: string, label: string) => {
    const j = hop(cur, next);
    console.log(` ${label}: ${j ?? 'FAIL'}`);
    if (!j) throw new Error('fail at ' + label);
    cur = next;
    path.push(cur);
  };

  // 1. Cpo(r1), r1 Pu  (swap)
  {
    const a = split(cur);
    const iPu = a.findIndex((x) => x.replace(/\s+/g, '') === 'r_1\\Pu');
    const iCpo = a.findIndex((x) => x.replace(/\s+/g, '') === 'Cpo(r_1)');
    if (iPu < 0 || iCpo < 0 || iCpo !== iPu + 1) throw new Error('r1 layout');
    [a[iPu], a[iCpo]] = [a[iCpo]!, a[iPu]!];
    go(join(a), 'swap r1 Pu/Cpo');
  }
  // 2. same for r2
  {
    const a = split(cur);
    const iPu = a.findIndex((x) => x.replace(/\s+/g, '') === 'r_2\\Pu');
    const iCpo = a.findIndex((x) => x.replace(/\s+/g, '') === 'Cpo(r_2)');
    if (iPu < 0 || iCpo < 0 || iCpo !== iPu + 1) throw new Error('r2 layout ' + fp(cur));
    [a[iPu], a[iCpo]] = [a[iCpo]!, a[iPu]!];
    go(join(a), 'swap r2 Pu/Cpo');
  }
  // 3. create-copy r1
  go(insertAfter(cur, 'r_1 \\Pu', 'r_1 \\Oc n_1'), 'add Oc r1');
  go(insertAfter(cur, 'r_1 \\Oc n_1', 'n_1 \\Os'), 'add Os n1');
  // 4. create-next n1
  go(insertAfter(cur, 'r_1 \\Oc n_1', 'n_1 \\On'), 'add On n1');
  go(insertAfter(cur, 'n_1 \\On', 'n_1 \\Op'), 'add Op n1');
  go(replaceOnce(cur, 'n_1 \\Op', ''), 'drop Op n1');
  // 5. ops5 r1
  {
    // expect ... Cpo(r1), r1 Pu, r1 Oc n1, n1 On, n1 Os ...
    const a = split(cur);
    const iPu = a.findIndex((x) => x.replace(/\s+/g, '') === 'r_1\\Pu');
    const iOc = a.findIndex((x) => x.replace(/\s+/g, '') === 'r_1\\Ocn_1');
    if (iOc !== iPu + 1) throw new Error('r1 Pu not before Oc: ' + fp(cur));
    a.splice(iPu, 1); // remove r1 Pu
    const iOc2 = a.findIndex((x) => x.replace(/\s+/g, '') === 'r_1\\Ocn_1');
    a.splice(iOc2 + 1, 0, 'n_1 \\Pu');
    go(join(a), 'ops5 r1');
  }
  // 6. bubble n1 Pu past On
  {
    const a = split(cur);
    const iPu = a.findIndex((x) => x.replace(/\s+/g, '') === 'n_1\\Pu');
    const iOn = a.findIndex((x) => x.replace(/\s+/g, '') === 'n_1\\On');
    // currently Oc, n1 Pu, n1 On, n1 Os -> Oc, n1 On, n1 Pu, n1 Os
    if (iOn !== iPu + 1) throw new Error('n1 Pu/On');
    [a[iPu], a[iOn]] = [a[iOn]!, a[iPu]!];
    go(join(a), 'bubble n1 Pu');
  }
  // 7-10. same for r2
  go(insertAfter(cur, 'r_2 \\Pu', 'r_2 \\Oc n_2'), 'add Oc r2');
  go(insertAfter(cur, 'r_2 \\Oc n_2', 'n_2 \\Os'), 'add Os n2');
  go(insertAfter(cur, 'r_2 \\Oc n_2', 'n_2 \\On'), 'add On n2');
  go(insertAfter(cur, 'n_2 \\On', 'n_2 \\Op'), 'add Op n2');
  go(replaceOnce(cur, 'n_2 \\Op', ''), 'drop Op n2');
  {
    const a = split(cur);
    const iPu = a.findIndex((x) => x.replace(/\s+/g, '') === 'r_2\\Pu');
    const iOc = a.findIndex((x) => x.replace(/\s+/g, '') === 'r_2\\Ocn_2');
    if (iOc !== iPu + 1) throw new Error('r2 Pu not before Oc');
    a.splice(iPu, 1);
    const iOc2 = a.findIndex((x) => x.replace(/\s+/g, '') === 'r_2\\Ocn_2');
    a.splice(iOc2 + 1, 0, 'n_2 \\Pu');
    go(join(a), 'ops5 r2');
  }
  {
    const a = split(cur);
    const iPu = a.findIndex((x) => x.replace(/\s+/g, '') === 'n_2\\Pu');
    const iOn = a.findIndex((x) => x.replace(/\s+/g, '') === 'n_2\\On');
    if (iOn !== iPu + 1) throw new Error('n2 Pu/On');
    [a[iPu], a[iOn]] = [a[iOn]!, a[iPu]!];
    go(join(a), 'bubble n2 Pu');
  }
  // final reorder to R
  console.log('cur', fp(cur));
  console.log('R  ', fp(R));
  console.log('match', fp(cur) === fp(R));
  if (fp(cur) !== fp(R)) {
    // try derived reorder
    const j = hop(cur, R);
    console.log('reorder to R:', j ?? 'FAIL');
    if (j) path.push(R);
  }
  fs.writeFileSync('out/ch26-38-base-11path.json', JSON.stringify(path.map(fp), null, 2));
  console.log('11->12 path len', path.length);
}
