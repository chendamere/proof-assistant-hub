import { just, fingerprint } from './ch24-lab.ts';
import fs from 'fs';

const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8')) as {
  proofs: Record<string, Array<{
    base: string[];
    then: string[];
    hypothesis: { left: string; right: string };
    conclusion: { left: string; right: string };
  }>>;
};
const key = Object.keys(ind.proofs).find((k) => k.includes('Delete_Node_Function::32::'))!;
const p = ind.proofs[key]![0]!;
console.log('base', p.base.length);
for (let i = 0; i < p.base.length - 1; i++) {
  const j = just(32, p.base[i]!, p.base[i + 1]!);
  console.log('base', i, j ?? 'FAIL');
  if (!j) {
    console.log(' L', fingerprint(p.base[i]!));
    console.log(' R', fingerprint(p.base[i + 1]!));
  }
}
console.log('hyp', just(32, p.hypothesis.left, p.hypothesis.right) ?? 'FAIL');
console.log('then', p.then.length);
let thenFails = 0;
for (let i = 0; i < p.then.length - 1; i++) {
  const j = just(32, p.then[i]!, p.then[i + 1]!);
  if (!j) {
    thenFails++;
    console.log('then FAIL', i);
    console.log(' L', fingerprint(p.then[i]!));
    console.log(' R', fingerprint(p.then[i + 1]!));
  }
}
console.log('thenFails', thenFails);
console.log('conclusion', just(32, p.conclusion.left, p.conclusion.right) ?? 'FAIL');
console.log('base steps', p.base.map(fingerprint));
