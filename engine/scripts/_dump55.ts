import { dumpFails, stepsFor, hypFor } from './ch27-lab.ts';

console.log('base0', stepsFor(55, 'base', 0)?.length);
console.log('then0', stepsFor(55, 'then', 0)?.length);
console.log('base1', stepsFor(55, 'base', 1)?.length);
console.log('then1', stepsFor(55, 'then', 1)?.length);
console.log('base2', stepsFor(55, 'base', 2)?.length);
console.log('then2', stepsFor(55, 'then', 2)?.length);
console.log('base3', stepsFor(55, 'base', 3)?.length);
console.log('then3', stepsFor(55, 'then', 3)?.length);
console.log('hyp0', !!hypFor(55, 0));
console.log('hyp1', !!hypFor(55, 1));
console.log('hyp2', !!hypFor(55, 2));
console.log('hyp3', !!hypFor(55, 3));

for (let p = 0; p < 4; p++) {
  console.log(`\n===== proof ${p} base =====`);
  dumpFails(55, 'base', p);
  console.log(`\n===== proof ${p} then =====`);
  dumpFails(55, 'then', p);
}
