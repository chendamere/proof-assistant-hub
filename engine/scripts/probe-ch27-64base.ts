import { just, fingerprint as fp, checkPath, stepsFor } from './ch27-lab';

const hop = (a: string, b: string) => just(64, a, b, null);
const base = stepsFor(64, 'base');
console.log('current base:');
base.forEach((s, i) => console.log(i, fp(s)));

const path: string[] = [base[0]!];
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

// gradual 0->1
step(',IsCpo(i;r), i \\Pu, IsCpo(j;r), i \\Pne j, Rcpo(i;r), R(j),', 'IsCpo/Pu');
step(',IsCpo(i;r), IsCpo(j;r), i \\Pu, i \\Pne j, Rcpo(i;r), R(j),', 'Pu/IsCpoj');
step(',IsCpo(i;r), IsCpo(j;r), i \\Pne j, i \\Pu, Rcpo(i;r), R(j),', 'Pu/Pne');
// continue with existing middle steps that work
for (let i = 2; i <= 8; i++) {
  step(base[i]!, 'ex' + i);
}
// gradual 9->10
step(',i \\Pu, IsCpo(i;r), IsCpo(j;r), i \\Pne j, Rcpo(j;r), R(i),', 'Pu front from IsCpo first?');
console.log(checkPath(64, path, false) < 0 ? 'BASE CLEAR' : 'stuck');
