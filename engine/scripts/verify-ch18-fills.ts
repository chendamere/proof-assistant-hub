import { checkPath, hypFor, stepsFor } from './ch18-lab';
import { fills } from './ch18-fills';

const only = process.argv.find((a) => a.startsWith('--thm='))?.slice(6);
const quiet = process.argv.includes('--quiet');

let bad = 0;
let n = 0;
for (const f of fills) {
  if (only && String(f.thm) !== only) continue;
  const steps = stepsFor(f.thm, f.part, f.proof ?? 0);
  const from = steps[f.k]!;
  const to = steps[f.k + 1]!;
  if (!quiet) console.log(`#${f.thm} ${f.part} k=${f.k}`);
  const hyp = f.part === 'then' ? hypFor(f.thm, f.proof ?? 0) : null;
  const p = [from, ...f.mids, to];
  const bad1 = checkPath(f.thm, p, hyp, !quiet);
  n++;
  if (bad1 >= 0) {
    bad++;
    console.log(`FAILED #${f.thm} ${f.part} k=${f.k} at ${bad1}`);
    console.log('   A:', p[bad1]);
    console.log('   B:', p[bad1 + 1]);
  }
}
console.log('fills', n, 'BAD', bad);
