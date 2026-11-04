import { just, hypFor, checkPath, ensure, fingerprint, stepsFor } from './ch27-lab';

const hyp = hypFor(34);
const then = stepsFor(34, 'then');

// Continue from proven prefix through step 14, then park jnPs past nPu
const prefix = [
  fingerprint(then[5]!),
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,j \\nPs r,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  ',IsCpo(i;r),i \\nPu,\\In \\Ps i,j \\nPs r,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  ',IsCpo(i;r),\\In \\Ps i,i \\nPu,j \\nPs r,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  ',IsCpo(i;r),\\In \\Ps i,j \\nPs r,i \\nPu,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  ',IsCpo(i;r),j \\nPs r,\\In \\Ps i,i \\nPu,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  ',j \\nPs r,IsCpo(i;r),\\In \\Ps i,i \\nPu,Cpo(r),r \\On,i \\On,j \\On,Rcpo(i;r),',
  ',j \\nPs r,IsCpo(i;r),\\In \\Ps i,Cpo(r),i \\nPu,r \\On,i \\On,j \\On,Rcpo(i;r),',
  ',j \\nPs r,IsCpo(i;r),\\In \\Ps i,Cpo(r),r \\On,i \\nPu,i \\On,j \\On,Rcpo(i;r),',
  ',j \\nPs r,IsCpo(i;r),\\In \\Ps i,Cpo(r),r \\On,i \\On,i \\nPu,j \\On,Rcpo(i;r),',
  ',j \\nPs r,IsCpo(i;r),\\In \\Ps i,Cpo(r),r \\On,i \\On,j \\On,i \\nPu,Rcpo(i;r),',
  ',j \\nPs r,\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\On,j \\On,i \\nPu,Rcpo(i;r),',
  ',j \\nPs r,\\In \\Ps i,Cpo(r),r \\On,IsCpo(i;r),i \\On,j \\On,i \\nPu,Rcpo(i;r),',
  ',j \\nPs r,\\In \\Ps i,Cpo(r),r \\On,i \\On,IsCpo(i;r),j \\On,i \\nPu,Rcpo(i;r),',
  ',j \\nPs r,\\In \\Ps i,Cpo(r),r \\On,i \\On,j \\On,IsCpo(i;r),i \\nPu,Rcpo(i;r),',
];

// park jnPs to after nPu
const rest = [
  ',\\In \\Ps i,Cpo(r),r \\On,i \\On,j \\On,IsCpo(i;r),i \\nPu,j \\nPs r,Rcpo(i;r),', // need gradual bubble jnPs
];

console.log('prefix');
checkPath(34, prefix.map(ensure), true, hyp);

// gradual jnPs from front to after nPu
let cur = prefix[prefix.length - 1]!;
const bubble = [cur];
// jnPs is at index 0; move right until after nPu
const items = (s: string) => {
  const t = ensure(s).slice(1, -1);
  const out: string[] = [];
  let d = 0,
    b = '';
  for (const c of t) {
    if (c === '{' || c === '(') d++;
    if (c === '}' || c === ')') d--;
    if (c === ',' && d === 0) {
      if (b.trim()) out.push(b.trim());
      b = '';
    } else b += c;
  }
  if (b.trim()) out.push(b.trim());
  return out;
};
const join = (a: string[]) => ',' + a.join(',') + ',';
let arr = items(cur);
while (true) {
  const ji = arr.indexOf('j \\nPs r');
  const ni = arr.indexOf('i \\nPu');
  if (ji < 0 || ni < 0) break;
  if (ji > ni) break;
  if (ji + 1 >= arr.length) break;
  const n = arr.slice();
  [n[ji], n[ji + 1]] = [n[ji + 1]!, n[ji]!];
  const e = join(n);
  const j = just(34, join(arr), e, hyp);
  console.log('jnPs bubble', j ?? 'FAIL', fingerprint(e));
  if (!j) break;
  bubble.push(e);
  arr = n;
}

// from after jnPs past nPu: nPu past IsCpo, to front, arrange
const after = bubble[bubble.length - 1]!;
console.log('\nafter jnPs park', fingerprint(after));
const fin = [
  after,
  // expect: In, Cpo, r On, i On, j On, IsCpo, i nPu, j nPs, Rcpo  OR similar
];
console.log(
  'nPu past IsCpo',
  just(
    34,
    after,
    ',\\In \\Ps i,Cpo(r),r \\On,i \\On,j \\On,i \\nPu,IsCpo(i;r),j \\nPs r,Rcpo(i;r),',
    hyp
  ) ?? 'FAIL'
);
