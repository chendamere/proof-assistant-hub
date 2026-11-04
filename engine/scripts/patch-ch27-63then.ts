import fs from 'fs';

const p = 'src/data/theorems/Recursive_Function_Rcpo.tex';
let t = fs.readFileSync(p, 'utf8');
const start = ', i \\nPu, \\In \\Ps i, i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0),\\\\\\\\';
const end = 'conclusion:\\\\\\\\';
const i = t.indexOf(start);
const j = t.indexOf(end, i);
console.log('markers', i, j);
if (i < 0 || j < 0) process.exit(1);

const thenBody = `, i \\nPu, \\In \\Ps i, i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0),\\\\\\\\
\\Rq, i \\On, i \\Op, i \\nPu, \\In \\Ps i, i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0),\\\\\\\\
\\Rq, i \\Op, i \\On, i \\nPu, \\In \\Ps i, i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0),\\\\\\\\
\\Rq, i \\Op, i \\nPu, i \\On, \\In \\Ps i, i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0),\\\\\\\\
\\Rq, i \\Op, i \\nPu, \\In \\Ps i, i \\On, i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0),\\\\\\\\
\\Rq, i \\Op, i \\nPu, i \\On, \\In \\Pn i, i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0),\\\\\\\\
\\Rq, i \\Op, i \\On, i \\nPu, \\In \\Pn i, i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0),\\\\\\\\
\\Rq, i \\On, i \\Op, i \\nPu, \\In \\Pn i, i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0),\\\\\\\\
\\Rq, i \\On, i \\Op, i \\nPu, \\In \\Pn i, i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0), r \\Pne i,\\\\\\\\
\\Rq, i \\On, i \\nPu, i \\Op, \\In \\Pn i, i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0), r \\Pne i,\\\\\\\\
\\Rq, i \\On, i \\nPu, \\In \\Pn i, i \\Op, i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0), r \\Pne i,\\\\\\\\
\\Rq, i \\On, \\In \\Pn i, i \\nPu, i \\Op, i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0), r \\Pne i,\\\\\\\\
\\Rq, \\In \\Ps i, i \\On, i \\nPu, i \\Op, i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0), r \\Pne i,\\\\\\\\
\\Rq, \\In \\Ps i, i \\On, i \\Op, i \\nPu, i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0), r \\Pne i,\\\\\\\\
\\Rq, \\In \\Ps i, i \\nPu, i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0), r \\Pne i,\\\\\\\\
\\Rq, i \\nPu, \\In \\Ps i, i \\Ps i_0, r \\Ps r_0, IsCpo(i_0;r_0), Rcpo(i_0;r_0), r \\Pne i,\\\\\\\\
`;

t = t.slice(0, i) + thenBody + t.slice(j);
fs.writeFileSync(p, t);
console.log('patched then body');
