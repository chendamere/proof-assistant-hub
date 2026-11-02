import { just, stepsFor, hypFor, ensure, checkPath } from './ch18-lab';
import { E, Bb, IPs, IPn, inP, jnP, iOn, RC, jP } from './ch18-notation';

const r = String.raw;
const hyp54 = hypFor(54, 1);
const Rk = 'Rc(i;k)';
const kP = r`k \Pu`;
const A = [Rk, RC, jP, kP];
const mid = E(inP, IPs, Bb(jP, A, [inP, Rk, jnP, RC, jP, kP]));
const to = E(inP, IPs, Bb(jP, A, [Rk, jnP, RC, jP, kP]));
const falseRest = [Rk, jnP, RC, jP, kP];

// swap IPs aside, jnubifi, drop false dup, pull, swap back
const a = E(IPs, inP, Bb(jP, A, [inP, ...falseRest]));
const b = E(IPs, Bb(jP, [inP, ...A], [inP, inP, ...falseRest]));
const c = E(IPs, Bb(jP, [inP, ...A], [inP, ...falseRest]));
const d = E(IPs, inP, Bb(jP, A, falseRest));
console.log('54 drop path');
checkPath(54, [mid, a, b, c, d, to], hyp54);

// 53: align inP front both arms, jnubifi pull, push into true only via... 
const hyp53 = hypFor(53, 0);
const from53 = stepsFor(53, 'then', 0)[14]!;
const to53 = stepsFor(53, 'then', 0)[15]!;
// reorder false: iOn, inP, jnP,... -> inP, iOn, jnP,...
const s0 = E(IPn, inP, Bb(jP, [inP, iOn, RC, jP], [inP, iOn, jnP, RC, jP]));
const s1 = E(IPn, Bb(jP, [inP, inP, iOn, RC, jP], [inP, inP, iOn, jnP, RC, jP])); // no - wrong

// Better for 53: false has inP, true has inP. Drop false only.
// Use: reorder both to front → already almost. 
// jnubifi needs outer. Outer has inP adjacent? from53: IPn, inP, Bb - yes inP next to Bb!
const t0 = E(IPn, inP, Bb(jP, [inP, iOn, RC, jP], [inP, iOn, jnP, RC, jP])); // align false
// jnubifi reverse would need BOTH arms to have inP at front - they do after align
const t1 = E(IPn, inP, inP, Bb(jP, [iOn, RC, jP], [iOn, jnP, RC, jP]));
// now push one inP into true only: use... bifiu adds to false. 
const t2 = E(IPn, inP, Bb(jP, [inP, iOn, RC, jP], [iOn, jnP, RC, jP]));
console.log('\n53');
console.log('from->t0', just(53, from53, t0, hyp53));
checkPath(53, [t0, t1], hyp53);
console.log('t1->t2', just(53, t1, t2, hyp53));
console.log('t2->to', just(53, t2, to53, hyp53));

// alt 53: dup outer first then jnubifi forward consuming one
const u0 = E(IPn, inP, inP, Bb(jP, [inP, iOn, RC, jP], [iOn, inP, jnP, RC, jP]));
const u0b = E(IPn, inP, inP, Bb(jP, [inP, iOn, RC, jP], [inP, iOn, jnP, RC, jP]));
console.log('from->u0b', just(53, from53, u0b, hyp53));
const u1 = E(IPn, inP, Bb(jP, [inP, inP, iOn, RC, jP], [inP, inP, iOn, jnP, RC, jP]));
console.log('u0b->u1 jnubifi', just(53, u0b, u1, hyp53));
