import { prior } from './probe-ch16-122f1-lib';
// rules with nested Bb/Blb/Bs whose inner cond equals an enclosing cond (redundant-test rules)
const re = /\\B(?:b|lb|s)\{if\(([^)]*)\)\}/g;
for (const r of prior) {
  for (const side of [r.leftSide, r.rightSide]) {
    const conds = [...side.matchAll(re)].map((m) => m[1]!.trim());
    const dup = conds.some((c, i) => conds.indexOf(c) !== i);
    if (dup) {
      console.log(`${r.id}\n   L: ${r.leftSide}\n   R: ${r.rightSide}`);
      break;
    }
  }
}
