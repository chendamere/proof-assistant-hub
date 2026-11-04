/** npx tsx engine/scripts/ch23-rules.ts "<regex on left+' => '+right>" [idRegex] */
import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';

const re = new RegExp(process.argv[2] ?? '.');
const idre = new RegExp(process.argv[3] ?? '.');
for (const r of [...axioms, ...definitions, ...theorems]) {
  const s = `${r.leftSide} => ${r.rightSide}`;
  if (re.test(s) && idre.test(r.id)) console.log(`${r.id}: ${r.leftSide.trim()}  =>  ${r.rightSide.trim()}`);
}
