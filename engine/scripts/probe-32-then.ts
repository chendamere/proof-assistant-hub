import { fingerprint } from './ch24-lab.ts';
import fs from 'fs';

const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8')) as {
  proofs: Record<string, Array<{ then: string[] }>>;
};
const key = Object.keys(ind.proofs).find((k) => k.includes('Delete_Node_Function::32::'))!;
const then = ind.proofs[key]![0]!.then;
for (let i = 0; i < Math.min(12, then.length); i++) {
  console.log(i, fingerprint(then[i]!));
}
