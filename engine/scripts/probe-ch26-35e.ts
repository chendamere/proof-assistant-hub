import { just, ensure, fingerprint, hypFor, stepsFor, checkPath } from './ch26-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const hyp = hypFor(35)!;
const then = stepsFor(35, 'then');

console.log('then n', then.length);
for (let i = 0; i < then.length; i++) console.log(i, fingerprint(then[i]!).slice(0, 120));

console.log('\nchecking...');
const fails: number[] = [];
for (let i = 0; i < then.length - 1; i++) {
  process.stdout.write(` ${i}`);
  const a = then[i]!;
  const b = then[i + 1]!;
  // fast path: derived first
  if (fingerprint(a) === fingerprint(b) || matchesDerivedBbTransition(a, b)) {
    continue;
  }
  const j = just(35, a, b, hyp);
  if (!j) {
    fails.push(i);
    console.log(`\nFAIL ${i}`);
    console.log(' L', fingerprint(a));
    console.log(' R', fingerprint(b));
  }
}
console.log('\nfails', fails);

// Build repaired path for fail 4 region
const path4 = [
  then[4]!,
  ',\\In \\Ps i,i \\nPc r,i \\nPu,j \\nPc r,\\Bb{j \\Pu}{,j \\Pu,Cpo(r),}{,i \\On,j \\On,Rc(i;j),Cpo(r),},',
  then[5]!,
].map(ensure);
console.log('\npath4');
checkPath(35, path4, true, hyp);
