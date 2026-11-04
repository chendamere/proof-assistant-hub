/** Generates the TeX proof body for ch23 thm 23 and verifies each step in-context. npx tsx engine/scripts/gen23.ts */
import { just } from './ch23-lab';

const A: string[] = [
  ', t \\nPs j, m \\nPs j, m \\Ob n_0, n_0 \\Ps j, Ins(t;j), m \\Ps j, n_0 \\Os,',
  ', t \\nPs j, m \\nPs j, Ins(t;j), m \\Ob n_0, n_0 \\Op, n_0 \\Ps j, m \\Ps j, n_0 \\Os,',
  ', m \\nPs j, t \\nPs j, Ins(t;j), m \\Ob n_0, n_0 \\Op, n_0 \\Ps j, m \\Ps j, n_0 \\Os,',
  ', m \\nPs j, t \\nPs j, Ins(t;j), j \\nPu, m \\Ob n_0, n_0 \\Op, n_0 \\Ps j, m \\Ps j, n_0 \\Os,',
  ', m \\nPs j, t \\nPs j, Ins(t;j), j \\nPu, m \\Ob n_0, n_0 \\Op, m \\Ps j, n_0 \\Ps j, n_0 \\Os,',
  ', m \\nPs j, t \\nPs j, Ins(t;j), j \\nPu, m \\Ob n_0, m \\Ps j, n_0 \\Op, n_0 \\Ps j, n_0 \\Os,',
  ', m \\nPs j, t \\nPs j, Ins(t;j), j \\nPu, m \\Ps j, m \\Ob n_0, n_0 \\Op, n_0 \\Ps j, n_0 \\Os,',
  ', m \\nPs j, t \\nPs j, Ins(t;j), m \\Ps j, j \\nPu, m \\Ob n_0, n_0 \\Op, n_0 \\Ps j, n_0 \\Os,',
  ', m \\nPs j, t \\nPs j, Ins(t;j), m \\Ps j, m \\nPu, m \\Ob n_0, n_0 \\Op, n_0 \\Ps j, n_0 \\Os,',
  ', m \\nPs j, t \\nPs j, Ins(t;j), m \\Ps j, m \\nPu, m \\Ob n_0, m \\Pb n_0, n_0 \\Op, n_0 \\Ps j, n_0 \\Os,',
  ', m \\nPs j, t \\nPs j, Ins(t;j), m \\Ps j, m \\nPu, m \\Ob n_0, n_0 \\Op, m \\Pb n_0, n_0 \\Ps j, n_0 \\Os,',
  ', m \\nPs j, t \\nPs j, Ins(t;j), m \\nPu, m \\Ps j, m \\Ob n_0, n_0 \\Op, m \\Pb n_0, n_0 \\Ps j, n_0 \\Os,',
  ', m \\nPs j, t \\nPs j, Ins(t;j), m \\nPu, m \\Ob n_0, m \\Ps j, n_0 \\Op, m \\Pb n_0, n_0 \\Ps j, n_0 \\Os,',
  ', m \\nPs j, t \\nPs j, Ins(t;j), m \\nPu, m \\Ob n_0, n_0 \\Op, m \\Ps j, m \\Pb n_0, n_0 \\Ps j, n_0 \\Os,',
  ', m \\nPs j, t \\nPs j, Ins(t;j), m \\nPu, m \\Ob n_0, n_0 \\Op, m \\Ps j, j \\Pb n_0, n_0 \\Ps j, n_0 \\Os,',
  ', m \\nPs j, t \\nPs j, Ins(t;j), m \\nPu, m \\Ob n_0, n_0 \\Op, m \\Ps j, n_0 \\Ps j, j \\Pb n_0, n_0 \\Os,',
  ', m \\nPs j, t \\nPs j, Ins(t;j), m \\nPu, m \\Ob n_0, n_0 \\Op, m \\Ps j, j \\Ps n_0, j \\Pb n_0, n_0 \\Os,',
  ', m \\nPs j, t \\nPs j, Ins(t;j), m \\nPu, m \\Ob n_0, n_0 \\Op, m \\Ps j, \\Or, n_0 \\Os,',
  ', m \\nPs j, t \\nPs j, Ins(t;j), m \\nPu, m \\Ob n_0, n_0 \\Op, \\Or, n_0 \\Os,',
  ', m \\nPs j, t \\nPs j, Ins(t;j), m \\nPu, m \\Ob n_0, \\Or, n_0 \\Os,',
  ', m \\nPs j, t \\nPs j, Ins(t;j), m \\nPu, \\Or, n_0 \\Os,',
  ', m \\nPs j, t \\nPs j, Ins(t;j), \\Or, n_0 \\Os,',
  ', m \\nPs j, t \\nPs j, Ins(t;j), \\Or,',
  ', m \\nPs j, t \\nPs j, t \\nPu, t \\Oa j, \\Or,',
  ', m \\nPs j, t \\nPs j, t \\nPu, \\Or,',
  ', m \\nPs j, t \\nPs j, \\Or,',
  ', m \\nPs j, \\Or,',
  ', \\Or,',
];
const B: string[] = [
  ', t \\nPs j, m \\nPs j, m \\Ob n_0, n_0 \\nPs j, Ins(t;j), m \\Ps j, n_0 \\Os,',
  ', t \\nPs j, m \\nPs j, m \\Ob n_0, n_0 \\nPs j, Ins(t;j), j \\Ob n_1, n_1 \\Os, m \\Ps j, n_0 \\Os,',
  ', t \\nPs j, m \\nPs j, m \\Ob n_0, n_0 \\nPs j, Ins(t;j), j \\Ob n_1, n_1 \\nPs n_0, n_1 \\Os, m \\Ps j, n_0 \\Os,',
  ', t \\nPs j, m \\nPs j, Ins(t;j), m \\Ob n_0, j \\nPn n_0, j \\Ob n_1, n_1 \\nPs n_0, n_1 \\Os, m \\Ps j, n_0 \\Os,',
  ', t \\nPs j, m \\nPs j, Ins(t;j), m \\Ob n_0, j \\nPn n_0, j \\Ob n_1, n_1 \\nPs n_0, m \\Ps j, n_1 \\Os, n_0 \\Os,',
  ', t \\nPs j, m \\nPs j, Ins(t;j), m \\Ob n_0, j \\nPn n_0, j \\Ob n_1, m \\Ps j, n_1 \\nPs n_0, n_1 \\Os, n_0 \\Os,',
  ', t \\nPs j, m \\nPs j, Ins(t;j), m \\Ob n_0, j \\nPn n_0, m \\Ps j, j \\Ob n_1, n_1 \\nPs n_0, n_1 \\Os, n_0 \\Os,',
  ', t \\nPs j, m \\nPs j, Ins(t;j), m \\Ob n_0, m \\Ps j, j \\nPn n_0, j \\Ob n_1, n_1 \\nPs n_0, n_1 \\Os, n_0 \\Os,',
  ', t \\nPs j, m \\nPs j, Ins(t;j), m \\Ps j, m \\Ob n_0, j \\nPn n_0, j \\Ob n_1, n_1 \\nPs n_0, n_1 \\Os, n_0 \\Os,',
  ', t \\nPs j, m \\nPs j, Ins(t;j), m \\Ps j, m \\Ob n_0, j \\Ob n_1, j \\nPn n_0, n_1 \\nPs n_0, n_1 \\Os, n_0 \\Os,',
  ', t \\nPs j, m \\nPs j, Ins(t;j), m \\Ps j, m \\Ob n_0, j \\Ob n_1, n_1 \\nPs n_0, j \\nPn n_0, n_1 \\Os, n_0 \\Os,',
  ', t \\nPs j, m \\nPs j, Ins(t;j), m \\Ps j, m \\Ob n_0, j \\Ob n_1, n_0 \\Ps n_1, n_1 \\nPs n_0, j \\nPn n_0, n_1 \\Os, n_0 \\Os,',
  ', t \\nPs j, m \\nPs j, Ins(t;j), m \\Ps j, m \\Ob n_0, j \\Ob n_1, n_0 \\Ps n_1, n_0 \\nPs n_1, j \\nPn n_0, n_1 \\Os, n_0 \\Os,',
  ', t \\nPs j, m \\nPs j, Ins(t;j), m \\Ps j, m \\Ob n_0, j \\Ob n_1, \\Or, j \\nPn n_0, n_1 \\Os, n_0 \\Os,',
  ', t \\nPs j, m \\nPs j, Ins(t;j), m \\Ps j, m \\Ob n_0, \\Or, j \\nPn n_0, n_1 \\Os, n_0 \\Os,',
  ', t \\nPs j, m \\nPs j, Ins(t;j), m \\Ps j, \\Or, j \\nPn n_0, n_1 \\Os, n_0 \\Os,',
  ', t \\nPs j, m \\nPs j, Ins(t;j), \\Or, j \\nPn n_0, n_1 \\Os, n_0 \\Os,',
  ', t \\nPs j, m \\nPs j, Ins(t;j), \\Or, n_1 \\Os, n_0 \\Os,',
  ', t \\nPs j, m \\nPs j, Ins(t;j), \\Or, n_0 \\Os,',
  ', t \\nPs j, m \\nPs j, Ins(t;j), \\Or,',
  ', t \\nPs j, m \\nPs j, t \\nPu, t \\Oa j, \\Or,',
  ', t \\nPs j, m \\nPs j, t \\nPu, \\Or,',
  ', t \\nPs j, m \\nPs j, \\Or,',
  ', t \\nPs j, \\Or,',
  ', \\Or,',
];
const pre: string[] = [
  ',t \\nPs j, m \\nPs j, Ins(t;j), m \\Ps j,',
  ',t \\nPs j, m \\nPs j, m \\Ob n_0, n_0 \\Os, Ins(t;j), m \\Ps j,',
  ',t \\nPs j, m \\nPs j, m \\Ob n_0, Ins(t;j), m \\Ps j, n_0 \\Os,',
  ',t \\nPs j, m \\nPs j, m \\Ob n_0, \\Bb{if(n_0 \\Ps j)}{,}{,}, Ins(t;j), m \\Ps j, n_0 \\Os,',
  ',t \\nPs j, m \\nPs j, m \\Ob n_0, \\Bb{}{,n_0 \\Ps j,}{,n_0 \\nPs j,}, Ins(t;j), m \\Ps j, n_0 \\Os,',
  ',t \\nPs j, m \\nPs j, m \\Ob n_0, \\Bb{}{,n_0 \\Ps j, Ins(t;j), m \\Ps j, n_0 \\Os,}{,n_0 \\nPs j, Ins(t;j), m \\Ps j, n_0 \\Os,},',
];
const bb = (a: string, b: string) => `, \\Bb{}{${a}}{${b}},`;
const post: string[] = [
  ', \\Bb{}{, m \\Pe j, \\Or,}{, \\Or,},',
  ', \\Bb{}{, m \\Pe j, \\Or,}{, m \\nPe j, \\Or,},',
  ', \\Bb{}{, m \\Pe j,}{, m \\nPe j,}, \\Or,',
  ', \\Bb{if(m \\Pe j)}{,}{,}, \\Or,',
  ', \\Or,',
];

const steps: string[] = [...pre];
for (const a of A) steps.push(bb(a, B[0]!));
for (const b of B.slice(1)) steps.push(bb(A[A.length - 1]!, b));
steps.push(...post);
const th = Number(process.argv[2] ?? 23);
let bad = 0;
for (let i = 0; i + 1 < steps.length; i++) {
  const j = just(th, steps[i]!, steps[i + 1]!);
  if (!j) {
    bad++;
    console.log(`FAIL ${i}->${i + 1}\n  L ${steps[i]}\n  R ${steps[i + 1]}`);
  }
}
console.log(bad ? `FAILS ${bad}` : 'ALL OK', steps.length);
import fs from 'fs';
fs.writeFileSync('engine/scripts/out/proof23.tex', steps.map((s, i) => (i === 0 ? s.replace(/^, ?/, ', ') : `\\Rq, ${s.replace(/^, ?/, '')}`) + (i === steps.length - 1 ? '' : '\\\\\\\\')).join('\n') + '\n');
