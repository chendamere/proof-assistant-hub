import { theorems } from '../../../src/data/theorems';
for (const r of theorems) { const m = r.id.match(/^theorems-of-insert-node-function-(\d+)-/); if (m && +m[1] >= 54) console.log(r.id, '|', r.leftSide, '<=>', r.rightSide); }
