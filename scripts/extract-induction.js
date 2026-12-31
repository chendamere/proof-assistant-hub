/**
 * Read induction axioms and induction proofs from the LaTeX sources.
 * The axiom of inference is not a library rule: it is a method with a base
 * case, an if-then induction step (\Ri is the arrow), and a conclusion
 * ,\Tc c_1, ⟺ ,\Tc c_2,. In that axiom, \Tt is the same hole as \Tc.
 * Hypothetical proofs (`A \Rq B \Ri <chain>`) use the same shape with no base case.
 *
 * Run: node scripts/extract-induction.js
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { loadBook } from './manuscript.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(__dirname, '..', 'public', 'induction-display.json');

function main() {
  const proofs = {};
  const schemas = [];
  for (const chapter of loadBook()) {
    schemas.push(...chapter.schemas);
    for (const rule of chapter.rules) if (rule.induction.length) proofs[rule.key] = rule.induction;
  }
  const payload = {
    note: 'Axiom of inference is a proof method, not a library rule. \\Tt in that axiom is the same hole as \\Tc. \\Ri is the if-then arrow of the induction step.',
    schemas,
    proofs,
  };
  fs.writeFileSync(OUT, JSON.stringify(payload, null, 2), 'utf-8');
  const all = Object.values(proofs).flat();
  const withHyp = all.filter((p) => p.hypothesis && p.hypothesis.right).length;
  console.log(`schemas=${schemas.length} theoremsWithInduction=${Object.keys(proofs).length} proofs=${all.length} withHypothesis=${withHyp}`);
  console.log(`wrote ${OUT}`);
}

main();
