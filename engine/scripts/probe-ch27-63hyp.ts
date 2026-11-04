import { hypFor, just, fingerprint as fp, stepsFor } from './ch27-lab';

const hyp = hypFor(63);
console.log('hyp L', hyp?.leftSide);
console.log('hyp R', hyp?.rightSide);
const then = stepsFor(63, 'then');
console.log('then0', fp(then[0]!));
console.log('then last', fp(then[then.length - 1]!));
const base = stepsFor(63, 'base');
console.log('base0', fp(base[0]!));
console.log('base last', fp(base[base.length - 1]!));

// What does thm 63 claim?
console.log('\ngoal from hyp context');
const hop = (a: string, b: string) => just(63, a, b, hyp);
console.log(
  'hyp apply bare',
  hop(
    ',\\In \\Pn i, i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0),',
    hyp!.rightSide
  )
);
