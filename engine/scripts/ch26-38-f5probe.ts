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

dumpFails(38, 'base');
const steps = stepsFor(38, 'base');

console.log('\nmini f5 variants:');
const variants: [string, string][] = [
  [',r_1 \\Ps r_10,r_1 \\Pu,r_10 \\Pu,Cpo(r_1),', ',r_1 \\Ps r_10,r_1 \\Pu,r_10 \\Pu,Cpo(r_10),'],
  [',r_1 \\Pu,r_10 \\Pu,r_1 \\Ps r_10,Cpo(r_1),', ',r_1 \\Pu,r_10 \\Pu,r_1 \\Ps r_10,Cpo(r_10),'],
  [',r_1 \\Pu,r_10 \\Pu,r_1 \\Ps r_10,Cpo(r_1),Cpo(r_2),', ',r_1 \\Pu,r_10 \\Pu,r_1 \\Ps r_10,Cpo(r_10),Cpo(r_2),'],
  [
    ',r_1 \\Pne r_2,r_1 \\Ps r_10,r_2 \\Ps r_20,r_10 \\Pu,r_20 \\Pu,r_1 \\Pu,r_2 \\Pu,r_1 \\nPc r_2,Cpo(r_1),Cpo(r_2),r_1 \\Pne r_2,',
    ',r_1 \\Pne r_2,r_1 \\Ps r_10,r_2 \\Ps r_20,r_10 \\Pu,r_20 \\Pu,r_1 \\Pu,r_2 \\Pu,r_1 \\nPc r_2,Cpo(r_10),Cpo(r_2),r_1 \\Pne r_2,',
  ],
];
for (const [a, b] of variants) console.log(hop(a, b), fp(a).slice(0, 60));

console.log('\nclean pivots:');
for (let i = 0; i < steps.length; i++) {
  const s = fp(steps[i]!);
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
    console.log('clean', i, s);
    const a = split(s);
    const j = a.findIndex((x) => kk(x) === 'Cpo(r_1)');
    a[j!] = 'Cpo(r_10)';
    console.log(' f5', hop(s, join(a)));
  }
}
