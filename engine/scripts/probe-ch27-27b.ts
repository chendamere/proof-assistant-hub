import { just, ensure, fingerprint, hypFor, stepsFor, checkPath } from './ch27-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

function j(a: string, b: string, hyp = null as ReturnType<typeof hypFor>) {
  const A = ensure(a);
  const B = ensure(b);
  if (fingerprint(A) === fingerprint(B)) return 'identity';
  if (matchesDerivedBbTransition(A, B)) return 'derived';
  return just(27, A, B, hyp) ?? 'FAIL';
}

const hyp = hypFor(27);

// base fail: IsCpo, i Pu -> IsCpo, r Pu, i Pu, i Pu
console.log('base direct', j(',IsCpo(i;r),i \\Pu,', ',IsCpo(i;r),r \\Pu,i \\Pu,i \\Pu,'));
console.log('add r Pu', j(',IsCpo(i;r),i \\Pu,', ',IsCpo(i;r),r \\Pu,i \\Pu,'));
console.log('dup i Pu', j(',IsCpo(i;r),r \\Pu,i \\Pu,', ',IsCpo(i;r),r \\Pu,i \\Pu,i \\Pu,'));
console.log('IsCpo => r Pu', j(',IsCpo(i;r),', ',IsCpo(i;r),r \\Pu,'));
console.log('IsCpo => i nPc', j(',IsCpo(i;r),', ',IsCpo(i;r),i \\nPc r,'));

// then fails
console.log('\nthen0', j(',i \\nPu,\\In \\Ps i,IsCpo(i;r),Rcpo(i;r),', ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Rcpo(i;r),', hyp));
console.log(
  'then0 mid',
  j(',i \\nPu,\\In \\Ps i,IsCpo(i;r),Rcpo(i;r),', ',\\In \\Ps i,i \\nPu,IsCpo(i;r),Rcpo(i;r),', hyp)
);
console.log(
  'then0 mid2',
  j(',\\In \\Ps i,i \\nPu,IsCpo(i;r),Rcpo(i;r),', ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Rcpo(i;r),', hyp)
);

// nsiin: In Ps, i On -> i On, In Pn
console.log(
  'nsiin',
  j(',\\In \\Ps i,i \\On,', ',i \\On,\\In \\Pn i,')
);
console.log(
  'then4',
  j(
    ',i \\nPu,IsCpo(i;r),Cpo(r),\\In \\Ps i,r \\On,i \\On,Rcpo(i;r),',
    ',i \\nPu,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,Rcpo(i;r),',
    hyp
  )
);
const p4 = [
  ',i \\nPu,IsCpo(i;r),Cpo(r),\\In \\Ps i,r \\On,i \\On,Rcpo(i;r),',
  ',i \\nPu,IsCpo(i;r),Cpo(r),r \\On,\\In \\Ps i,i \\On,Rcpo(i;r),',
  ',i \\nPu,IsCpo(i;r),Cpo(r),r \\On,i \\On,\\In \\Pn i,Rcpo(i;r),',
];
console.log('path4');
for (let i = 0; i < p4.length - 1; i++) console.log(i, j(p4[i]!, p4[i + 1]!, hyp));
