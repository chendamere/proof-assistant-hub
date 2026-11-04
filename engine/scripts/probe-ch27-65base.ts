import { just, fingerprint as fp, checkPath } from './ch27-lab';

const hop = (a: string, b: string) => just(65, a, b, null);
const path: string[] = [',i \\Pu, IsCpo(i;r), &Fam(r), Rcpo(i;r),'];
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

step(',IsCpo(i;r), i \\Pu, &Fam(r), Rcpo(i;r),', 'IsCpo/Pu');
step(',IsCpo(i;r), &Fam(r), i \\Pu, Rcpo(i;r),', 'Pu/Fam');
step(',IsCpo(i;r), &Fam(r), i \\Pu,', 'drop Rcpo');
step(',IsCpo(i;r), i \\Pu, &Fam(r),', 'Fam/Pu');
step(',IsCpo(i;r), i \\Pu, Rcpo(i;r), &Fam(r),', 'add Rcpo');
step(',i \\Pu, IsCpo(i;r), Rcpo(i;r), &Fam(r),', 'Pu front');

console.log(checkPath(65, path, false) < 0 ? 'BASE CLEAR' : 'stuck');
