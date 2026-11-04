import { just, fingerprint, hypFor, stepsFor, ensure } from './ch26-lab';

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
const steps = stepsFor(38, 'then');

// nPs add on full L4
{
  const L = steps[4]!;
  const a = split(L);
  // cluster r1: move nPu and r10 Pu next to Pc
  // Current order: In Ps, Pne, Pc10, Pc20, nPc, nPu, r10Pu, nPu2, r20Pu, Cpos
  // Want: ... Pc10, nPu, r10Pu ... then insert nPs
  const iPc = a.findIndex((x) => kk(x) === 'r_1\\Pcr_10');
  const iNpu = a.findIndex((x) => kk(x) === 'r_1\\nPu');
  const iPu = a.findIndex((x) => kk(x) === 'r_10\\Pu');
  console.log('positions', { iPc, iNpu, iPu });
  // Build clustered manually
  const clustered =
    ',\\In \\Ps r_1,r_1 \\Pne r_2,r_1 \\Pc r_10,r_1 \\nPu,r_10 \\Pu,r_2 \\Pc r_20,r_1 \\nPc r_2,r_2 \\nPu,r_20 \\Pu,Cpo(r_10),Cpo(r_20),';
  console.log('reorder to cluster', hop(L, clustered));
  const withNps =
    ',\\In \\Ps r_1,r_1 \\Pne r_2,r_1 \\Pc r_10,r_1 \\nPs r_10,r_1 \\nPu,r_10 \\Pu,r_2 \\Pc r_20,r_1 \\nPc r_2,r_2 \\nPu,r_20 \\Pu,Cpo(r_10),Cpo(r_20),';
  console.log('add nPs on cluster', hop(clustered, withNps));
  console.log(
    'add nPs on original order',
    hop(
      L,
      join([
        ...split(L).slice(0, 6),
        'r_1 \\nPs r_10',
        ...split(L).slice(6),
      ])
    )
  );
}

// In Pn -> Ps
console.log('\nIn Pn/Ps');
console.log(hop(',\\In \\Pn r_1,r_1 \\On,', ',\\In \\Ps r_1,r_1 \\On,'));
console.log(hop(',r_1 \\On,\\In \\Pn r_1,', ',r_1 \\On,\\In \\Ps r_1,'));
console.log(hop(',\\In \\Pn r_1,', ',\\In \\Ps r_1,'));
// Looking at TeX 490-493: In Ps -> In Pn via being next to On
console.log(hop(',\\In \\Ps r_1,r_1 \\On,', ',\\In \\Pn r_1,r_1 \\On,'));
console.log(hop(',r_1 \\On,\\In \\Ps r_1,', ',r_1 \\On,\\In \\Pn r_1,'));

// nPc rename full
{
  const L = steps[56]!;
  console.log('\nnPc L', fp(L));
  const a = split(L);
  a[a.findIndex((x) => kk(x) === 'r_2\\nPcr_10')] = 'r_2 \\nPc r_1';
  console.log('rename1', hop(L, join(a)));
}

// drop nPs
{
  console.log(
    'drop nPs derived rev',
    hop(
      ',r_1 \\Pc r_10,r_1 \\nPs r_10,r_1 \\nPu,r_10 \\Pu,',
      ',r_1 \\Pc r_10,r_1 \\nPu,r_10 \\Pu,'
    )
  );
}
