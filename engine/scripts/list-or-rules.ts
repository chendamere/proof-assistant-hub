import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';

const all = [...axioms, ...definitions, ...theorems];
for (const r of all) {
  const L = r.leftSide;
  const R = r.rightSide;
  if (!L.includes('\\Or') && !R.includes('\\Or')) continue;
  const ls = L.split(',').map((s) => s.trim()).filter(Boolean);
  const rs = R.split(',').map((s) => s.trim()).filter(Boolean);
  if (ls.length <= 4 && rs.length <= 4) {
    console.log(r.id, '|', L.trim(), '↔', R.trim());
  }
}
