import { axioms } from '../../src/data/axioms';
import { theorems } from '../../src/data/theorems';
import { definitions } from '../../src/data/definitions';

const all = [...axioms, ...definitions, ...theorems];
for (const id of [
  'recursive-function-rc-9-cijisj',
  'recursive-function-rc-16-cijmcn',
  'recursive-function-rc-10-ici0jc',
  'theorems-of-relationship-of-node-value-comparison-40-biej',
  'theorems-of-identical-node-comparison-47-isjmsn',
  'rules-of-number-equal-relationship-0-lbifinej',
  'create-copy',
  'swap-theorems-of-same-operand-15-icmicn',
]) {
  const r = all.find((x) => x.id === id);
  console.log('====', id);
  console.log('L', r?.leftSide);
  console.log('R', r?.rightSide);
}
