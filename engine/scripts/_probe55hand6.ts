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
  // A
  ',\\In \\Ps i,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
  // E
  ',\\In \\Ps i,Cpo(r),r \\On,IsCpo(i;r),i \\nPu,i \\On,Cpo(r),r \\On,Rcpo(i;r),',
  // G
  ',\\In \\Ps i,Cpo(r),r \\On,IsCpo(i;r),i \\On,i \\nPu,Cpo(r),r \\On,Rcpo(i;r),',
  // H
  ',\\In \\Ps i,Cpo(r),r \\On,i \\On,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,Rcpo(i;r),',
  // block nPu past Cu
  ',\\In \\Ps i,Cpo(r),r \\On,i \\On,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,Rcpo(i;r),',
  // InPs past Cs
  ',Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(i;r),Cpo(r),r \\On,i \\nPu,Rcpo(i;r),',
  // move i nPu left past Ru,Cu (= past Cpo block)
  ',Cpo(r),r \\On,\\In \\Ps i,i \\On,IsCpo(i;r),i \\nPu,Cpo(r),r \\On,Rcpo(i;r),',
  // i nPu left past IsCpo
  ',Cpo(r),r \\On,\\In \\Ps i,i \\On,i \\nPu,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
  // i nPu left past i On
  ',Cpo(r),r \\On,\\In \\Ps i,i \\nPu,i \\On,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
  // i nPu left past InPs
  ',Cpo(r),r \\On,i \\nPu,\\In \\Ps i,i \\On,IsCpo(i;r),Cpo(r),r \\On,Rcpo(i;r),',
  // i nPu left past Cs to front = G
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
  // mids: InPs IsCpo past i nPu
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
console.log(fails === 0 ? 'ALL OK' : `fails=${fails}`);
if (fails === 0) {
  console.log('\n--- TeX then fragment ---');
  for (const s of path) {
    console.log(`\\Rq, ${fp(s).replace(/^,/, '').replace(/,$/, '')}, \\\\`);
  }
}
