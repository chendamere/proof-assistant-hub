/**
 * Splice verified mid-steps into Function_Cpo theorem 35's induction proof.
 */
import fs from 'fs';

const texPath = 'src/data/theorems/Function_Cpo.tex';
const data = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8')) as {
  proofs: Record<
    string,
    { base: string[]; then: string[]; hypothesis: { left: string; right: string }; conclusion: { left: string; right: string } }[]
  >;
};
const key = Object.keys(data.proofs).find((k) => k.startsWith('Function_Cpo::35::'))!;
const proof = data.proofs[key]![0]!;
const searched = (
  JSON.parse(fs.readFileSync('out/ch26-mids.json', 'utf8')) as {
    '35:then': { index: number; mids: string[] }[];
  }
)['35:then'];

function bb(t: string, f: string) {
  return `,\\Bb{if( j \\Pu)}{,${t},}{,${f},},`;
}
const TRUE = '\\In \\Ps i, i \\nPc r, j \\nPc r, i \\nPu, Cpo(r), Rc(i;j)';
const TRUE33 = 'i \\nPc r, j \\nPc r, i \\nPu, Cpo(r), Rc(i;j)';

const fa14 = [
  'j \\nPu, i \\nPc r, j \\nPc r, i \\nPu, \\In \\Ps i, i \\On, j \\On, Rc(i;j), Cpo(r)',
  'j \\nPu, i \\nPc r, j \\nPc r, i \\nPu, i \\On, \\In \\Pn i, j \\On, Rc(i;j), Cpo(r)',
  'j \\nPu, i \\nPc r, i \\nPu, j \\nPc r, i \\On, \\In \\Pn i, j \\On, Rc(i;j), Cpo(r)',
  'j \\nPu, i \\nPc r, i \\nPu, i \\On, j \\nPc r, \\In \\Pn i, j \\On, Rc(i;j), Cpo(r)',
  'j \\nPu, i \\nPu, i \\nPc r, i \\On, j \\nPc r, \\In \\Pn i, j \\On, Rc(i;j), Cpo(r)',
  'j \\nPu, i \\nPu, i \\On, i \\nPc r, j \\nPc r, \\In \\Pn i, j \\On, Rc(i;j), Cpo(r)',
  'j \\nPu, i \\nPu, i \\On, i \\nPc r, \\In \\Pn i, j \\nPc r, j \\On, Rc(i;j), Cpo(r)',
  'j \\nPu, i \\nPu, i \\On, i \\nPc r, \\In \\Pn i, j \\On, j \\nPc r, Rc(i;j), Cpo(r)',
  'j \\nPu, i \\nPu, i \\On, i \\nPc r, j \\On, \\In \\Pn i, j \\nPc r, Rc(i;j), Cpo(r)',
  'j \\nPu, i \\nPu, i \\On, j \\On, i \\nPc r, \\In \\Pn i, j \\nPc r, Rc(i;j), Cpo(r)',
];
const fa16 = [
  'j \\nPu, i \\nPu, i \\On, \\In \\Pn i, j \\On, i \\nPc r, j \\nPc r, Cpo(r), Rc(i;j)',
  'j \\nPu, i \\nPu, \\In \\Ps i, i \\On, j \\On, i \\nPc r, j \\nPc r, Cpo(r), Rc(i;j)',
  'j \\nPu, i \\nPu, \\In \\Ps i, i \\On, i \\nPc r, j \\On, j \\nPc r, Cpo(r), Rc(i;j)',
  'j \\nPu, i \\nPu, \\In \\Ps i, i \\On, i \\nPc r, j \\nPc r, j \\On, Cpo(r), Rc(i;j)',
  'j \\nPu, i \\nPu, \\In \\Ps i, i \\nPc r, i \\On, j \\nPc r, j \\On, Cpo(r), Rc(i;j)',
  'j \\nPu, i \\nPu, \\In \\Ps i, i \\nPc r, j \\nPc r, i \\On, j \\On, Cpo(r), Rc(i;j)',
];
const fa33 = [
  'j \\nPu, i \\nPc r, j \\nPc r, j \\nPs r, i \\nPu, Cpo(r), Rc(i;j)',
  'j \\nPu, i \\nPc r, j \\nPc r, i \\nPu, Cpo(r), Rc(i;j)',
];

const manual = new Map<number, string[]>([
  [14, fa14.map((f) => bb(TRUE, f))],
  [16, fa16.map((f) => bb(TRUE, f))],
  [33, fa33.map((f) => `,\\In \\Ps i,${bb(TRUE33, f).slice(1)}`)],
]);
for (const g of searched) manual.set(g.index, g.mids);

const then: string[] = [];
proof.then.forEach((step, i) => {
  then.push(step);
  const extra = manual.get(i);
  if (extra) then.push(...extra);
});

function restoreIf(s: string) {
  return s.replace(/\\Bb\{\s*([A-Za-z][A-Za-z0-9_]*) \\Pu\}/g, '\\Bb{if( $1 \\Pu)}');
}
function asLine(expr: string, rq: boolean) {
  let s = restoreIf(expr.trim());
  if (!s.startsWith(',')) s = ',' + s;
  if (!s.endsWith(',')) s = s + ',';
  return (rq ? '\\Rq' : '') + s + '\\\\';
}
function block(steps: string[]) {
  return steps.map((s, i) => asLine(s, i > 0)).join('\n');
}

const hypL = proof.hypothesis.left.trim().replace(/,\s*$/, '');
const hypR = proof.hypothesis.right.trim().replace(/^,\s*/, '').replace(/,\s*$/, '');
const cL = proof.conclusion.left.trim().replace(/,\s*$/, '');
const cR = proof.conclusion.right.trim().replace(/^,\s*/, '').replace(/,\s*$/, '');

const math = `\\begin{math} 
premise \\; 1:\\\\
${block(proof.base)}
premise \\; 2:\\\\
${hypL}, \\Rq ,${hypR},\\Ri \\\\
${block(then)}
conclusion:\\\\
${cL}, \\Rq ,${cR},
\\end{math}`;

const tex = fs.readFileSync(texPath, 'utf8');
const anchor = '\\subsection{Rc(i;j)}';
const at = tex.indexOf(anchor);
if (at < 0) throw new Error('no Rc subsection');
const begin = tex.indexOf('\\begin{math}', at);
const end = tex.indexOf('\\end{math}', begin);
if (begin < 0 || end < 0) throw new Error('no math');
const next = tex.slice(at + anchor.length, begin);
if (next.includes('\\subsection{')) throw new Error('anchor spanned subsections');
const updated = tex.slice(0, begin) + math + tex.slice(end + '\\end{math}'.length);
fs.writeFileSync(texPath, updated);
console.log('then steps', proof.then.length, '->', then.length);
console.log('wrote', texPath);
