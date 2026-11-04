import { just, ensure, checkPath, fingerprint } from './ch25-lab';

const finish = [
  ',t \\nPu,Ins(t_0;j_2),t \\Pe t_0,t \\Oa j_1,',
  // expand Ins(t0)
  ',t \\nPu,t_0 \\nPu,t_0 \\Oa j_2,t \\Pe t_0,t \\Oa j_1,',
  // Pe past? already after Oa. Move Pe left before t0 Oa
  ',t \\nPu,t_0 \\nPu,t \\Pe t_0,t_0 \\Oa j_2,t \\Oa j_1,',
  // transfer j2 onto t
  ',t \\nPu,t_0 \\nPu,t \\Pe t_0,t \\Oa j_2,t \\Oa j_1,',
  // reverse nPu transfer
  ',t \\nPu,t \\Pe t_0,t \\nPu,t \\Oa j_2,t \\Oa j_1,',
  ',t \\nPu,t \\Pe t_0,t \\nPu,t \\Oa j_2,t \\Oa j_1,', // undup via merge
  ',t \\nPu,t \\Pe t_0,t \\Oa j_2,t \\Oa j_1,',
  // fold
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

// Fix undup and nPu merge
console.log(
  'undup nPu',
  just(12, ',t \\nPu,t \\nPu,t \\Oa j_2,', ',t \\nPu,t \\Oa j_2,') ?? 'FAIL'
);
console.log(
  'insert26 drop',
  just(12, ',Ins(t;j_2),t \\nPu,', ',Ins(t;j_2),') ?? 'FAIL'
);
console.log(
  'Pe past t0nPu',
  just(12, ',t_0 \\nPu,t \\Pe t_0,', ',t \\Pe t_0,t_0 \\nPu,') ?? 'FAIL'
);
console.log(
  'Pe past t0Oa',
  just(12, ',t_0 \\Oa j_2,t \\Pe t_0,', ',t \\Pe t_0,t_0 \\Oa j_2,') ?? 'FAIL'
);
