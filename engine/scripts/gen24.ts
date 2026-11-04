import fs from 'fs';
import { just } from './ch23-lab';

const P = ',t \\nPs j, m \\nPs j, Ins(t;j),';
const Aarm = ', t \\nPs j, m \\nPs j, Ins(t;j), m \\Ps j,';
const Barm = ', t \\nPs j, m \\nPs j, Ins(t;j), m \\nPs j,';
const bb = (a: string, b: string) => `, \\Bb{}{${a}}{${b}},`;
const steps: string[] = [
  P,
  `${P} \\Bb{if(m \\Ps j)}{,}{,},`,
  `${P} \\Bb{}{,m \\Ps j,}{,m \\nPs j,},`,
  bb(Aarm, Barm),
  bb(', \\Or,', Barm),
  bb(', t \\nPs j, \\Or,', Barm),
  bb(', t \\nPs j, m \\nPs j, \\Or,', Barm),
  bb(', t \\nPs j, m \\nPs j, t \\nPu, \\Or,', Barm),
  bb(', t \\nPs j, m \\nPs j, t \\nPu, t \\Oa j, \\Or,', Barm),
  bb(', t \\nPs j, m \\nPs j, Ins(t;j), \\Or,', Barm),
  bb(', t \\nPs j, m \\nPs j, Ins(t;j), m \\Ps j, \\Or,', Barm),
  `${P} \\Bb{}{,m \\Ps j, \\Or,}{,m \\nPs j,},`,
  `${P} \\Bb{if(m \\Ps j)}{, \\Or,}{,},`,
  `${P} m \\nPs j,`,
];
let bad = 0;
for (let i = 0; i + 1 < steps.length; i++) {
  const j = just(24, steps[i]!, steps[i + 1]!);
  console.log(i, j ?? 'FAIL');
  if (!j) {
    bad++;
    console.log(`  L ${steps[i]}\n  R ${steps[i + 1]}`);
  }
}
console.log(bad ? `FAILS ${bad}` : 'ALL OK');
fs.writeFileSync(
  'engine/scripts/out/proof24.tex',
  steps.map((s, i) => (i === 0 ? s : `\\Rq, ${s.replace(/^, ?/, '')}`) + (i === steps.length - 1 ? '' : '\\\\\\\\')).join('\n') + '\n'
);
