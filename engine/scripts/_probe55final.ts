import { just, hypFor, fingerprint } from './ch27-lab.ts';
const THM = 55;
const hyp = hypFor(THM, 0);
const fp = fingerprint;

const path = [
  ',i \\nPu,\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,Cpo(r),r \\On,Rcpo(i;r),',
  ',IsCpo(i;r),i \\nPu,\\In \\Ps i,Cpo(r),r \\On,Rcpo(i;r),',
  ',IsCpo(i;r),\\In \\Ps i,i \\nPu,Cpo(r),r \\On,Rcpo(i;r),',
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,Rcpo(i;r),',
  ',\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,Rcpo(i;r),',
  ',\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),',
  // A Cu past iOn
  ',\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
  // Move InPs to before i On
  ',IsCpo(i;r),\\In \\Ps i,Cpo(r),r \\On,i \\nPu,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
  ',IsCpo(i;r),Cpo(r),r \\On,\\In \\Ps i,i \\nPu,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
  ',IsCpo(i;r),Cpo(r),r \\On,i \\nPu,\\In \\Ps i,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
  // IsCpo past Cs so IsCpo next to i nPu without InPs before
  ',Cpo(r),r \\On,IsCpo(i;r),i \\nPu,\\In \\Ps i,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
  // nPu past IsCpo (no InPs before!)
  ',Cpo(r),r \\On,i \\nPu,IsCpo(i;r),\\In \\Ps i,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
  // IsCpo past InPs
  ',Cpo(r),r \\On,i \\nPu,\\In \\Ps i,IsCpo(i;r),i \\On,Cpo(r),r \\On,Rcpo(i;r),',
  // IsCpo past iOn
  ',Cpo(r),r \\On,i \\nPu,\\In \\Ps i,i \\On,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
  // i nPu past Cs to front = G
  ',i \\nPu,Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
  // nsiin
  ',i \\nPu,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
  // hyp
  ',i \\nPu,Cpo(r),r \\On,i \\On,\\In \\Pn i,IsCpo(i;r),Rcpo(i;r),Cpo(r),r \\On,',
  // rev
  ',i \\nPu,Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(i;r),Rcpo(i;r),Cpo(r),r \\On,',
  // IsCpo left past iOn
  ',i \\nPu,Cpo(r),r \\On,\\In \\Ps i,IsCpo(i;r),i \\On,Rcpo(i;r),Cpo(r),r \\On,',
  // InPs left past Cs
  ',i \\nPu,\\In \\Ps i,Cpo(r),r \\On,IsCpo(i;r),i \\On,Rcpo(i;r),Cpo(r),r \\On,',
  // IsCpo left past Cs
  ',i \\nPu,\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\On,Rcpo(i;r),Cpo(r),r \\On,',
  // mids InPs IsCpo past nPu
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,Cpo(r),r \\On,i \\On,Rcpo(i;r),Cpo(r),r \\On,',
  ',IsCpo(i;r),i \\nPu,\\In \\Ps i,Cpo(r),r \\On,i \\On,Rcpo(i;r),Cpo(r),r \\On,',
  ',IsCpo(i;r),\\In \\Ps i,i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),Cpo(r),r \\On,',
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),Cpo(r),r \\On,',
  // fold
  ',\\In \\Ps i,IsCpo(i;r),i \\nPu,Rcpo(i;r),Cpo(r),r \\On,',
  // final
  ',IsCpo(i;r),\\In \\Ps i,i \\nPu,Rcpo(i;r),Cpo(r),r \\On,',
  ',IsCpo(i;r),i \\nPu,\\In \\Ps i,Rcpo(i;r),Cpo(r),r \\On,',
  ',i \\nPu,IsCpo(i;r),\\In \\Ps i,Rcpo(i;r),Cpo(r),r \\On,',
  ',i \\nPu,\\In \\Ps i,IsCpo(i;r),Rcpo(i;r),Cpo(r),r \\On,',
];

let fails = 0;
for (let i = 0; i < path.length - 1; i++) {
  const j = just(THM, path[i]!, path[i + 1]!, hyp);
  if (!j) {
    fails++;
    console.log(`FAIL ${i}->${i + 1}`);
    console.log(' L', fp(path[i]!));
    console.log(' R', fp(path[i + 1]!));
  } else console.log(`ok ${i}->${i + 1}: ${j}`);
}
console.log(fails === 0 ? 'ALL OK n=' + path.length : `fails=${fails}`);
if (fails === 0) {
  for (const s of path) {
    console.log(`\\Rq, ${fp(s).replace(/^,/, '').replace(/,$/, '')}, \\\\`);
  }
}
