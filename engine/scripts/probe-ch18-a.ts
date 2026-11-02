import { just, hypFor } from './ch18-lab';

const t = 8;
const h = hypFor(t);
console.log('hyp', h);
const tests: Array<[string, string]> = [
  // s6 whole
  [
    ',\\In \\Ps i,i \\nPu,\\Bb{j \\Pu}{,\\Bb{i \\Pu}{,}{,j \\Pu,},}{,i \\On,j \\On,Rc(i;j),},',
    ',i \\nPu,\\Bb{j \\Pu}{,\\In \\Ps i,\\Bb{i \\Pu}{,}{,j \\Pu,},}{,\\In \\Ps i,i \\On,j \\On,Rc(i;j),},',
  ],
  // without i nPu
  [
    ',\\In \\Ps i,\\Bb{j \\Pu}{,\\Bb{i \\Pu}{,}{,j \\Pu,},}{,i \\On,j \\On,Rc(i;j),},',
    ',\\Bb{j \\Pu}{,\\In \\Ps i,\\Bb{i \\Pu}{,}{,j \\Pu,},}{,\\In \\Ps i,i \\On,j \\On,Rc(i;j),},',
  ],
  [
    ',\\In \\Ps i,\\Bb{j \\Pu}{,}{,i \\On,j \\On,Rc(i;j),},',
    ',\\Bb{j \\Pu}{,\\In \\Ps i,}{,\\In \\Ps i,i \\On,j \\On,Rc(i;j),},',
  ],
  [
    ',\\In \\Ps i,\\Bb{j \\Pu}{,}{,i \\On,j \\On,Rc(i;j),},',
    ',\\Bb{j \\Pu}{,\\In \\Ps i,}{,i \\On,j \\On,\\In \\Pn i,Rc(i;j),},',
  ],
  [
    ',\\In \\Ps i,\\Bb{j \\Pu}{,Rc(i;j),}{,i \\On,j \\On,Rc(i;j),},',
    ',\\Bb{j \\Pu}{,\\In \\Ps i,Rc(i;j),}{,\\In \\Ps i,i \\On,j \\On,Rc(i;j),},',
  ],
  [
    ',\\In \\Ps i,\\Bb{j \\Pu}{,R(i),}{,i \\On,Rc(i;j),},',
    ',\\Bb{j \\Pu}{,\\In \\Ps i,R(i),}{,\\In \\Ps i,i \\On,Rc(i;j),},',
  ],
  [',\\In \\Ps i,i \\nPu,A,', ',i \\nPu,\\In \\Ps i,A,'],
];
for (const [a, b] of tests) console.log(just(t, a, b, h), '\n  ', a, '\n  ', b);
