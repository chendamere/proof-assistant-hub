import { just, ensure, stepsFor, hypFor, fingerprint as fp } from './ch27-lab';

function split(expr: string): string[] {
  const s = ensure(expr);
  const items: string[] = [];
  let depth = 0,
    start = 0;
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
function join(items: string[]) {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');
const hyp = hypFor(80, 0);
function hop(a: string, b: string) {
  return just(80, a, b, hyp);
}

const steps = stepsFor(80, 'then', 0);
const fails: number[] = [];
for (let i = 0; i + 1 < steps.length; i++) if (!hop(steps[i]!, steps[i + 1]!)) fails.push(i);
console.log('fails', fails);

// Probe fail 7 reorder
{
  const L = steps[fails[0]!]!,
    R = steps[fails[0]! + 1]!;
  console.log('\n=== fail', fails[0], '===');
  console.log('L', split(L).map(kk).join(' | '));
  console.log('R', split(R).map(kk).join(' | '));
  // unfold IsCpo
  const A = split(L);
  const iIs = A.findIndex((x) => /^IsCpo\(/.test(x));
  const U = A.slice();
  U.splice(iIs, 1, 'r_1 \\nPc r', 'r \\Pu');
  console.log('unfold', hop(L, join(U)));
  const B = split(R);
  const iIsR = B.findIndex((x) => /^IsCpo\(/.test(x));
  const UR = B.slice();
  UR.splice(iIsR, 1, 'r_1 \\nPc r', 'r \\Pu');
  console.log('U->UR', hop(join(U), join(UR)));
  console.log('UR', split(join(UR)).map(kk).join(' | '));
  console.log('U ', split(join(U)).map(kk).join(' | '));
}

// Probe nsiin fail
{
  const i = fails.find((x) => {
    const L = steps[x]!,
      R = steps[x + 1]!;
    return /\\In \\Ps/.test(L) && /\\In \\Pn/.test(R);
  });
  if (i != null) {
    const L = steps[i]!,
      R = steps[i + 1]!;
    console.log('\n=== nsiin', i, '===');
    console.log('L', split(L).map(kk).join(' | '));
    console.log('R', split(R).map(kk).join(' | '));
    const A = split(L);
    const idx = A.findIndex((x) => /^\\In\s+\\Ps/.test(x));
    // try replace in place
    const n = A.slice();
    n[idx] = n[idx]!.replace('\\Ps', '\\Pn');
    console.log('replace', hop(L, join(n)));
    // try with On adjacent: nsiin often needs i On, In Ps i <=> In Pn i, i On or similar
    // bubble In next to r1 On
    let cur = L;
    const iOn = A.findIndex((x) => kk(x) === 'r_1\\On');
    console.log('In idx', idx, 'On', iOn);
  }
}

// drop nPu
{
  const i = fails.find((x) => {
    const L = steps[x]!,
      R = steps[x + 1]!;
    return /r_1 \\nPu/.test(L) && !/r_1 \\nPu/.test(R.replace(/r_1 \\nPu/, ''));
  });
  // last fail is drop duplicate nPu
  const last = fails[fails.length - 1]!;
  const L = steps[last]!,
    R = steps[last + 1]!;
  console.log('\n=== drop nPu', last, '===');
  console.log('L', split(L).map(kk).join(' | '));
  console.log('R', split(R).map(kk).join(' | '));
  const A = split(L);
  // drop one of two nPu
  const idxs = A.map((x, i) => (kk(x) === 'r_1\\nPu' ? i : -1)).filter((x) => x >= 0);
  console.log('nPu idxs', idxs);
  for (const ix of idxs) {
    const n = A.slice();
    n.splice(ix, 1);
    console.log('drop', ix, hop(L, join(n)), 'match', fp(join(n)) === fp(R));
  }
}
