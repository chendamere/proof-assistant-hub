/**
 * Insert solved mid-steps into Function_Cpo theorem 38.
 */
import fs from 'fs';

const texPath = 'src/data/theorems/Function_Cpo.tex';
const data = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8')) as {
  proofs: Record<
    string,
    {
      base: string[];
      then: string[];
      hypothesis: { left: string; right: string };
      conclusion: { left: string; right: string };
    }[]
  >;
};
const key = Object.keys(data.proofs).find((k) => k.startsWith('Function_Cpo::38::'))!;
const proof = data.proofs[key]![0]!;
const saved = JSON.parse(fs.readFileSync('out/ch26-38-mids.json', 'utf8')) as {
  base: { index: number; mids: string[] }[];
  then: { index: number; mids: string[] }[];
};

function weave(steps: string[], extras: { index: number; mids: string[] }[]) {
  const map = new Map(extras.map((e) => [e.index, e.mids]));
  const out: string[] = [];
  steps.forEach((s, i) => {
    out.push(s);
    const m = map.get(i);
    if (m) out.push(...m);
  });
  return out;
}
function asLine(expr: string, rq: boolean) {
  let s = expr.trim();
  if (!s.startsWith(',')) s = ',' + s;
  if (!s.endsWith(',')) s = s + ',';
  return (rq ? '\\Rq' : '') + s + '\\\\';
}
function block(steps: string[]) {
  return steps.map((s, i) => asLine(s, i > 0)).join('\n');
}
const base = weave(proof.base, saved.base);
const then = weave(proof.then, saved.then);
const hypL = proof.hypothesis.left.trim().replace(/,\s*$/, '');
const hypR = proof.hypothesis.right.trim().replace(/^,\s*/, '').replace(/,\s*$/, '');
const cL = proof.conclusion.left.trim().replace(/,\s*$/, '');
const cR = proof.conclusion.right.trim().replace(/^,\s*/, '').replace(/,\s*$/, '');
const math = `\\begin{math} 
premise \\; 1:\\\\
${block(base)}
premise \\; 2:\\\\
${hypL}, \\Rq ,${hypR},\\Ri \\\\
${block(then)}
conclusion:\\\\
${cL}, \\Rq ,${cR},
\\end{math}`;

const tex = fs.readFileSync(texPath, 'utf8');
const anchor = '\\subsection{Other}';
const at = tex.indexOf(anchor);
if (at < 0) throw new Error('no Other');
const begin = tex.indexOf('\\begin{math}', at);
const end = tex.indexOf('\\end{math}', begin);
if (begin < 0 || end < 0) throw new Error('no math');
const between = tex.slice(at + anchor.length, begin);
if (between.includes('\\subsection{')) throw new Error('span');
const updated = tex.slice(0, begin) + math + tex.slice(end + '\\end{math}'.length);
fs.writeFileSync(texPath, updated);
console.log('base', proof.base.length, '->', base.length, 'then', proof.then.length, '->', then.length);
