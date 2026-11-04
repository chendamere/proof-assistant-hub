import fs from 'fs';
import { just, fingerprint, ensure } from './ch26-lab';

const path = JSON.parse(fs.readFileSync('out/ch26-38-path11.json', 'utf8')) as string[];
const R =
  ',r_1 \\Pne r_2,r_1 \\Ps r_10,r_2 \\Ps r_20,r_10 \\Pu,r_20 \\Pu,r_1 \\nPc r_2,Cpo(r_1),r_1 \\Oc n_1,n_1 \\On,n_1 \\Pu,n_1 \\Os,Cpo(r_2),r_2 \\Oc n_2,n_2 \\On,n_2 \\Pu,n_2 \\Os,';

function hop(a: string, b: string) {
  return just(38, a, b, null);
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

let cur = path[path.length - 1]!;
console.log('from', fingerprint(cur));

// f6: r1 Oc n1, Cpo(r1) -> Cpo(r1), r1 Oc n1
{
  const a = split(cur);
  const i = a.findIndex((x, idx) => kk(x) === 'r_1\\Ocn_1' && kk(a[idx + 1] ?? '') === 'Cpo(r_1)');
  console.log('i', i);
  [a[i], a[i + 1]] = [a[i + 1]!, a[i]!];
  const next = join(a);
  console.log('f6 r1', hop(cur, next));
  cur = next;
  path.push(cur);
}
{
  const a = split(cur);
  const i = a.findIndex((x, idx) => kk(x) === 'r_2\\Ocn_2' && kk(a[idx + 1] ?? '') === 'Cpo(r_2)');
  [a[i], a[i + 1]] = [a[i + 1]!, a[i]!];
  const next = join(a);
  console.log('f6 r2', hop(cur, next));
  cur = next;
  path.push(cur);
}
console.log('cur', fingerprint(cur));
console.log('R  ', fingerprint(R));
console.log('match', fingerprint(cur) === fingerprint(R));
if (fingerprint(cur) !== fingerprint(R)) {
  console.log('reorder', hop(cur, R));
}
fs.writeFileSync('out/ch26-38-path11.json', JSON.stringify(path.map(fingerprint), null, 2));
console.log('len', path.length);
