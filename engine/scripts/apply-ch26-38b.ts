/** Add the two verified chains (base 53, then 8) onto the current theorem 38 proof. */
import fs from 'fs';
import { ensure } from './ch26-lab';

const texPath = 'src/data/theorems/Function_Cpo.tex';
const data = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8')) as {
  proofs: Record<string, { base: string[]; then: string[]; hypothesis: { left: string; right: string }; conclusion: { left: string; right: string } }[]>;
};
const key = Object.keys(data.proofs).find((k) => k.startsWith('Function_Cpo::38::'))!;
const proof = data.proofs[key]![0]!;

function tops(e: string) {
  const items: string[] = [];
  let d = 0;
  let s = 0;
  const t = ensure(e);
  for (let i = 0; i < t.length; i++) {
    if (t[i] === '{') d++;
    else if (t[i] === '}') d--;
    else if (t[i] === ',' && d === 0) {
      const x = t.slice(s, i).trim();
      if (x) items.push(x);
      s = i + 1;
    }
  }
  const tail = t.slice(s).trim();
  if (tail) items.push(tail);
  return items;
}
const join = (xs: string[]) => ',' + xs.join(',') + ',';
const flat = (xs: string[]) => join(xs).replace(/\s+/g, '');

function base53() {
  const A = tops(proof.base[53]!);
  const step = (xs: string[], who: string, copy: string) => {
    const i = xs.findIndex((x) => x.replace(/\s+/g, '') === `${who}\\nPu`);
    const n = xs.slice();
    n.splice(i, 2, xs[i + 1]!, `${copy} \\nPu`);
    return n;
  };
  const m1 = step(A, 'r_1', 'n_1');
  const m2 = step(m1, 'r_2', 'n_2');
  if (flat(m2) !== flat(tops(proof.base[54]!))) throw new Error('base 53 path drifted');
  return [join(m1)];
}
function then8() {
  const A = tops(proof.then[8]!);
  const i = A.findIndex((x) => x.replace(/\s+/g, '') === 'r_1\\Pcr_10');
  const m1 = A.slice();
  m1[i + 1] = 'r_10 \\nPc r_2';
  const j = m1.findIndex((x) => x.replace(/\s+/g, '') === 'r_2\\Pcr_20');
  const m2 = m1.slice();
  m2[j + 1] = 'r_2 \\nPc r_1';
  const m3 = m2.slice();
  m3[j + 1] = 'r_20 \\nPc r_1';
  const end = m3.slice();
  end[j + 1] = 'r_1 \\nPc r_20';
  if (flat(end) !== flat(tops(proof.then[9]!))) throw new Error('then 8 path drifted');
  return [join(m1), join(m2), join(m3)];
}

function weave(steps: string[], at: Map<number, string[]>) {
  const out: string[] = [];
  steps.forEach((s, i) => {
    out.push(s);
    const m = at.get(i);
    if (m) out.push(...m);
  });
  return out;
}
const base = weave(proof.base, new Map([[53, base53()]]));
const then = weave(proof.then, new Map([[8, then8()]]));

function asLine(expr: string, rq: boolean) {
  let s = expr.trim();
  if (!s.startsWith(',')) s = ',' + s;
  if (!s.endsWith(',')) s = s + ',';
  return (rq ? '\\Rq' : '') + s + '\\\\';
}
const block = (steps: string[]) => steps.map((s, i) => asLine(s, i > 0)).join('\n');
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
const begin = tex.indexOf('\\begin{math}', at);
const end = tex.indexOf('\\end{math}', begin);
if (tex.slice(at + anchor.length, begin).includes('\\subsection{')) throw new Error('span');
fs.writeFileSync(texPath, tex.slice(0, begin) + math + tex.slice(end + '\\end{math}'.length));
console.log('base', proof.base.length, '->', base.length, 'then', proof.then.length, '->', then.length);
