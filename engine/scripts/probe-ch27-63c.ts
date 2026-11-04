import { just, checkPath, ensure, fingerprint, stepsFor } from './ch27-lab';

const base = stepsFor(63, 'base');

// Park Ps past Rcpo, swap IsCpo/i0Pu, restore
const p23 = [
  fingerprint(base[2]!), // i Ps i0, i0 Pu, r Ps r0, IsCpo, Rcpo
  // move r Ps past IsCpo and Rcpo?
  ',i \\Ps i_0,i_0 \\Pu,IsCpo(i_0;r_0),r \\Ps r_0,Rcpo(i_0;r_0),',
  ',i \\Ps i_0,i_0 \\Pu,IsCpo(i_0;r_0),Rcpo(i_0;r_0),r \\Ps r_0,',
  ',i \\Ps i_0,IsCpo(i_0;r_0),i_0 \\Pu,Rcpo(i_0;r_0),r \\Ps r_0,',
  ',i \\Ps i_0,IsCpo(i_0;r_0),i_0 \\Pu,r \\Ps r_0,Rcpo(i_0;r_0),',
  fingerprint(base[3]!),
];
console.log('23 park');
for (let i = 0; i < p23.length - 1; i++) {
  console.log(i, just(63, p23[i]!, p23[i + 1]!) ?? 'FAIL', fingerprint(p23[i + 1]!));
}

// alt: move i0 Pu right past IsCpo using only bare-like context - drop Rcpo first?
console.log('\ndrop Rcpo early');
console.log(
  'drop from 2',
  just(63, fingerprint(base[2]!), ',i \\Ps i_0,i_0 \\Pu,r \\Ps r_0,IsCpo(i_0;r_0),') ?? 'FAIL'
);
console.log(
  'then reorder',
  just(
    63,
    ',i \\Ps i_0,i_0 \\Pu,r \\Ps r_0,IsCpo(i_0;r_0),',
    ',i \\Ps i_0,r \\Ps r_0,IsCpo(i_0;r_0),i_0 \\Pu,'
  ) ?? 'FAIL'
);
console.log(
  'IsCpo past i0Pu no Rcpo',
  just(
    63,
    ',i \\Ps i_0,r \\Ps r_0,i_0 \\Pu,IsCpo(i_0;r_0),',
    ',i \\Ps i_0,r \\Ps r_0,IsCpo(i_0;r_0),i_0 \\Pu,'
  ) ?? 'FAIL'
);

// 5->6 with contiguous i Ps i0, i0 Pu
console.log('\n56 contig');
const p56 = [
  fingerprint(base[5]!), // IsCpo, i Ps i0, r Ps r0, r0 Pu, i0 Pu
  ',IsCpo(i_0;r_0),i \\Ps i_0,i_0 \\Pu,r \\Ps r_0,r_0 \\Pu,',
  ',IsCpo(i_0;r_0),i \\Ps i_0,i \\Pu,r \\Ps r_0,r_0 \\Pu,',
  ',IsCpo(i_0;r_0),i \\Ps i_0,i \\Pu,r \\Ps r_0,r \\Pu,',
  fingerprint(base[6]!),
];
checkPath(63, p56.map(ensure), true);

// reverse for 7->8
console.log('\n78');
const p78 = [
  fingerprint(base[7]!),
  ',IsCpo(i_0;r_0),i \\Ps i_0,i \\Pu,r \\Ps r_0,r_0 \\Pu,r \\Pne i,',
  ',IsCpo(i_0;r_0),i \\Ps i_0,i_0 \\Pu,r \\Ps r_0,r_0 \\Pu,r \\Pne i,',
  ',IsCpo(i_0;r_0),i \\Ps i_0,r \\Ps r_0,r_0 \\Pu,i_0 \\Pu,r \\Pne i,',
  fingerprint(base[8]!),
];
checkPath(63, p78.map(ensure), true);

// 9->10 and 10->11
console.log('\n9-11');
const p911 = [
  fingerprint(base[9]!),
  ',i \\Ps i_0,IsCpo(i_0;r_0),r \\Ps r_0,r_0 \\Pu,i_0 \\Pu,Rcpo(i_0;r_0),r \\Pne i,',
  ',i \\Ps i_0,r \\Ps r_0,IsCpo(i_0;r_0),r_0 \\Pu,i_0 \\Pu,Rcpo(i_0;r_0),r \\Pne i,',
  ',i \\Ps i_0,r \\Ps r_0,IsCpo(i_0;r_0),i_0 \\Pu,r_0 \\Pu,Rcpo(i_0;r_0),r \\Pne i,',
  fingerprint(base[10]!),
  // drop r0 Pu then i0->i
  ',i \\Ps i_0,i_0 \\Pu,r \\Ps r_0,IsCpo(i_0;r_0),Rcpo(i_0;r_0),r \\Pne i,',
  ',i \\Ps i_0,i_0 \\Pu,r \\Ps r_0,IsCpo(i_0;r_0),r \\Pne i,', // ? 
  fingerprint(base[11]!),
];
checkPath(63, p911.map(ensure), true);
