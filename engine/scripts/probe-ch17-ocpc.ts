import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';

for (const r of [...axioms, ...definitions, ...theorems]) {
  const s = r.leftSide + ' ↔ ' + r.rightSide;
  if (!/\\Oc/.test(s) || !/\\Pc/.test(s)) continue;
  if (s.length > 140) continue;
  console.log(r.id, s);
}
