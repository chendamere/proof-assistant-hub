/**
 * Write thm38 base/then induction paths from induction-display back into Function_Cpo.tex.
 */
import fs from 'fs';

const texPath = 'src/data/theorems/Function_Cpo.tex';
const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8'));
const key = Object.keys(ind.proofs).find((k: string) => k.startsWith('Function_Cpo::38::'))!;
const base: string[] = ind.proofs[key][0].base;
const thenSteps: string[] = ind.proofs[key][0].then;

function fmt(s: string): string {
  // induction-display stores fingerprint-normalized; keep as-is for TeX
  return s.replace(/^,/, '').replace(/,$/, '');
}

function block(steps: string[], firstIsPremise: boolean): string {
  const lines: string[] = [];
  for (let i = 0; i < steps.length; i++) {
    const body = fmt(steps[i]!);
    if (i === 0 && firstIsPremise) lines.push(`,${body},\\\\`);
    else lines.push(`\\Rq,${body},\\\\`);
  }
  return lines.join('\n');
}

let tex = fs.readFileSync(texPath, 'utf8');

// Replace premise 1 block (base) between "premise \; 1:" and "premise \; 2:"
const p1 = tex.indexOf('premise \\; 1:');
const p2 = tex.indexOf('premise \\; 2:');
if (p1 < 0 || p2 < 0) throw new Error('premise markers not found');
const p1BodyStart = tex.indexOf('\n', p1) + 1;
const before = tex.slice(0, p1BodyStart);
const afterP2 = tex.slice(p2);

const baseBlock = block(base, true);
const thenBlock = (() => {
  // premise 2 starts with hyp line containing \Rq ... \Ri \\ then inductive steps
  // Keep the hyp header line from TeX, replace the rest until conclusion
  const hypEnd = afterP2.indexOf('\n');
  const hypLine = afterP2.slice(0, hypEnd + 1);
  const concl = afterP2.indexOf('conclusion:');
  if (concl < 0) throw new Error('conclusion not found');
  // thenSteps[0] is often the first after hyp application — write all then steps as \Rq
  // Skip embedding hyp; TeX hyp line stays.
  const steps = thenSteps.map((s, i) => {
    const body = fmt(s);
    // First then step in display may duplicate start after Ri — still emit as Rq
    return `\\Rq,${body},\\\\`;
  });
  return hypLine + steps.join('\n') + '\n' + afterP2.slice(concl);
})();

const newTex = before + baseBlock + '\n' + thenBlock;
fs.writeFileSync(texPath, newTex);
console.log('synced base', base.length, 'then', thenSteps.length);
console.log('tex bytes', newTex.length);
