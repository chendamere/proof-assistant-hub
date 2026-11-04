import { stepsFor, fingerprint as fp, just, hypFor } from './ch27-lab';
const s = stepsFor(81, 'then', 1).map(fp);
const hyp = hypFor(81, 1);
for (const i of [129, 130, 131, 132, 133]) {
  console.log('====', i);
  console.log(s[i]);
}
const alt =
  s[130]!.replace(
    'IsCpo(i;r_10),Rcpo(i;r_10),r_1',
    'IsCpo(i;r_10),r_10 \\Pu,Rcpo(i;r_10),r_1'
  );
// careful replace
import { ensure } from './ch27-lab';
function split(expr: string): string[] {
  const str = ensure(expr);
  const items: string[] = [];
  let depth = 0,
    start = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i] === '{') depth++;
    else if (str[i] === '}') depth--;
    else if (str[i] === ',' && depth === 0) {
      const p = str.slice(start, i).trim();
      if (p) items.push(p);
      start = i + 1;
    }
  }
  return items;
}
function join(items: string[]) {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');
const A = split(s[130]!);
const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
const n = [...A];
n.splice(iIs + 1, 0, 'r_10 \\Pu');
const alt131 = fp(join(n));
console.log('alt131', alt131);
console.log('130→alt', just(81, s[130]!, alt131, hyp));
