import { just, ensure, fingerprint, hypFor, checkPath } from './ch26-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

const hyp = hypFor(35)!;

function j(a: string, b: string) {
  const A = ensure(a);
  const B = ensure(b);
  if (fingerprint(A) === fingerprint(B)) return 'identity';
  if (matchesDerivedBbTransition(A, B)) return 'derived';
  return just(35, A, B, hyp) ?? 'FAIL';
}

// Fail 12: push In Ps, i nPc, i nPu into both arms
const L12 =
  ',\\In \\Ps i,i \\nPc r,i \\nPu,\\Bb{j \\Pu}{,j \\nPc r,Cpo(r),Rc(i;j),}{,j \\nPc r,i \\On,j \\On,Rc(i;j),Cpo(r),},';
const R12 =
  ',\\Bb{j \\Pu}{,\\In \\Ps i,i \\nPc r,j \\nPc r,i \\nPu,Cpo(r),Rc(i;j),}{,\\In \\Ps i,i \\nPc r,j \\nPc r,i \\nPu,i \\On,j \\On,Rc(i;j),Cpo(r),},';

const p12 = [
  L12,
  // reorder In adj
  ',i \\nPc r,i \\nPu,\\In \\Ps i,\\Bb{j \\Pu}{,j \\nPc r,Cpo(r),Rc(i;j),}{,j \\nPc r,i \\On,j \\On,Rc(i;j),Cpo(r),},',
  // push In
  ',i \\nPc r,i \\nPu,\\Bb{j \\Pu}{,\\In \\Ps i,j \\nPc r,Cpo(r),Rc(i;j),}{,\\In \\Ps i,j \\nPc r,i \\On,j \\On,Rc(i;j),Cpo(r),},',
  // reorder i nPc adj
  ',i \\nPu,i \\nPc r,\\Bb{j \\Pu}{,\\In \\Ps i,j \\nPc r,Cpo(r),Rc(i;j),}{,\\In \\Ps i,j \\nPc r,i \\On,j \\On,Rc(i;j),Cpo(r),},',
  // push i nPc
  ',i \\nPu,\\Bb{j \\Pu}{,\\In \\Ps i,i \\nPc r,j \\nPc r,Cpo(r),Rc(i;j),}{,\\In \\Ps i,i \\nPc r,j \\nPc r,i \\On,j \\On,Rc(i;j),Cpo(r),},',
  // push i nPu (already adj)
  R12,
];
console.log('path12');
for (let i = 0; i < p12.length - 1; i++) {
  console.log(i, j(p12[i]!, p12[i + 1]!));
}

// Fail 14: else arm In Ps -> In Pn + reorder (uses hyp)
const L14 =
  ',\\Bb{j \\Pu}{,\\In \\Ps i,i \\nPc r,j \\nPc r,i \\nPu,Cpo(r),Rc(i;j),}{,j \\nPu,\\In \\Ps i,i \\nPc r,j \\nPc r,i \\nPu,i \\On,j \\On,Rc(i;j),Cpo(r),},';
const R14 =
  ',\\Bb{j \\Pu}{,\\In \\Ps i,i \\nPc r,j \\nPc r,i \\nPu,Cpo(r),Rc(i;j),}{,j \\nPu,i \\nPu,i \\On,j \\On,\\In \\Pn i,i \\nPc r,j \\nPc r,Rc(i;j),Cpo(r),},';

console.log('\nfail14 direct', j(L14, R14));
// mid: reorder inside else then apply nsiin / hyp
const p14 = [
  L14,
  // move In Ps next to where Pn should be / apply hyp on else: In Ps =>? with Rc hyp
  // Target has In Pn and dropped some order. Try gradual:
  ',\\Bb{j \\Pu}{,\\In \\Ps i,i \\nPc r,j \\nPc r,i \\nPu,Cpo(r),Rc(i;j),}{,j \\nPu,i \\nPu,\\In \\Ps i,i \\nPc r,j \\nPc r,i \\On,j \\On,Rc(i;j),Cpo(r),},',
  ',\\Bb{j \\Pu}{,\\In \\Ps i,i \\nPc r,j \\nPc r,i \\nPu,Cpo(r),Rc(i;j),}{,j \\nPu,i \\nPu,i \\On,j \\On,\\In \\Ps i,i \\nPc r,j \\nPc r,Rc(i;j),Cpo(r),},',
  ',\\Bb{j \\Pu}{,\\In \\Ps i,i \\nPc r,j \\nPc r,i \\nPu,Cpo(r),Rc(i;j),}{,j \\nPu,i \\nPu,i \\On,j \\On,\\In \\Pn i,i \\nPc r,j \\nPc r,Rc(i;j),Cpo(r),},',
];
console.log('path14');
for (let i = 0; i < p14.length - 1; i++) {
  console.log(i, j(p14[i]!, p14[i + 1]!));
}

// Fail 16: reverse of 14-ish — In Pn back to In Ps and reorder
const L16 =
  ',\\Bb{j \\Pu}{,\\In \\Ps i,i \\nPc r,j \\nPc r,i \\nPu,Cpo(r),Rc(i;j),}{,j \\nPu,i \\nPu,i \\On,j \\On,\\In \\Pn i,i \\nPc r,j \\nPc r,Cpo(r),Rc(i;j),},';
const R16 =
  ',\\Bb{j \\Pu}{,\\In \\Ps i,i \\nPc r,j \\nPc r,i \\nPu,Cpo(r),Rc(i;j),}{,\\In \\Ps i,i \\nPc r,j \\nPc r,j \\nPu,i \\nPu,i \\On,j \\On,Cpo(r),Rc(i;j),},';
console.log('\nfail16 direct', j(L16, R16));
const p16 = [
  L16,
  ',\\Bb{j \\Pu}{,\\In \\Ps i,i \\nPc r,j \\nPc r,i \\nPu,Cpo(r),Rc(i;j),}{,j \\nPu,i \\nPu,i \\On,j \\On,\\In \\Ps i,i \\nPc r,j \\nPc r,Cpo(r),Rc(i;j),},',
  R16,
];
console.log('path16');
for (let i = 0; i < p16.length - 1; i++) {
  console.log(i, j(p16[i]!, p16[i + 1]!));
}

// Fail 18: add i nPs r and j nPs r in else arm
const L18 =
  ',\\In \\Ps i,\\Bb{j \\Pu}{,i \\nPc r,j \\nPc r,i \\nPu,Cpo(r),Rc(i;j),}{,i \\nPc r,j \\nPc r,j \\nPu,i \\nPu,i \\On,j \\On,Cpo(r),Rc(i;j),},';
const R18 =
  ',\\In \\Ps i,\\Bb{j \\Pu}{,i \\nPc r,j \\nPc r,i \\nPu,Cpo(r),Rc(i;j),}{,i \\nPc r,i \\nPs r,j \\nPc r,j \\nPs r,j \\nPu,i \\nPu,i \\On,j \\On,Cpo(r),Rc(i;j),},';
console.log('\nfail18 direct', j(L18, R18));
const p18 = [
  L18,
  ',\\In \\Ps i,\\Bb{j \\Pu}{,i \\nPc r,j \\nPc r,i \\nPu,Cpo(r),Rc(i;j),}{,i \\nPc r,i \\nPs r,j \\nPc r,j \\nPu,i \\nPu,i \\On,j \\On,Cpo(r),Rc(i;j),},',
  R18,
];
console.log('path18');
for (let i = 0; i < p18.length - 1; i++) {
  console.log(i, j(p18[i]!, p18[i + 1]!));
}

// Fail 33: drop nPs in else (via ~ / connectivity)
const L33 =
  ',\\In \\Ps i,\\Bb{j \\Pu}{,i \\nPc r,j \\nPc r,i \\nPu,Cpo(r),Rc(i;j),}{,j \\nPu,i \\nPc r,i \\nPs r,j \\nPc r,j \\nPs r,i \\nPu,Cpo(r),Rc(i;j),},';
const R33 =
  ',\\In \\Ps i,\\Bb{j \\Pu}{,i \\nPc r,j \\nPc r,i \\nPu,Cpo(r),Rc(i;j),}{,i \\nPc r,j \\nPc r,i \\nPu,Cpo(r),Rc(i;j),},';
console.log('\nfail33 direct', j(L33, R33));
const p33 = [
  L33,
  // drop one nPs at a time, drop j nPu?
  ',\\In \\Ps i,\\Bb{j \\Pu}{,i \\nPc r,j \\nPc r,i \\nPu,Cpo(r),Rc(i;j),}{,j \\nPu,i \\nPc r,j \\nPc r,j \\nPs r,i \\nPu,Cpo(r),Rc(i;j),},',
  ',\\In \\Ps i,\\Bb{j \\Pu}{,i \\nPc r,j \\nPc r,i \\nPu,Cpo(r),Rc(i;j),}{,j \\nPu,i \\nPc r,j \\nPc r,i \\nPu,Cpo(r),Rc(i;j),},',
  ',\\In \\Ps i,\\Bb{j \\Pu}{,i \\nPc r,j \\nPc r,i \\nPu,Cpo(r),Rc(i;j),}{,i \\nPc r,j \\nPc r,j \\nPu,i \\nPu,Cpo(r),Rc(i;j),},',
  R33,
];
console.log('path33');
for (let i = 0; i < p33.length - 1; i++) {
  console.log(i, j(p33[i]!, p33[i + 1]!));
}

// Fail 34: factor common Cpo,Rc out of Bb then drop empty Bb
const L34 =
  ',\\In \\Ps i,\\Bb{j \\Pu}{,i \\nPc r,j \\nPc r,i \\nPu,Cpo(r),Rc(i;j),}{,i \\nPc r,j \\nPc r,i \\nPu,Cpo(r),Rc(i;j),},';
const R34 =
  ',i \\nPu,\\In \\Ps i,i \\nPc r,j \\nPc r,\\Bb{j \\Pu}{,Cpo(r),Rc(i;j),}{,Cpo(r),Rc(i;j),},';
console.log('\nfail34 direct', j(L34, R34));
const p34 = [
  L34,
  // factor shared prefix i nPc, j nPc, i nPu out
  ',\\In \\Ps i,i \\nPc r,j \\nPc r,i \\nPu,\\Bb{j \\Pu}{,Cpo(r),Rc(i;j),}{,Cpo(r),Rc(i;j),},',
  // reorder
  R34,
];
console.log('path34');
for (let i = 0; i < p34.length - 1; i++) {
  console.log(i, j(p34[i]!, p34[i + 1]!));
}
