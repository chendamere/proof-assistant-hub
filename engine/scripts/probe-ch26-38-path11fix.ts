import fs from 'fs';
import { just, fingerprint, stepsFor, ensure } from './ch26-lab';

const raw = JSON.parse(fs.readFileSync('out/ch26-38-path11.json', 'utf8')) as string[];
// Keep until first exact match of target R (official fail right side)
const base = stepsFor(38, 'base');
// Find L and R among current fails: look for create expand
let Li = -1;
for (let i = 0; i < base.length - 1; i++) {
  if (
    /r_1 \\Pu,Cpo\(r_1\),r_2 \\Pu,Cpo\(r_2\)/.test(fingerprint(base[i]!)) &&
    /r_1 \\Oc n_1/.test(fingerprint(base[i + 1]!))
  ) {
    Li = i;
    break;
  }
}
console.log('Li', Li);
const L = fingerprint(base[Li]!);
const R = fingerprint(base[Li + 1]!);
console.log('L', L);
console.log('R', R);

const path = raw.map(fingerprint).filter((s) => !s.startsWith(',,'));
// ensure starts at L
if (path[0] !== L) {
  console.log('path0', path[0]);
  // find L in path
  const ix = path.indexOf(L);
  console.log('L index in path', ix);
}
const cut = path.indexOf(R);
console.log('R index', cut);
const use = cut >= 0 ? path.slice(0, cut + 1) : path;
console.log('use n', use.length);

let ok = true;
for (let i = 0; i < use.length - 1; i++) {
  const j = just(38, use[i]!, use[i + 1]!);
  if (!j) {
    console.log('BREAK', i);
    console.log(use[i]);
    console.log(use[i + 1]);
    ok = false;
    break;
  }
}
console.log(ok ? 'OK' : 'FAIL');
if (ok) {
  fs.writeFileSync('out/ch26-38-create-path.json', JSON.stringify(use, null, 2));
  for (const s of use) console.log('\\Rq,', s.slice(1, -1).replace(/,/g, ', '), '\\\\');
}
