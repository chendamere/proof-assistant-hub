import { just, fingerprint } from './ch24-lab.ts';

const pairs: [string, string][] = [
  // symmetry / Pn=>Ps
  [',k \\Ps j,', ',j \\Ps k,'],
  [',j \\Ps k,', ',k \\Ps j,'],
  [',j \\Pn k,', ',j \\Pn k,k \\Ps j,'],
  [',j \\Pn k,Del(j),', ',j \\Pn k,k \\Ps j,Del(j),'],
  [',j \\Pn k,Del(j),k \\Ps j,j \\Oc n,', ',j \\Pn k,Del(j),j \\Ps k,j \\Oc n,'],
  [',j \\Pn k,Del(j),k \\Ps j,j \\Oc n,', ',j \\Pn k,Del(j),k \\Ps j,k \\Oc n,'],
  // full candidate path with k Ps j
  [',j \\Pn k,Del(j),j \\Oc n,', ',j \\Pn k,Del(j),k \\Ps j,j \\Oc n,'],
  [',j \\Pn k,Del(j),k \\Ps j,j \\Oc n,', ',j \\Pn k,k \\Ps j,Del(j),j \\Oc n,'],
  [',j \\Pn k,k \\Ps j,Del(j),j \\Oc n,', ',j \\Pn k,k \\Ps j,Del(j),k \\Oc n,'],
  [',j \\Pn k,k \\Ps j,Del(j),k \\Oc n,', ',j \\Pn k,Del(j),k \\Oc n,'],
  [',j \\Pn k,Del(j),k \\Oc n,', ',j \\Pn k,k \\Oc n,Del(j),'],
  // via nPu scaffolding like thm 23
  [',j \\Pn k,Del(j),j \\Oc n,', ',j \\Oc n,j \\Pn k,Del(j),'],
  [',j \\Pn k,j \\Oc n,Del(j),', ',j \\Oc n,j \\Pn k,Del(j),'],
  [',j \\Oc n,j \\Pn k,Del(j),', ',j \\Oc n,j \\Pn k,j \\nPu,Del(j),'],
  [',j \\Oc n,j \\Pn k,j \\nPu,Del(j),', ',j \\Oc n,j \\nPu,j \\Pn k,Del(j),'],
  [',j \\Oc n,j \\nPu,j \\Pn k,Del(j),', ',j \\Oc n,j \\nPu,j \\Pn k,j \\Pnm k,Del(j),'],
  [',j \\Oc n,j \\nPu,j \\Pn k,j \\Pnm k,Del(j),', ',j \\Oc n,j \\nPu,j \\Pn k,j \\Pnm k,k \\nPs j,Del(j),'],
  [',j \\Oc n,j \\nPu,j \\Pn k,j \\Pnm k,k \\nPs j,Del(j),', ',j \\Oc n,j \\nPu,j \\Pn k,j \\Pnm k,k \\nPs j,k \\Ps j,Del(j),'],
  [',j \\Oc n,j \\nPu,j \\Pn k,j \\Pnm k,k \\nPs j,k \\Ps j,Del(j),', ',j \\Oc n,j \\nPu,j \\Pn k,j \\Pnm k,k \\nPs j,k \\Ps j,k \\Oc?,'],
];

for (const [a, b] of pairs) {
  if (b.includes('?')) continue;
  console.log(just(31, a, b) ?? 'FAIL', '::', fingerprint(a), '=>', fingerprint(b));
}

// Try building full path with k Ps j
console.log('\n## path k Ps j');
const path = [
  ',j \\Pn k,j \\Oc n,Del(j),',
  ',j \\Pn k,Del(j),j \\Oc n,',
  ',j \\Pn k,Del(j),k \\Ps j,j \\Oc n,',
  ',j \\Pn k,Del(j),k \\Ps j,k \\Oc n,', // does subst work with k Ps j?
  ',j \\Pn k,Del(j),k \\Oc n,',
  ',j \\Pn k,k \\Oc n,Del(j),',
];
for (let i = 0; i < path.length - 1; i++) {
  console.log(i, just(31, path[i]!, path[i + 1]!) ?? 'FAIL');
}

// Can subst-identical-copy use k Ps j?
console.log('subst kPsj', just(31, ',k \\Ps j,j \\Oc n,', ',k \\Ps j,k \\Oc n,'));
console.log('subst jPsk', just(31, ',j \\Ps k,j \\Oc n,', ',j \\Ps k,k \\Oc n,'));

// 32 base short path
console.log('\n## 32 short', just(32, ',i \\Pu,R(i),Del(j),', ',i \\Pu,Del(j),R(i),'));

const bp = [
  ',i \\Pu,R(i),Del(j),',
  ',i \\Pu,Del(j),',
  ',i \\Pu,i \\Pu,Del(j),',
  ',i \\Pu,i \\Pu,R(i),Del(j),',
  ',i \\Pu,R(i),Del(j),', // cycle - bad
];
// better:
const bp2 = [
  ',i \\Pu,R(i),Del(j),',
  ',i \\Pu,Del(j),R(i),',
];
console.log('short path', just(32, bp2[0]!, bp2[1]!));

// verify contiguous path to same end if short fails somehow for induction framing
const bp3 = [
  ',i \\Pu,R(i),Del(j),',
  ',i \\Pu,Del(j),',
  ',i \\Pu,i \\Pu,Del(j),',
  ',i \\Pu,i \\Pu,R(i),Del(j),',
  ',i \\Pu,i \\Pu,Del(j),R(i),',
  ',i \\Pu,Del(j),R(i),',
];
console.log('\n## 32 long');
for (let i = 0; i < bp3.length - 1; i++) {
  console.log(i, just(32, bp3[i]!, bp3[i + 1]!) ?? 'FAIL', fingerprint(bp3[i]!), '=>', fingerprint(bp3[i + 1]!));
}
