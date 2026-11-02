import { just, stepsFor, hypFor, ensure } from './ch18-lab';
import { E, Bb, IPs, IPn, inP, jnP, iOn, RC, jP } from './ch18-notation';
import { matchesOuterNpuDropFromArm } from '../src/inferenceRules/caseFocus';

const r = String.raw;
const Rk = 'Rc(i;k)';
const kP = r`k \Pu`;
const A = [Rk, RC, jP, kP];
const mid = E(inP, IPs, Bb(jP, A, [inP, Rk, jnP, RC, jP, kP]));
const to = E(inP, IPs, Bb(jP, A, [Rk, jnP, RC, jP, kP]));
console.log('54 helper', matchesOuterNpuDropFromArm(ensure(mid), ensure(to)));
console.log('54 just', just(54, mid, to, hypFor(54, 1)));

const from53 = stepsFor(53, 'then', 0)[14]!;
const to53 = stepsFor(53, 'then', 0)[15]!;
const t0 = E(IPn, inP, Bb(jP, [inP, iOn, RC, jP], [inP, iOn, jnP, RC, jP]));
console.log('53 from->t0', just(53, from53, t0, hypFor(53, 0)));
console.log('53 helper t0->to', matchesOuterNpuDropFromArm(ensure(t0), ensure(to53)));
console.log('53 just t0->to', just(53, t0, to53, hypFor(53, 0)));
console.log('53 just from->to', just(53, from53, to53, hypFor(53, 0)));
