import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';
import { earlyRulePosition } from '../../src/data/rulePosition';
import { CO } from './ch27-lab';

function posOf(id: string): number {
  const e = earlyRulePosition(id, CO);
  if (e != null) return e;
  if (axioms.some((r) => r.id === id) || definitions.some((r) => r.id === id)) return -1;
  const m = id.match(/^(.+)-(\d+)-[a-z0-9]+$/);
  if (!m) return 999999999;
  const f = CO.find((x) => x.toLowerCase().replace(/[^a-z0-9]+/g, '-') === m[1]);
  return f ? CO.indexOf(f) * 100000 + parseInt(m[2]!, 10) + 1 : 999999999;
}

const cutoff = CO.indexOf('Recursive_Function_Rcpo') * 100000 + 70;
const all = [...axioms, ...definitions, ...theorems];
const hits = all.filter((r) => {
  if (posOf(r.id) >= cutoff) return false;
  return /Rcpo\(i;r\)/.test(r.rightSide) && /Os|Tm|Cpo/.test(r.leftSide + r.rightSide);
});
for (const r of hits.slice(0, 40)) {
  console.log(posOf(r.id), r.id);
  console.log(' L', r.leftSide);
  console.log(' R', r.rightSide);
  console.log('---');
}
console.log('total', hits.length);
console.log('thm69 pos', posOf('recursive-function-rcpo-69-spoiris'), 'cutoff', cutoff);
console.log('thm68 pos', posOf('recursive-function-rcpo-68-mrporr'));
