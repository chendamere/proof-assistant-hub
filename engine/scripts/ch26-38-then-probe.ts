import { just, stepsFor, fingerprint, ensure, hypFor, dumpFails } from './ch26-lab';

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

dumpFails(38, 'then');
const steps = stepsFor(38, 'then');

const fails = [4, 27, 32, 33, 44, 56, 57, 58];
for (const i of fails) {
  const L = steps[i]!;
  const R = steps[i + 1]!;
  console.log(`\n=== ${i} ===`);
  console.log('L', fp(L));
  console.log('R', fp(R));
  const aL = split(L).map(kk);
  const aR = split(R).map(kk);
  const onlyL = aL.filter((x) => !aR.includes(x));
  const onlyR = aR.filter((x) => !aL.includes(x));
  // multiset diff
  const count = (arr: string[]) => {
    const m = new Map<string, number>();
    for (const x of arr) m.set(x, (m.get(x) ?? 0) + 1);
    return m;
  };
  const cL = count(aL);
  const cR = count(aR);
  const added: string[] = [];
  const removed: string[] = [];
  for (const [k, v] of cR) {
    const d = v - (cL.get(k) ?? 0);
    if (d > 0) for (let n = 0; n < d; n++) added.push(k);
  }
  for (const [k, v] of cL) {
    const d = v - (cR.get(k) ?? 0);
    if (d > 0) for (let n = 0; n < d; n++) removed.push(k);
  }
  console.log('added', added);
  console.log('removed', removed);
  console.log('same multiset', added.length === 0 && removed.length === 0, 'direct', hop(L, R));
}

// Probe add nPs one-at-a-time
console.log('\n=== nPs add ===');
{
  const L = steps[4]!;
  const a = split(L);
  a.splice(
    a.findIndex((x) => kk(x) === 'r_10\\Pu') + 1,
    0,
    'r_1 \\nPs r_10'
  );
  console.log('add nPs r1', hop(L, join(a)));
  console.log(
    'mini 193',
    hop(',r_1 \\Pc r_10,r_10 \\Pu,r_1 \\nPu,', ',r_1 \\Pc r_10,r_10 \\Pu,r_1 \\nPu,r_1 \\nPs r_10,')
  );
  console.log(
    'mini 196-style n',
    hop(',r_1 \\nPu,r_10 \\Pu,r_1 \\Pc r_10,', ',r_1 \\nPu,r_10 \\Pu,r_1 \\nPs r_10,')
  );
  console.log(
    '199?',
    hop(',r_1 \\nPu,r_10 \\Pu,', ',r_1 \\nPu,r_10 \\Pu,r_1 \\nPs r_10,')
  );
  console.log(
    'with both nPu',
    hop(
      ',\\In \\Ps r_1,r_1 \\nPu,r_10 \\Pu,r_2 \\nPu,r_20 \\Pu,r_1 \\Pc r_10,r_2 \\Pc r_20,',
      ',\\In \\Ps r_1,r_1 \\nPu,r_10 \\Pu,r_1 \\nPs r_10,r_2 \\nPu,r_20 \\Pu,r_2 \\Pc r_20,'
    )
  );
}

// Probe Pne add
console.log('\n=== Pne add ===');
{
  const L = steps[32]!;
  const a = split(L);
  a.splice(a.findIndex((x) => kk(x) === 'Cpo(r_20)') + 1, 0, 'r_1 \\Pne r_2');
  console.log('add Pne after Cpo', hop(L, join(a)));
  console.log('dup Pne', hop(',r_1 \\Pne r_2,', ',r_1 \\Pne r_2,r_1 \\Pne r_2,'));
}

// Probe On/Op drop
console.log('\n=== On Op drop ===');
{
  console.log('release On Op?', hop(',r_1 \\On,r_1 \\Op,', ','));
  console.log('On Op Os', hop(',r_1 \\On,r_1 \\Op,r_1 \\Os,', ',r_1 \\Os,'));
  console.log('just Op drop', hop(',r_1 \\Op,', ','));
  console.log('On Op adjacent release', hop(',r_1 \\On,r_1 \\Op,', ',r_1 \\On,'));
}
