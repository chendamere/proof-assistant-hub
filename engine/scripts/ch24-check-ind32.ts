import fs from 'fs';
import { just, fingerprint } from './ch24-lab.ts';

const key = 'Theorems_of_Delete_Node_Function::32::, R(i), Del(j), ⟺ , Del(j), R(i),';
const data = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8')) as {
  proofs: Record<string, Array<{ base: string[]; hypothesis: { left: string; right: string } | null; then: string[] }>>;
};
const proofs = data.proofs[key]!;
console.log('proofs', proofs.length);

for (let p = 0; p < proofs.length; p++) {
  const proof = proofs[p]!;
  console.log(`\n=== proof ${p} base (${proof.base.length}) ===`);
  for (let i = 0; i < proof.base.length - 1; i++) {
    const j = just(32, proof.base[i]!, proof.base[i + 1]!);
    if (!j) {
      console.log(`FAIL base ${i}`, fingerprint(proof.base[i]!));
      console.log('  =>', fingerprint(proof.base[i + 1]!));
    } else {
      console.log(`ok base ${i}: ${j}`);
    }
  }
  const hyp = proof.hypothesis
    ? { leftSide: proof.hypothesis.left, rightSide: proof.hypothesis.right }
    : null;
  console.log(`\n=== proof ${p} then (${proof.then.length}) hyp=`, proof.hypothesis);
  for (let i = 0; i < proof.then.length - 1; i++) {
    const j = just(32, proof.then[i]!, proof.then[i + 1]!, hyp);
    if (!j) {
      console.log(`FAIL then ${i}`, fingerprint(proof.then[i]!));
      console.log('  =>', fingerprint(proof.then[i + 1]!));
    } else {
      console.log(`ok then ${i}: ${j}`);
    }
  }
}
