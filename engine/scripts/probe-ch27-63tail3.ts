import { just, fingerprint as fp, checkPath } from './ch27-lab';
import fs from 'fs';

const hop = (a: string, b: string) => just(63, a, b, null);
const path: string[] = [',i \\Pu, i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0),'];
function step(next: string, label: string) {
  const j = hop(path[path.length - 1]!, next);
  console.log(label, j ?? 'FAIL');
  if (!j) throw new Error(label + '\n' + fp(path[path.length - 1]!) + '\n' + fp(next));
  path.push(fp(next));
}
const e = [
  ',i \\Ps i_0, i \\Pu, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0),',
  ',i \\Ps i_0, i_0 \\Pu, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0),',
  ',i \\Ps i_0, r \\Ps r_0, i_0 \\Pu, IsCpo(i_0;r_0), Rcpo(i_0;r_0),',
  ',i \\Ps i_0, r \\Ps r_0, i_0 \\Pu, Rcpo(i_0;r_0), IsCpo(i_0;r_0),',
  ',i \\Ps i_0, r \\Ps r_0, i_0 \\Pu, IsCpo(i_0;r_0),',
  ',i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), r_0 \\Pu, i_0 \\Pu,',
  ',IsCpo(i_0;r_0), i \\Ps i_0, r \\Ps r_0, r_0 \\Pu, i_0 \\Pu,',
  ',IsCpo(i_0;r_0), i \\Ps i_0, r \\Ps r_0, r \\Pu, i_0 \\Pu,',
  ',IsCpo(i_0;r_0), i \\Ps i_0, i_0 \\Pu, r \\Ps r_0, r \\Pu,',
  ',IsCpo(i_0;r_0), i \\Ps i_0, i \\Pu, r \\Ps r_0, r \\Pu,',
  ',IsCpo(i_0;r_0), i \\Ps i_0, r \\Ps r_0, r \\Pu, i \\Pu,',
  ',IsCpo(i_0;r_0), i \\Ps i_0, r \\Ps r_0, r \\Pu, i \\Pu, r \\Pne i,',
  ',IsCpo(i_0;r_0), i \\Ps i_0, i \\Pu, r \\Ps r_0, r \\Pu, r \\Pne i,',
  ',IsCpo(i_0;r_0), i \\Ps i_0, i_0 \\Pu, r \\Ps r_0, r \\Pu, r \\Pne i,',
  ',IsCpo(i_0;r_0), i \\Ps i_0, i_0 \\Pu, r \\Ps r_0, r_0 \\Pu, r \\Pne i,',
  ',IsCpo(i_0;r_0), i \\Ps i_0, r \\Ps r_0, r_0 \\Pu, i_0 \\Pu, r \\Pne i,',
  ',IsCpo(i_0;r_0), i \\Ps i_0, r \\Ps r_0, r_0 \\Pu, i_0 \\Pu, Rcpo(i_0;r_0), r \\Pne i,',
  ',i \\Ps i_0, IsCpo(i_0;r_0), r \\Ps r_0, r_0 \\Pu, i_0 \\Pu, Rcpo(i_0;r_0), r \\Pne i,',
  ',i \\Ps i_0, IsCpo(i_0;r_0), r_0 \\Pu, r \\Ps r_0, i_0 \\Pu, Rcpo(i_0;r_0), r \\Pne i,',
  ',i \\Ps i_0, IsCpo(i_0;r_0), r_0 \\Pu, i_0 \\Pu, r \\Ps r_0, Rcpo(i_0;r_0), r \\Pne i,',
  ',i \\Ps i_0, IsCpo(i_0;r_0), i_0 \\Pu, r \\Ps r_0, Rcpo(i_0;r_0), r \\Pne i,',
];
for (let i = 0; i < e.length; i++) step(e[i]!, 'e' + i);

// Park: i0 Pu next to Rcpo, drop Rcpo
step(',i \\Ps i_0, IsCpo(i_0;r_0), r \\Ps r_0, i_0 \\Pu, Rcpo(i_0;r_0), r \\Pne i,', 'i0/rPs');
step(',i \\Ps i_0, IsCpo(i_0;r_0), r \\Ps r_0, i_0 \\Pu, r \\Pne i,', 'drop Rcpo');
step(',IsCpo(i_0;r_0), i \\Ps i_0, r \\Ps r_0, i_0 \\Pu, r \\Pne i,', 'IsCpo left past iPs');
step(',IsCpo(i_0;r_0), i \\Ps i_0, i_0 \\Pu, r \\Ps r_0, r \\Pne i,', 'i0 past rPs');
step(',IsCpo(i_0;r_0), i \\Ps i_0, i_0 \\Pu, Rcpo(i_0;r_0), r \\Ps r_0, r \\Pne i,', 'add Rcpo');
step(',IsCpo(i_0;r_0), i \\Ps i_0, i \\Pu, Rcpo(i_0;r_0), r \\Ps r_0, r \\Pne i,', 'i xfer');
step(',IsCpo(i_0;r_0), i \\Ps i_0, i \\Pu, r \\Ps r_0, Rcpo(i_0;r_0), r \\Pne i,', 'rPs/Rcpo');
step(',IsCpo(i_0;r_0), i \\Ps i_0, r \\Ps r_0, i \\Pu, Rcpo(i_0;r_0), r \\Pne i,', 'Pu/rPs');
step(',i \\Ps i_0, IsCpo(i_0;r_0), r \\Ps r_0, i \\Pu, Rcpo(i_0;r_0), r \\Pne i,', 'iPs/IsCpo');
step(',i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), i \\Pu, Rcpo(i_0;r_0), r \\Pne i,', 'rPs/IsCpo');
step(',i \\Ps i_0, i \\Pu, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0), r \\Pne i,', 'Pu past IsCpo?');
step(',i \\Pu, i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0), r \\Pne i,', 'front');

console.log(checkPath(63, path, false) < 0 ? 'BASE CLEAR' : 'stuck');
fs.writeFileSync('out/ch27-63-base-path.json', JSON.stringify(path, null, 2));
