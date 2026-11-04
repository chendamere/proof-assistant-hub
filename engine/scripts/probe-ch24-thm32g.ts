import fs from 'fs';
import { just, fingerprint, ensure } from './ch24-lab';

type InductionProof = {
  base: string[];
  then: string[];
  hypothesis?: { left: string; right: string };
};

const data = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8')) as {
  proofs: Record<string, InductionProof[]>;
};
const key = Object.keys(data.proofs).find((k) => k.includes('Delete_Node') && k.includes('::32::'))!;
console.log('key', key);
const proofs = data.proofs[key]!;
for (let pi = 0; pi < proofs.length; pi++) {
  const p = proofs[pi]!;
  console.log(`\n=== proof ${pi} base len=${p.base?.length} then len=${p.then?.length} hyp=${!!p.hypothesis}`);
  if (p.hypothesis) console.log('hyp', fingerprint(p.hypothesis.left), '=>', fingerprint(p.hypothesis.right));

  console.log('-- BASE --');
  for (let i = 0; i < (p.base?.length ?? 0) - 1; i++) {
    const j = just(32, p.base[i]!, p.base[i + 1]!);
    console.log(` ${i}->${i + 1}: ${j ?? 'FAIL'}`);
    if (!j) {
      console.log('  L', fingerprint(p.base[i]!));
      console.log('  R', fingerprint(p.base[i + 1]!));
    }
  }

  console.log('-- THEN --');
  const hyp = p.hypothesis
    ? { leftSide: ensure(p.hypothesis.left), rightSide: ensure(p.hypothesis.right) }
    : null;
  for (let i = 0; i < (p.then?.length ?? 0) - 1; i++) {
    const j = just(32, p.then[i]!, p.then[i + 1]!, hyp);
    console.log(` ${i}->${i + 1}: ${j ?? 'FAIL'}`);
    if (!j) {
      console.log('  L', fingerprint(p.then[i]!));
      console.log('  R', fingerprint(p.then[i + 1]!));
    }
  }
}
