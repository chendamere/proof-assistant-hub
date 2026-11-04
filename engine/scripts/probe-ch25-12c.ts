import { just, fingerprint, stepsFor, checkPath, ensure } from './ch25-lab';
import { axioms } from '../../src/data/axioms';
import { definitions } from '../../src/data/definitions';
import { theorems } from '../../src/data/theorems';

const steps = stepsFor(12);
console.log('all steps:');
for (let i = 0; i < steps.length; i++) console.log(i, fingerprint(steps[i]!));

console.log('\nearly hops:');
for (let i = 0; i < 5; i++) {
  console.log(i, just(12, steps[i]!, steps[i + 1]!) ?? 'FAIL');
}

const all = [...axioms, ...definitions, ...theorems];
console.log('\nrules mentioning In(');
for (const r of all) {
  if (/\bIn\(/.test(r.leftSide + r.rightSide) || /,\s*In\(/.test(r.leftSide + r.rightSide)) {
    console.log(r.id, '|', r.leftSide, '=>', r.rightSide);
  }
}
console.log('\nrules Ins <=> nPu Oa');
for (const r of all) {
  if (/Ins\(/.test(r.leftSide + r.rightSide) && /\\nPu/.test(r.leftSide + r.rightSide) && /\\Oa/.test(r.leftSide + r.rightSide)) {
    console.log(r.id, '|', r.leftSide, '=>', r.rightSide);
  }
}

// Try fold paths
console.log('\nfold paths');
const fold = [
  ',t \\nPu,t \\Oa j_2,t \\Oa j_1,',
  ',Ins(t;j_2),t \\Oa j_1,',
  ',In(t;j_2),t \\Oa j_1,',
];
for (let i = 0; i < fold.length - 1; i++) {
  console.log(just(12, fold[i]!, fold[i + 1]!) ?? 'FAIL', fingerprint(fold[i]!), '=>', fingerprint(fold[i + 1]!));
}
console.log('Ins->In', just(12, ',Ins(t;j_2),t \\Oa j_1,', ',In(t;j_2),t \\Oa j_1,') ?? 'FAIL');
console.log('In->Ins', just(12, ',In(t;j_2),t \\Oa j_1,', ',Ins(t;j_2),t \\Oa j_1,') ?? 'FAIL');
console.log('expand In', just(12, ',In(t;j_2),', ',t \\nPu,t \\Oa j_2,') ?? 'FAIL');
console.log('expand Ins', just(12, ',Ins(t;j_2),', ',t \\nPu,t \\Oa j_2,') ?? 'FAIL');
console.log('add nPu via null?', just(12, ',t \\Oa j_2,', ',t \\nPu,t \\Oa j_2,') ?? 'FAIL');
console.log(
  'In add nPu mid via expand',
  just(12, ',In(t;j_2),t \\Oa j_1,', ',t \\nPu,t \\Oa j_2,t \\Oa j_1,') ?? 'FAIL'
);
