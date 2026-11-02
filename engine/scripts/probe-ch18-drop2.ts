import { just, stepsFor, hypFor, ensure, checkPath } from './ch18-lab';
import { E, Bb, IPs, IPn, inP, jnP, iOn, jOn, RC, jP } from './ch18-notation';

const r = String.raw;
const hyp54 = hypFor(54, 1);
const Rk = 'Rc(i;k)';
const kP = r`k \Pu`;
const A = [Rk, RC, jP, kP];
const mid = E(inP, IPs, Bb(jP, A, [inP, Rk, jnP, RC, jP, kP]));
const to = E(inP, IPs, Bb(jP, A, [Rk, jnP, RC, jP, kP]));

// Path: dup outer → jnubifi consume one into both arms → drop one false dup → jnubifi pull → collapse
const p1 = E(inP, inP, IPs, Bb(jP, A, [inP, Rk, jnP, RC, jP, kP]));
const p2 = E(inP, IPs, Bb(jP, [inP, ...A], [inP, inP, Rk, jnP, RC, jP, kP]));
const p3 = E(inP, IPs, Bb(jP, [inP, ...A], [inP, Rk, jnP, RC, jP, kP]));
const p4 = E(inP, inP, IPs, Bb(jP, A, [Rk, jnP, RC, jP, kP]));
console.log('54 path');
checkPath(54, [mid, p1, p2, p3, p4, to], hyp54);

// alt: after p2, collapse false dups differently
const p2b = E(inP, IPs, Bb(jP, [inP, ...A], [inP, jnP, Rk, RC, jP, kP]));
console.log('\n54 alt p2->p2b', just(54, p2, p2b, hyp54));
console.log('p2b->p3', just(54, p2b, p3, hyp54));

// 53: both arms have inP
const hyp53 = hypFor(53, 0);
const from53 = stepsFor(53, 'then', 0)[14]!;
const to53 = stepsFor(53, 'then', 0)[15]!;
console.log('\n53 from', ensure(from53));
console.log('53 to  ', ensure(to53));

const q0 = E(IPn, inP, Bb(jP, [inP, iOn, RC, jP], [inP, iOn, jnP, RC, jP]));
const q1 = E(IPn, inP, inP, Bb(jP, [iOn, RC, jP], [iOn, jnP, RC, jP]));
const q2 = E(IPn, inP, Bb(jP, [inP, iOn, RC, jP], [iOn, jnP, RC, jP])); // want = to53 after reorder?
console.log('53 path align+pull+push-true');
checkPath(53, [from53, q0, q1], hyp53);
console.log('q1->q2 (push one into true only?)', just(53, q1, q2, hyp53));
console.log('q2->to53', just(53, q2, to53, hyp53));

// try: reorder false inP to front, then somehow
const q0b = E(IPn, inP, Bb(jP, [inP, iOn, RC, jP], [inP, jnP, iOn, RC, jP]));
console.log('from->q0b', just(53, from53, q0b, hyp53));
console.log('q0b->q0', just(53, q0b, q0, hyp53));
