import { just, fingerprint as fp, checkPath } from './ch27-lab';
import fs from 'fs';

const hop = (a: string, b: string) => just(64, a, b, null);
const path: string[] = [',i \\Pu, IsCpo(i;r), IsCpo(j;r), i \\Pne j, Rcpo(i;r), R(j),'];
function step(next: string, label: string) {
  const j = hop(path[path.length - 1]!, next);
  console.log(label, j ?? 'FAIL');
  if (!j) {
    console.log(' L', fp(path[path.length - 1]!));
    console.log(' R', fp(next));
    throw new Error(label);
  }
  path.push(fp(next));
}

step(',IsCpo(i;r), i \\Pu, IsCpo(j;r), i \\Pne j, Rcpo(i;r), R(j),', '1');
step(',IsCpo(i;r), IsCpo(j;r), i \\Pu, i \\Pne j, Rcpo(i;r), R(j),', '2');
step(',IsCpo(i;r), IsCpo(j;r), i \\Pne j, i \\Pu, Rcpo(i;r), R(j),', '3');
step(',IsCpo(i;r), IsCpo(j;r), i \\Pne j, i \\Pu, R(j),', '4');
step(',IsCpo(i;r), IsCpo(j;r), i \\Pne j, j \\Pu, R(j),', '5');
step(',IsCpo(i;r), IsCpo(j;r), i \\Pne j, j \\Pu,', '6');
step(',IsCpo(i;r), IsCpo(j;r), i \\Pne j, i \\Pu,', '7');
step(',IsCpo(i;r), IsCpo(j;r), i \\Pne j, i \\Pu, R(i),', '8');
step(',IsCpo(i;r), IsCpo(j;r), i \\Pne j, j \\Pu, R(i),', '9');
step(',IsCpo(i;r), IsCpo(j;r), i \\Pne j, j \\Pu, Rcpo(j;r), R(i),', '10');
step(',IsCpo(i;r), IsCpo(j;r), i \\Pne j, i \\Pu, Rcpo(j;r), R(i),', '11');
step(',IsCpo(i;r), IsCpo(j;r), i \\Pu, i \\Pne j, Rcpo(j;r), R(i),', '12');
step(',IsCpo(i;r), i \\Pu, IsCpo(j;r), i \\Pne j, Rcpo(j;r), R(i),', '13');
step(',i \\Pu, IsCpo(i;r), IsCpo(j;r), i \\Pne j, Rcpo(j;r), R(i),', '14');

console.log(checkPath(64, path, false) < 0 ? 'BASE CLEAR' : 'stuck');
fs.writeFileSync('out/ch27-64-base-path.json', JSON.stringify(path, null, 2));
