import { just, fingerprint as fp, checkPath } from './ch27-lab';
import fs from 'fs';

const hop = (a: string, b: string) => just(63, a, b, null);
const path: string[] = [',i \\Pu, i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0),'];
function step(next: string, label: string) {
  const j = hop(path[path.length - 1]!, next);
  console.log(label, j ?? 'FAIL');
  if (!j) throw new Error(label + '\n L ' + fp(path[path.length - 1]!) + '\n R ' + fp(next));
  path.push(fp(next));
}

step(',i \\Ps i_0, i \\Pu, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0),', '1');
step(',i \\Ps i_0, i_0 \\Pu, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0),', '2');
step(',i \\Ps i_0, r \\Ps r_0, i_0 \\Pu, IsCpo(i_0;r_0), Rcpo(i_0;r_0),', '3');
step(',i \\Ps i_0, r \\Ps r_0, i_0 \\Pu, Rcpo(i_0;r_0), IsCpo(i_0;r_0),', '4');
step(',i \\Ps i_0, r \\Ps r_0, i_0 \\Pu, IsCpo(i_0;r_0),', '5');
step(',i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), r_0 \\Pu, i_0 \\Pu,', '6');
step(',IsCpo(i_0;r_0), i \\Ps i_0, r \\Ps r_0, r_0 \\Pu, i_0 \\Pu,', '7');
// gradual: r0 Pu past to next to r Ps, transfer
step(',IsCpo(i_0;r_0), i \\Ps i_0, r_0 \\Pu, r \\Ps r_0, i_0 \\Pu,', '8a');
step(',IsCpo(i_0;r_0), i \\Ps i_0, r \\Ps r_0, r \\Pu, i_0 \\Pu,', '8b r transfer');
step(',IsCpo(i_0;r_0), i_0 \\Pu, i \\Ps i_0, r \\Ps r_0, r \\Pu,', '8c');
step(',IsCpo(i_0;r_0), i \\Ps i_0, i \\Pu, r \\Ps r_0, r \\Pu,', '8d i transfer');
step(',IsCpo(i_0;r_0), i \\Ps i_0, r \\Ps r_0, r \\Pu, i \\Pu,', '8e');
step(',IsCpo(i_0;r_0), i \\Ps i_0, r \\Ps r_0, r \\Pu, i \\Pu, r \\Pne i,', '9');
step(',IsCpo(i_0;r_0), i \\Ps i_0, r \\Ps r_0, r_0 \\Pu, i_0 \\Pu, r \\Pne i,', '10 reverse transfers');
step(',IsCpo(i_0;r_0), i \\Ps i_0, r \\Ps r_0, r_0 \\Pu, i_0 \\Pu, Rcpo(i_0;r_0), r \\Pne i,', '11');
step(',i \\Ps i_0, IsCpo(i_0;r_0), r \\Ps r_0, r_0 \\Pu, i_0 \\Pu, Rcpo(i_0;r_0), r \\Pne i,', '12');
step(',i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), r_0 \\Pu, i_0 \\Pu, Rcpo(i_0;r_0), r \\Pne i,', '13');
step(',i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), i_0 \\Pu, Rcpo(i_0;r_0), r \\Pne i,', '14');
step(',i \\Ps i_0, r \\Ps r_0, i_0 \\Pu, IsCpo(i_0;r_0), Rcpo(i_0;r_0), r \\Pne i,', '15');
step(',i \\Ps i_0, i_0 \\Pu, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0), r \\Pne i,', '16');
step(',i \\Ps i_0, i \\Pu, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0), r \\Pne i,', '17');
step(',i \\Pu, i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0), r \\Pne i,', '18');

console.log(checkPath(63, path, false) < 0 ? 'BASE CLEAR' : 'stuck');
fs.writeFileSync('out/ch27-63-base-path.json', JSON.stringify(path, null, 2));
