import { just, ensure, stepsFor, hypFor, dumpFails } from './ch26-lab';

const hyp = hypFor(38);
function hop(a: string, b: string) {
  const j = just(38, a, b, hyp);
  return j && j !== 'thm-empty-branch-null' ? j : null;
}
function split(expr: string): string[] {
  const s = ensure(expr);
  const items: string[] = [];
  let depth = 0, start = 0;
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

const steps = stepsFor(38, 'then');
const fails: number[] = [];
for (let i = 0; i + 1 < steps.length; i++) {
  if (!hop(steps[i]!, steps[i + 1]!)) fails.push(i);
}
console.log('fails', fails);

for (const i of fails) {
  const A = split(steps[i]!), B = split(steps[i + 1]!);
  const ca = new Map<string, number>(), cb = new Map<string, number>();
  A.forEach((x) => ca.set(kk(x), (ca.get(kk(x)) ?? 0) + 1));
  B.forEach((x) => cb.set(kk(x), (cb.get(kk(x)) ?? 0) + 1));
  const drop: string[] = [], add: string[] = [];
  for (const [k, n] of ca) {
    const d = n - (cb.get(k) ?? 0);
    for (let t = 0; t < d; t++) drop.push(k);
  }
  for (const [k, n] of cb) {
    const d = n - (ca.get(k) ?? 0);
    for (let t = 0; t < d; t++) add.push(k);
  }
  console.log('\n===', i, '===');
  console.log('drop', drop);
  console.log('add', add);
}

// Probe fail 4: add nPs beside nPu+Pc
{
  const L = steps[4]!, R = steps[5]!;
  // one at a time
  const mid1 =
    ',\\In \\Ps r_1,r_1 \\Pne r_2,r_1 \\Pc r_10,r_2 \\Pc r_20,r_1 \\nPc r_2,r_1 \\nPu,r_10 \\Pu,r_1 \\nPs r_10,r_2 \\nPu,r_20 \\Pu,Cpo(r_10),Cpo(r_20),';
  console.log('\n4 add r1 nPs', hop(L, mid1));
  console.log('4 mid1->R', hop(mid1, R));
  // try connectivity style: nPu, Pc => nPu, nPs, Pc
  console.log(
    'min add nPs',
    hop(
      ',r_1 \\nPu,r_10 \\Pu,r_1 \\Pc r_10,',
      ',r_1 \\nPu,r_10 \\Pu,r_1 \\Pc r_10,r_1 \\nPs r_10,',
    ),
  );
  console.log(
    'min add nPs2',
    hop(',r_1 \\Pc r_10,r_10 \\Pu,', ',r_1 \\Pc r_10,r_10 \\Pu,r_1 \\nPs r_10,'),
  );
  console.log(
    'min add nPs3',
    hop(',r_1 \\nPu,r_1 \\Pc r_10,', ',r_1 \\nPu,r_1 \\Pc r_10,r_1 \\nPs r_10,'),
  );
}
