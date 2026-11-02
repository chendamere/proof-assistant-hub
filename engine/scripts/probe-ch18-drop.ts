import { just, stepsFor, hypFor, ensure } from './ch18-lab';
import { E, Bb, IPs, inP, jnP, RC, jP } from './ch18-notation';

const r = String.raw;
const Rk = 'Rc(i;k)';
const kP = r`k \Pu`;
const A = [Rk, RC, jP, kP];
const mid = E(inP, IPs, Bb(jP, A, [inP, Rk, jnP, RC, jP, kP]));
const to = E(inP, IPs, Bb(jP, A, [Rk, jnP, RC, jP, kP]));
const from = stepsFor(54, 'then', 1)[19]!;
const hyp = hypFor(54, 1);
console.log('from', ensure(from));
console.log('mid ', ensure(mid));
console.log('to  ', ensure(to));
console.log('from->mid', just(54, from, mid, hyp));
console.log('mid->to', just(54, mid, to, hyp));

// put inP into true, then drop both / absorb
const m1 = E(inP, IPs, Bb(jP, [inP, ...A], [inP, Rk, jnP, RC, jP, kP]));
const m2 = E(inP, IPs, Bb(jP, [inP, ...A], [Rk, jnP, RC, jP, kP]));
console.log('mid->m1 (copy inP true)', just(54, mid, m1, hyp));
console.log('m1->m2 (drop false)', just(54, m1, m2, hyp));
console.log('m2->to (drop true)', just(54, m2, to, hyp));

// pull inP out of false next to outer (duplicate outer)
const m3 = E(inP, inP, IPs, Bb(jP, A, [Rk, jnP, RC, jP, kP]));
console.log('mid->m3 (pull false inP out)', just(54, mid, m3, hyp));
console.log('m3->to (drop dup outer)', just(54, m3, to, hyp));

// reorder false so inP is front then bifiu-style
const m4 = E(inP, IPs, Bb(jP, A, [inP, jnP, Rk, RC, jP, kP]));
console.log('mid->m4', just(54, mid, m4, hyp));
console.log('m4->to', just(54, m4, to, hyp));
console.log('m4->m3', just(54, m4, m3, hyp));

// also check 53 k=14
const s53 = stepsFor(53, 'then', 0);
console.log('\n53 len', s53.length);
for (const k of [13, 14, 15]) console.log(k, ensure(s53[k]!));
const hyp53 = hypFor(53, 0);
console.log('53 14->15', just(53, s53[14]!, s53[15]!, hyp53));
