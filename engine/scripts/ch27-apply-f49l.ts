import { just, hypFor, fingerprint as fp, checkPath } from './ch27-lab';
import * as fs from 'fs';

const hyp = hypFor(81, 1);
const saved = JSON.parse(fs.readFileSync('engine/scripts/ch27-81-then1-f49-partial.json', 'utf8'));
const R = saved.R as string;
const p = saved.path as string[];
function go(n: string, next: string) {
  const j = just(81, p[p.length - 1]!, fp(next), hyp);
  console.log(n, j ?? 'FAIL');
  if (!j) return false;
  p.push(fp(next));
  return true;
}
console.log('start', p[p.length - 1]);

// Pc|Is|In|Is10|Cpo|rOn|iOn|Rcpos|...
go('Is10 past Cpo|rOn',
  ',r_1 \\Pc r_10,IsCpo(i;r),\\In \\Pn i,Cpo(r),r \\On,IsCpo(i;r_10),i \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,');
go('Is10 past Cpo|rOn|iOn',
  ',r_1 \\Pc r_10,IsCpo(i;r),\\In \\Pn i,Cpo(r),r \\On,i \\On,IsCpo(i;r_10),Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,');
go('Is10 past Cpo|rOn|iOn|Rcpos',
  ',r_1 \\Pc r_10,IsCpo(i;r),\\In \\Pn i,Cpo(r),r \\On,i \\On,Rcpo(i;r),Rcpo(r_1;r),IsCpo(i;r_10),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,');
go('Is10 past Cpo only',
  ',r_1 \\Pc r_10,IsCpo(i;r),\\In \\Pn i,Cpo(r),IsCpo(i;r_10),r \\On,i \\On,Rcpo(i;r),Rcpo(r_1;r),r_1 \\Os,&Tm(r_10),IsCpo(r_1;r),i \\nPu,r_10 \\nPc r,');

fs.writeFileSync('engine/scripts/ch27-81-then1-f49-partial.json', JSON.stringify({ path: p, R }, null, 2));
console.log('saved', p.length);
