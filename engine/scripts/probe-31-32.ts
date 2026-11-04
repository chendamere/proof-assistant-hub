import { just, fingerprint } from './ch24-lab.ts';

console.log('=== 31 ===');
const p31: [string, string][] = [
  [',j \\Pn k,', ',j \\Pn k,j \\Ps k,'],
  [',j \\Pn k,Del(j),', ',j \\Pn k,j \\Ps k,Del(j),'],
  [',j \\Pn k,Del(j),', ',j \\Pn k,Del(j),j \\Ps k,'],
  [',j \\Pn k,j \\Oc n,Del(j),', ',j \\Pn k,Del(j),j \\Oc n,'],
  [',j \\Pn k,Del(j),j \\Oc n,', ',j \\Pn k,k \\Oc n,Del(j),'],
  [',j \\Pn k,j \\Oc n,Del(j),', ',j \\Pn k,k \\Oc n,Del(j),'],
  [',j \\Pn k,', ',k \\Ps j,'],
  [',j \\Pn k,', ',j \\Ps k,'],
  [',j \\Pn k,Del(j),', ',j \\Ps k,Del(j),'],
  [',j \\Pn k,Del(j),j \\Oc n,', ',j \\Ps k,Del(j),j \\Oc n,'],
  [',j \\Pn k,Del(j),j \\Oc n,', ',j \\Pn k,Del(j),k \\Ps j,j \\Oc n,'],
  [',j \\Pn k,Del(j),j \\Oc n,', ',j \\Pn k,j \\nPu,Del(j),j \\Oc n,'],
  [',j \\Pn k,j \\nPu,Del(j),j \\Oc n,', ',j \\Pn k,j \\nPu,j \\Pnm k,Del(j),j \\Oc n,'],
  [',j \\Pn k,j \\nPu,j \\Pnm k,Del(j),j \\Oc n,', ',j \\Pn k,j \\nPu,j \\Pnm k,k \\nPs j,Del(j),j \\Oc n,'],
  [',j \\Pn k,j \\nPu,j \\Pnm k,k \\nPs j,Del(j),j \\Oc n,', ',j \\Pn k,j \\nPu,j \\Pnm k,k \\nPs j,Del(j),k \\Ps j,j \\Oc n,'],
  [',j \\Pn k,j \\nPu,j \\Pnm k,k \\nPs j,Del(j),k \\Ps j,j \\Oc n,', ',j \\Pn k,j \\nPu,j \\Pnm k,k \\nPs j,Del(j),k \\Ps j,k \\Oc n,'],
  // reverse from goal
  [',j \\Pn k,k \\Oc n,Del(j),', ',j \\Pn k,Del(j),k \\Oc n,'],
  [',j \\Pn k,Del(j),k \\Oc n,', ',j \\Pn k,Del(j),j \\Ps k,k \\Oc n,'],
  [',j \\Pn k,Del(j),j \\Ps k,k \\Oc n,', ',j \\Pn k,j \\Ps k,Del(j),k \\Oc n,'],
  [',j \\Pn k,j \\Ps k,Del(j),k \\Oc n,', ',j \\Pn k,j \\Ps k,k \\Oc n,Del(j),'],
  [',j \\Pn k,j \\Ps k,k \\Oc n,Del(j),', ',j \\Pn k,k \\Oc n,Del(j),'],
];
for (const [a, b] of p31) console.log(just(31, a, b), '::', fingerprint(a), '=>', fingerprint(b));

console.log('\n=== 32 base rewrite ===');
// Working path idea: duplicate Pu contiguous, add R, drop one Pu
const path = [
  ',i \\Pu,Del(j),',
  ',i \\Pu,i \\Pu,Del(j),', // dup contiguous - WORKS
  ',i \\Pu,i \\Pu,Del(j),R(i),', // add R after Del? or
];
console.log('dup', just(32, path[0]!, path[1]!));
console.log('add R after Del', just(32, ',i \\Pu,i \\Pu,Del(j),', ',i \\Pu,i \\Pu,Del(j),R(i),'));
console.log('add R between', just(32, ',i \\Pu,i \\Pu,Del(j),', ',i \\Pu,i \\Pu,R(i),Del(j),'));
console.log('add R via thm', just(32, ',i \\Pu,i \\Pu,Del(j),', ',i \\Pu,R(i),i \\Pu,Del(j),'));
// From i Pu, i Pu, Del: apply R on second Pu -> i Pu, R(i), Del? No that's replace.
// Path: i Pu, Del -> i Pu, i Pu, Del -> i Pu, R(i), i Pu, Del? 
console.log('R on first of two?', just(32, ',i \\Pu,i \\Pu,Del(j),', ',i \\Pu,R(i),Del(j),')); // drop one via R?
console.log('R replace second', just(32, ',i \\Pu,i \\Pu,Del(j),', ',i \\Pu,R(i),Del(j),'));

const basePath = [
  ',i \\Pu,R(i),Del(j),', // start after first TeX step already dropped R? 
];
// TeX:
// , i Pu, R(i), Del(j),
// Rq, i Pu, Del(j),           // drop R - works thm-R-i-null
// Rq, i Pu, Del(j), i Pu,     // FAIL - non-contiguous dup
// Rq, i Pu, Del(j), i Pu, R(i),
// Rq, i Pu, Del(j), R(i),

// Fixed path:
// , i Pu, R(i), Del(j),
// Rq, i Pu, Del(j),
// Rq, i Pu, i Pu, Del(j),      // contiguous dup
// Rq, i Pu, i Pu, Del(j), R(i), // or i Pu, R(i), Del via absorbing one Pu into R?
// Rq, i Pu, Del(j), R(i),

console.log('\nbase fixed path:');
const bp = [
  ',i \\Pu,R(i),Del(j),',
  ',i \\Pu,Del(j),',
  ',i \\Pu,i \\Pu,Del(j),',
  ',i \\Pu,i \\Pu,Del(j),R(i),',
  ',i \\Pu,Del(j),R(i),',
];
for (let i = 0; i < bp.length - 1; i++) {
  console.log(i, just(32, bp[i]!, bp[i + 1]!), fingerprint(bp[i]!), '=>', fingerprint(bp[i + 1]!));
}

// alt: after dup, apply R on contiguous i Pu to get R(i) replacing one
console.log('alt R absorb', just(32, ',i \\Pu,i \\Pu,Del(j),', ',i \\Pu,R(i),Del(j),'));
console.log('alt2', just(32, ',i \\Pu,i \\Pu,Del(j),', ',R(i),i \\Pu,Del(j),'));
console.log('reorder R past Del', just(32, ',i \\Pu,R(i),Del(j),', ',i \\Pu,Del(j),R(i),'));
console.log('from start reorder', just(32, ',i \\Pu,R(i),Del(j),', ',i \\Pu,Del(j),R(i),'));
