import { just, ensure, checkPath, fingerprint } from './ch25-lab';

const finish = [
  ',t \\nPu,Ins(t_0;j_2),t \\Pe t_0,t \\Oa j_1,',
  // Pe before Ins(t0)
  ',t \\nPu,t \\Pe t_0,Ins(t_0;j_2),t \\Oa j_1,',
  // expand
  ',t \\nPu,t \\Pe t_0,t_0 \\nPu,t_0 \\Oa j_2,t \\Oa j_1,',
  // Pe past t0 nPu
  ',t \\nPu,t_0 \\nPu,t \\Pe t_0,t_0 \\Oa j_2,t \\Oa j_1,',
  // transfer j2 to t
  ',t \\nPu,t_0 \\nPu,t \\Pe t_0,t \\Oa j_2,t \\Oa j_1,',
  // reverse nPu: t0 nPu -> t nPu
  ',t \\nPu,t \\Pe t_0,t_0 \\nPu,t \\Oa j_2,t \\Oa j_1,',
  ',t \\nPu,t \\Pe t_0,t \\nPu,t \\Oa j_2,t \\Oa j_1,',
  // undup nPu
  ',t \\nPu,t \\Pe t_0,t \\Oa j_2,t \\Oa j_1,',
  // fold j2 — need nPu before Oa; Pe between. Move Pe left of nPu
  ',t \\Pe t_0,t \\nPu,t \\Oa j_2,t \\Oa j_1,',
  ',t \\Pe t_0,Ins(t;j_2),t \\Oa j_1,',
  ',t \\Pe t_0,Ins(t;j_2),t \\nPu,t \\Oa j_1,',
  ',t \\Pe t_0,Ins(t;j_2),Ins(t;j_1),',
].map(ensure);

console.log('finish');
const f = checkPath(12, finish);
console.log(f < 0 ? 'OK' : 'broke ' + f);
if (f >= 0) {
  console.log('L', fingerprint(finish[f]!));
  console.log('R', fingerprint(finish[f + 1]!));
}
