import { just, fingerprint } from './ch24-lab';

// then-branch early hops
const hops: [string, string][] = [
  [',i \\nPu,\\In \\Ps i,R(i),Del(j),', ',\\In \\Ps i,i \\nPu,R(i),Del(j),'],
  [',\\In \\Ps i,i \\nPu,R(i),Del(j),', ',\\In \\Ps i,i \\nPu,i \\On,R(i),Del(j),'],
  [',\\In \\Ps i,i \\nPu,i \\On,R(i),Del(j),', ',\\In \\Ps i,i \\On,i \\nPu,R(i),Del(j),'],
  [',\\In \\Ps i,i \\On,i \\nPu,R(i),Del(j),', ',i \\nPu,i \\On,\\In \\Ps i,R(i),Del(j),'],
  [',i \\nPu,i \\On,\\In \\Ps i,R(i),Del(j),', ',i \\nPu,i \\On,\\In \\Pn i,R(i),Del(j),'],
  [',i \\nPu,i \\On,\\In \\Pn i,R(i),Del(j),', ',i \\nPu,i \\On,\\In \\Pn i,Del(j),R(i),'],
  [',i \\nPu,i \\On,\\In \\Pn i,Del(j),R(i),', ',i \\nPu,\\In \\Ps i,i \\On,Del(j),R(i),'],
  [',i \\nPu,\\In \\Ps i,i \\On,Del(j),R(i),', ',\\In \\Ps i,i \\nPu,i \\On,Del(j),R(i),'],
];
for (const [a, b] of hops) {
  console.log(just(32, a, b) ?? 'FAIL', fingerprint(a).slice(0, 50), '=>', fingerprint(b).slice(0, 50));
}
