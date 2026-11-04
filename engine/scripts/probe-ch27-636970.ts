/**
 * Dump fails for Recursive_Function_Rcpo thms 63,64,65,69,70.
 */
import fs from 'fs';
import { dumpFails } from './ch27-lab';

const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8')).proofs as Record<
  string,
  Array<{ base: string[]; then: string[] }>
>;
const table = JSON.parse(fs.readFileSync('proof-steps-table.json', 'utf8')) as Record<string, string[]>;

for (const thm of [63, 64, 65, 69, 70]) {
  const ik = Object.keys(ind).find((k) => k.startsWith(`Recursive_Function_Rcpo::${thm}::`));
  const tk = Object.keys(table).find((k) => k.startsWith(`Recursive_Function_Rcpo::${thm}::`));
  console.log(`\n======== THM ${thm} ========`);
  console.log('induction key', ik, ik ? `nproofs=${ind[ik!]!.length}` : '');
  console.log('flat key', tk, tk ? `n=${table[tk!]!.length}` : '');
  if (ik) {
    for (let p = 0; p < ind[ik!]!.length; p++) {
      console.log('--- proof', p);
      dumpFails(thm, 'base', p);
      dumpFails(thm, 'then', p);
    }
  } else if (tk) {
    dumpFails(thm, 'flat');
  }
}
