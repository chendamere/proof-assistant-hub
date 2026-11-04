import { just, hypFor, checkPath, ensure, fingerprint, stepsFor } from './ch27-lab';

const hyp = hypFor(34);
const base = stepsFor(34, 'base');
const then = stepsFor(34, 'then');

function split(expr: string): string[] {
  const s = ensure(expr);
  const inner = s.slice(1, -1);
  const out: string[] = [];
  let depth = 0,
    buf = '';
  for (const c of inner) {
    if (c === '{' || c === '(') depth++;
    if (c === '}' || c === ')') depth--;
    if (c === ',' && depth === 0) {
      if (buf.trim()) out.push(buf.trim());
      buf = '';
    } else buf += c;
  }
  if (buf.trim()) out.push(buf.trim());
  return out;
}
function join(items: string[]) {
  return ',' + items.join(',') + ',';
}

console.log('BASE');
base.forEach((s, i) => console.log(i, fingerprint(s)));

// base 0->1 gradual bubble i Pu right
let cur = split(base[0]!);

console.log('\nbase 0->1 bubble');
const path01 = [join(cur)];
for (let i = 0; i < 3; i++) {
  const n = cur.slice();
  [n[i], n[i + 1]] = [n[i + 1]!, n[i]!];
  const e = join(n);
  const j = just(34, path01[path01.length - 1]!, e);
  console.log(i, j ?? 'FAIL', fingerprint(e));
  if (!j) break;
  path01.push(e);
  cur = n;
}
console.log('reach target', fingerprint(path01[path01.length - 1]!) === fingerprint(base[1]!));

// base 1->2,2->3,3->4
console.log('\nbase middle');
for (let i = 1; i < 4; i++) {
  console.log(i + '->' + (i + 1), just(34, base[i]!, base[i + 1]!) ?? 'FAIL');
}

// base 4->5 reverse bubble
console.log('\nbase 4->5');
cur = split(base[4]!);
const path45 = [join(cur)];
// target: move i Pu from after j nPs to front
// L: IsCpo, j nPs, i Pu, Rcpo, j On
// R: i Pu, IsCpo, j nPs, Rcpo, j On
for (let step = 0; step < 5; step++) {
  const idx = cur.findIndex((x) => x === 'i \\Pu');
  if (idx <= 0) break;
  const n = cur.slice();
  [n[idx - 1], n[idx]] = [n[idx]!, n[idx - 1]!];
  const e = join(n);
  const j = just(34, path45[path45.length - 1]!, e);
  console.log(step, j ?? 'FAIL', fingerprint(e));
  if (!j) break;
  path45.push(e);
  cur = n;
}
console.log('reach', fingerprint(path45[path45.length - 1]!) === fingerprint(base[5]!));

// then 0->1 like thm27
console.log('\nTHEN 0->1 thm27-style');
const mids01 = [
  fingerprint(then[0]!),
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,j \\nPs r,j \\On,Rcpo(i;r),',
  ',IsCpo(i;r),i \\nPu,\\In \\Ps i,j \\nPs r,j \\On,Rcpo(i;r),',
  ',IsCpo(i;r),\\In \\Ps i,i \\nPu,j \\nPs r,j \\On,Rcpo(i;r),',
  ',IsCpo(i;r),\\In \\Ps i,j \\nPs r,i \\nPu,j \\On,Rcpo(i;r),',
  ',IsCpo(i;r),\\In \\Ps i,j \\nPs r,j \\On,i \\nPu,Rcpo(i;r),',
  fingerprint(then[1]!),
];
checkPath(34, mids01.map(ensure), true, hyp);
