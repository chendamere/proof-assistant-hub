import { prior } from './probe-ch16-122f1-lib';
const re = new RegExp(process.argv[2] ?? '.', 'i');
for (const r of prior) {
  if (re.test(r.id)) console.log(`${r.id} [${r.pos}]\n   L: ${r.leftSide}\n   R: ${r.rightSide}`);
}
