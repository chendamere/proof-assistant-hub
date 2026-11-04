import { just, hypFor, fingerprint as fp, stepsFor, checkPath } from './ch27-lab';
import * as fs from 'fs';

const hyp = hypFor(81, 1);
const L = fp(stepsFor(81, 'then', 1)[49]!);
const R = fp(stepsFor(81, 'then', 1)[50]!);
const saved = JSON.parse(fs.readFileSync('engine/scripts/ch27-81-then1-f49-partial.json', 'utf8')).path as string[];
const p = [L];
function go(n: string, next: string) {
  const j = just(81, p[p.length - 1]!, fp(next), hyp);
  console.log(n, j ?? 'FAIL');
  if (!j) return false;
  p.push(fp(next));
  return true;
}
for (let i = 1; i < saved.length; i++) {
  const j = just(81, p[p.length - 1]!, saved[i]!, hyp);
  if (!j) {
    console.log('replay fail', i);
    break;
  }
  p.push(saved[i]!);
}
console.log('replayed', p.length, p[p.length - 1]);

// Expect after Is10 past iOn: Pc|Is|In|iOn|Is10|Cpo|...
go('iOn past Is10',
  ',r_1 \\Pc r_10,IsCpo(i;r),\\In \\Pn i,IsCpo(i;r_10),i \\On,Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,');
go('iOn past Is10|Cpo|rOn',
  ',r_1 \\Pc r_10,IsCpo(i;r),\\In \\Pn i,IsCpo(i;r_10),Cpo(r),r \\On,i \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,');
go('iOn past Is10|Cpo|rOn|Rcpos',
  ',r_1 \\Pc r_10,IsCpo(i;r),\\In \\Pn i,IsCpo(i;r_10),Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),i \\On,r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,');
go('In past Is NOW',
  ',r_1 \\Pc r_10,\\In \\Pn i,IsCpo(i;r),IsCpo(i;r_10),Cpo(r),r \\On,Rcpo(i;r),Rcpo(r_1;r),i \\On,r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,');

fs.writeFileSync('engine/scripts/ch27-81-then1-f49-partial.json', JSON.stringify({ path: p, R }, null, 2));
console.log('saved', p.length);
console.log('check', checkPath(81, p, false, hyp));
