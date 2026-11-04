import { just, hypFor, fingerprint as fp } from './ch27-lab.ts';
const T = 55;
const hyp = hypFor(T, 2);

const tests: Array<[string, string, string]> = [
  // from start: swap Rcpo past IsCpo(j)?
  [
    's0 Rcpo past IsCpo',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ],
  [
    's0b Rcpo left of IsCpo',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(j;r),IsCpo(j;r),Rcpo(i;r),',
  ],
  [
    's0c Rcpo(i) to i On',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),IsCpo(j;r),Rcpo(j;r),',
  ],
  // mid: IsCpo left of i On (known derived)
  [
    'm1 IsCpo left of iOn',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),i \\On,Rcpo(j;r),Rcpo(i;r),',
  ],
  // after m1: swap Rcpo?
  [
    'm1a swap Rcpo',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),i \\On,Rcpo(j;r),Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),i \\On,Rcpo(i;r),Rcpo(j;r),',
  ],
  [
    'm1b IsCpo left of rOn',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),i \\On,Rcpo(j;r),Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),IsCpo(j;r),r \\On,i \\On,Rcpo(j;r),Rcpo(i;r),',
  ],
  [
    'm1c Rcpo(i) next to iOn',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),i \\On,Rcpo(j;r),Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),i \\On,Rcpo(i;r),Rcpo(j;r),',
  ],
  // path: move Rcpo(i) left to sit after i On, with IsCpo still right
  [
    'r1 swap Rcpos',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ],
  [
    'r2 Rcpo(i) past IsCpo',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),IsCpo(j;r),Rcpo(j;r),',
  ],
  [
    'fold with IsCpo after Rcpo(i)',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),IsCpo(j;r),Rcpo(j;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Rcpo(i;r),IsCpo(j;r),Rcpo(j;r),',
  ],
  // bubble IsCpo after fold
  [
    'af1',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Rcpo(i;r),IsCpo(j;r),Rcpo(j;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
  ],
  [
    'af2',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
    ',\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),i \\nPu,Rcpo(i;r),Rcpo(j;r),',
  ],
  [
    'af3 swap Rcpo',
    ',\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),i \\nPu,Rcpo(i;r),Rcpo(j;r),',
    ',\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),i \\nPu,Rcpo(j;r),Rcpo(i;r),',
  ],
  // alternate: bubble IsCpo all the way first (like reverse of 440 path)
  [
    'b1 IsCpo past iOn',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),i \\On,Rcpo(j;r),Rcpo(i;r),',
  ],
  [
    'b2 past rOn',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,IsCpo(j;r),i \\On,Rcpo(j;r),Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),IsCpo(j;r),r \\On,i \\On,Rcpo(j;r),Rcpo(i;r),',
  ],
  [
    'b3 past Cpo',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),IsCpo(j;r),r \\On,i \\On,Rcpo(j;r),Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,IsCpo(j;r),Cpo(r),r \\On,i \\On,Rcpo(j;r),Rcpo(i;r),',
  ],
  [
    'b4 past nPu',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,IsCpo(j;r),Cpo(r),r \\On,i \\On,Rcpo(j;r),Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(j;r),Rcpo(i;r),',
  ],
  // after b4: need Rcpo swap then fold — swap may fail; try fold with wrong Rcpo order already tested FAIL
  // try moving Rcpo(i) left before IsCpos join
  [
    'alt after b3: move Rcpo(i) left along',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,IsCpo(j;r),Cpo(r),r \\On,i \\On,Rcpo(j;r),Rcpo(i;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,IsCpo(j;r),Cpo(r),r \\On,i \\On,Rcpo(i;r),Rcpo(j;r),',
  ],
  [
    'alt2 Rcpo(i) past IsCpo while mid',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,IsCpo(j;r),Rcpo(i;r),Rcpo(j;r),',
    ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),IsCpo(j;r),Rcpo(j;r),',
  ],
  // final path pieces already known from p2d
  [
    'fin1a',
    ',IsCpo(i;r),IsCpo(j;r),i \\nPu,\\In \\Ps i,Rcpo(j;r),Rcpo(i;r),',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),\\In \\Ps i,Rcpo(j;r),Rcpo(i;r),',
  ],
  [
    'fin1b',
    ',IsCpo(i;r),i \\nPu,IsCpo(j;r),\\In \\Ps i,Rcpo(j;r),Rcpo(i;r),',
    ',i \\nPu,IsCpo(i;r),IsCpo(j;r),\\In \\Ps i,Rcpo(j;r),Rcpo(i;r),',
  ],
  [
    'fin2a',
    ',i \\nPu,IsCpo(i;r),IsCpo(j;r),\\In \\Ps i,Rcpo(j;r),Rcpo(i;r),',
    ',i \\nPu,IsCpo(i;r),\\In \\Ps i,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ],
  [
    'fin2b',
    ',i \\nPu,IsCpo(i;r),\\In \\Ps i,IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
    ',i \\nPu,\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),Rcpo(j;r),Rcpo(i;r),',
  ],
  // after fold with IsCpo after: get to current TeX post-fold shape
  [
    'post to TeX462 shape with Rcpo(j) first',
    ',\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),i \\nPu,Rcpo(i;r),Rcpo(j;r),',
    ',\\In \\Ps i,IsCpo(i;r),IsCpo(j;r),i \\nPu,Rcpo(j;r),Rcpo(i;r),',
  ],
];
for (const [lab, a, b] of tests) console.log(lab, just(T, a, b, hyp) ?? 'FAIL');
