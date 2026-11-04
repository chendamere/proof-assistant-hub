import { stepsFor, ensure, indexFor } from './ch19-lab';
import { checkInferenceRules } from '../src/inferenceRules';
import { theorems } from '../../src/data/theorems';

const s = stepsFor(128, 'flat');
const L = s[24]!;
const m1 = L.replace(
  '\\Bb{if(i_0 \\Pe j_0)}{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_3,}',
  '\\Bb{if(j_0 \\Pe i_0)}{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_1, }{, i_0 \\Os, j_0 \\Os, i_1 \\Os, j_1 \\Os, \\Tc c_3,}'
);
const m2 = m1.replace('\\Bb{if(j_0 \\Pe i_0)}', '\\Bb{if(j_1 \\Pe i_0)}');

const rule = theorems.find((t) => t.id === 'theorems-of-identical-node-comparison-76-isjbifj')!;
console.log('rule', rule.leftSide, '<->', rule.rightSide);

const A = ensure(m1);
const B = ensure(m2);
console.log('A==B?', A === B);
const idx = indexFor(128);
const r = checkInferenceRules(A, B, rule.leftSide, rule.rightSide, { dagCache: idx.dagCache });
console.log('match', r.match, r.matchPosition);
const r2 = checkInferenceRules(A, B, rule.rightSide, rule.leftSide, { dagCache: idx.dagCache });
console.log('rev match', r2.match, r2.matchPosition);

// minimal nested-in-outer case
const miniL = ensure(
  ',\\Bb{if(i_0 \\Pe j_0)}{,j_0 \\Ps j_1,\\Bb{if(j_0 \\Pe i_0)}{,\\Tc c_1,}{,\\Tc c_3,},}{,\\Tc c_2,},'
);
const miniR = ensure(
  ',\\Bb{if(i_0 \\Pe j_0)}{,j_0 \\Ps j_1,\\Bb{if(j_1 \\Pe i_0)}{,\\Tc c_1,}{,\\Tc c_3,},}{,\\Tc c_2,},'
);
const rm = checkInferenceRules(miniL, miniR, rule.rightSide, rule.leftSide, { dagCache: idx.dagCache });
console.log('mini rev', rm.match, rm.matchPosition);

const bareL = ensure(',j_0 \\Ps j_1,\\Bb{if(j_0 \\Pe i_0)}{,\\Tc c_1,}{,\\Tc c_3,},');
const bareR = ensure(',j_0 \\Ps j_1,\\Bb{if(j_1 \\Pe i_0)}{,\\Tc c_1,}{,\\Tc c_3,},');
const rb = checkInferenceRules(bareL, bareR, rule.rightSide, rule.leftSide, { dagCache: idx.dagCache });
console.log('bare rev', rb.match);
