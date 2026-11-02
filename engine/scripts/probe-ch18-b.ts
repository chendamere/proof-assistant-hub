import { checkPath, hypFor } from './ch18-lab';

const t = 8;
const h = hypFor(t);
const X = '\\Bb{if(i \\Pu)}{,}{, j \\Pu,}';
const P = (s: string) => s; // identity

// A: t6 -> t7
const t6 = `,\\In \\Ps i,i \\nPu, \\Bb{if(j \\Pu)}{, ${X}, }{, i \\On, j \\On, Rc(i;j), },`;
const A1 = `,i \\nPu, \\In \\Ps i, \\Bb{if(j \\Pu)}{, ${X}, }{, i \\On, j \\On, Rc(i;j), },`;
const t7 = `,i \\nPu, \\Bb{if(j \\Pu)}{, \\In \\Ps i, ${X}, }{, \\In \\Ps i, i \\On, j \\On, Rc(i;j), },`;
// B: t7 -> t8
const B1 = `,i \\nPu, \\Bb{if(j \\Pu)}{, \\In \\Ps i, ${X}, }{, i \\On, \\In \\Pn i, j \\On, Rc(i;j), },`;
const t8 = `,i \\nPu, \\Bb{if(j \\Pu)}{, \\In \\Ps i, ${X}, }{, i \\On, j \\On, \\In \\Pn i, Rc(i;j), },`;
// C: t10 -> t11
const t10 = `,i \\nPu, \\Bb{if(j \\Pu)}{, \\In \\Ps i, }{, i \\On, j \\On, \\In \\Pn i, Rc(i;j),}, ${X},`;
const C1 = `,i \\nPu, \\Bb{if(j \\Pu)}{, \\In \\Ps i, }{, i \\On, \\In \\Pn i, j \\On, Rc(i;j),}, ${X},`;
const C2 = `,i \\nPu, \\Bb{if(j \\Pu)}{, \\In \\Ps i, }{, \\In \\Ps i, i \\On, j \\On, Rc(i;j),}, ${X},`;
const t11 = `,i \\nPu, \\In \\Ps i, \\Bb{if(j \\Pu)}{, }{, i \\On, j \\On, Rc(i;j),}, ${X},`;
// D: t11 -> t12
const D1 = `,\\In \\Ps i, i \\nPu, \\Bb{if(j \\Pu)}{, }{, i \\On, j \\On, Rc(i;j),}, ${X},`;
const D2 = `,\\In \\Ps i, i \\nPu, Rc(i;j), ${X},`;
const t12 = `,i \\nPu, \\In \\Ps i, Rc(i;j), ${X},`;

for (const [name, path] of [
  ['A', [t6, A1, t7]],
  ['B', [t7, B1, t8]],
  ['C', [t10, C1, C2, t11]],
  ['D', [t11, D1, D2, t12]],
] as Array<[string, string[]]>) {
  console.log(name);
  checkPath(t, path, h);
}
