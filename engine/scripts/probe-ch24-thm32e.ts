import { just, checkPath, ensure } from './ch24-lab';

const base = [
  ',i \\Pu,R(i),Del(j),',
  ',i \\Pu,Del(j),',
  ',i \\Pu,i \\Pu,Del(j),',
  ',i \\Pu,i \\Pu,R(i),Del(j),',
  ',i \\Pu,i \\Pu,Del(j),R(i),',
  ',i \\Pu,Del(j),R(i),',
].map(ensure);

const then = [
  ',i \\nPu,\\In \\Ps i,R(i),Del(j),',
  ',\\In \\Ps i,i \\nPu,R(i),Del(j),',
  ',\\In \\Ps i,i \\nPu,i \\On,R(i),Del(j),',
  ',\\In \\Ps i,i \\On,i \\nPu,R(i),Del(j),',
  ',i \\nPu,i \\On,\\In \\Ps i,R(i),Del(j),',
  ',i \\nPu,\\In \\Ps i,i \\On,R(i),Del(j),', // adjacency for nsiin
  ',i \\nPu,i \\On,\\In \\Pn i,R(i),Del(j),', // nsiin
  ',i \\nPu,i \\On,\\In \\Pn i,Del(j),R(i),',
  ',i \\nPu,\\In \\Ps i,i \\On,Del(j),R(i),', // rev nsiin
  ',\\In \\Ps i,i \\nPu,i \\On,Del(j),R(i),',
].map(ensure);

console.log('BASE');
console.log(checkPath(32, base) < 0 ? 'OK' : 'FAIL');
console.log('THEN');
console.log(checkPath(32, then) < 0 ? 'OK' : 'FAIL');
