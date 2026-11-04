import { just, fingerprint as fp, stepsFor, dumpFails } from './ch27-lab';

dumpFails(70, 'flat');
const flat = stepsFor(70, 'flat');
console.log('\nsteps:');
flat.forEach((s, i) => console.log(i, fp(s)));

const hop = (a: string, b: string) => just(70, a, b, null);
const show = (n: string, a: string, b: string) => console.log(n, hop(a, b) ?? 'FAIL');

console.log('\n-- R(i) path --');
show(
  'direct',
  ',IsCpo(i;r), R(i), &Tm(r),',
  ',IsCpo(i;r), Rcpo(i;r), &Tm(r),'
);
show('R expand?', ',R(i),', ',i \\Os, R(i),');
show('R to Os', ',R(i),', ',i \\Os,');
show(
  'via Os then 69',
  ',IsCpo(i;r), i \\Os, &Tm(r),',
  ',IsCpo(i;r), Rcpo(i;r), i \\Os, &Tm(r),'
);
show(
  'R with IsCpo',
  ',IsCpo(i;r), R(i),',
  ',IsCpo(i;r), i \\Os, R(i),'
);
show(
  'drop R keep Os',
  ',IsCpo(i;r), i \\Os, R(i), &Tm(r),',
  ',IsCpo(i;r), i \\Os, &Tm(r),'
);
