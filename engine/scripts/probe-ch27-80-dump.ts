import { dumpFails, stepsFor } from './ch27-lab';

console.log('80 base0', dumpFails(80, 'base', 0));
console.log('80 then0', dumpFails(80, 'then', 0));
try {
  console.log('80 base1', dumpFails(80, 'base', 1));
  console.log('80 then1', dumpFails(80, 'then', 1));
} catch (e) {
  console.log('p1', (e as Error).message);
}
console.log('81 base', dumpFails(81, 'base', 0));
console.log('81 then', dumpFails(81, 'then', 0));
try {
  console.log('82 flat', dumpFails(82, 'flat'));
} catch (e) {
  console.log('82', (e as Error).message);
}
console.log('83 base', dumpFails(83, 'base', 0));
console.log('83 then', dumpFails(83, 'then', 0));
