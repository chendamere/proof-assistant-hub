import { jMany } from './probe-ch16-138-lib';
const bb = (c: string) => String.raw`\Bb{${c}}{,\Ot n,}{,t \Od n,}`;
const mk = (items: string[], cond: string) => String.raw`,\Bb{t \Pu}{,x \Od y,}{,${items.map((y) => (y === 'BB' ? bb(cond) : y)).join(',')},},`;
const tests: string[][] = [
  ['t \\Ob m', 'm_1 \\Pc j', 'BB', 'm \\Os'],
  ['i \\Ob m_1', 't \\Ob m', 'm_1 \\Pc j', 'BB', 'm \\Os'],
  ['i \\nPu', 'i \\Ob m_1', 't \\Ob m', 'm_1 \\Pc j', 'BB'],
  ['i \\nPu', 'i \\Ob m_1', 't \\Ob m', 'm_1 \\Pc j', 'BB', 'm \\Os'],
  ['i \\Ob m_1', 't \\Ob m', 'm_1 \\Pc j', 'BB', 'm \\Os', 'm_1 \\Os'],
  ['t \\Ob m', 'm_1 \\Pc j', 'BB', 'm \\Os', 'm_1 \\Os'],
];
for (const x of tests) {
  console.log(x.join(' ; '), jMany(mk(x, 'j \\Pc m'), mk(x, 'm_1 \\Pc m')).join('|') || '-');
}
