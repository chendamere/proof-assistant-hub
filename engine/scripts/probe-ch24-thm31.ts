import { just, fingerprint } from './ch24-lab';

const path = [
  ',j \\Pn k,j \\Oc n,Del(j),',
  ',j \\Pn k,Del(j),j \\Oc n,',
  ',j \\Pn k,Del(j),k \\Ps j,j \\Oc n,',
  ',j \\Pn k,Del(j),k \\Ps j,k \\Oc n,',
  ',j \\Pn k,Del(j),k \\Oc n,',
  ',j \\Pn k,k \\Oc n,Del(j),',
];
for (let i = 0; i < path.length - 1; i++) {
  console.log(i, just(31, path[i]!, path[i + 1]!) ?? 'FAIL');
}

// alt with j Ps k
const path2 = [
  ',j \\Pn k,j \\Oc n,Del(j),',
  ',j \\Pn k,Del(j),j \\Oc n,',
  ',j \\Pn k,Del(j),k \\Ps j,j \\Oc n,',
  ',j \\Pn k,Del(j),k \\Ps j,k \\Oc n,',
  ',j \\Pn k,Del(j),j \\Ps k,k \\Oc n,',
  ',j \\Pn k,Del(j),k \\Oc n,',
  ',j \\Pn k,k \\Oc n,Del(j),',
];
console.log('\nalt:');
for (let i = 0; i < path2.length - 1; i++) {
  console.log(i, just(31, path2[i]!, path2[i + 1]!) ?? 'FAIL');
}
