/**
 * Sync current induction-display (and flat backup) into TeX for thms 81–84.
 */
import fs from 'fs';
import { fingerprint as fp } from './ch27-lab';

const TEX_PATH = 'src/data/theorems/Recursive_Function_Rcpo.tex';

function fmtBody(s: string) {
  return fp(s).replace(/^,/, '').replace(/,$/, '');
}

function syncInductionToTex(
  thm: number,
  proofIdx: number,
  part: 'base' | 'then',
  steps: string[]
) {
  const snips: Record<string, RegExp> = {
    '81:0': /\\\[, IsCpo\(r_1;r\), r_1 \\Pc r_\{10\},[\s\S]*?induction\s*\\;\s*proof:/,
    '81:1': /Rcpo\(i;r\), Rcpo\(r_1;r\), r_1 \\Os, &Tm\(r_\{10\}\), \\Rq[\s\S]*?induction\s*\\;\s*proof:/,
    '82:0': /i_1 \\Pne i_2, r_1 \\Pne r_2, Rcpo\(i_1;r_\{10\}\),[\s\S]*?induction\s*\\;\s*proof:/,
    '84:0':
      /Rcpo\(k_1;r_\{10\}\),Rcpo\(i;r_\{10\}\), Rcpo\(k_2;r_\{20\}\),Rcpo\(j;r_\{20\}\),[\s\S]*?induction\s*\\;\s*proof:/,
  };
  const key = `${thm}:${proofIdx}`;
  const re = snips[key]!;
  let tex = fs.readFileSync(TEX_PATH, 'utf8');
  const m = tex.match(re);
  if (!m || m.index == null) throw new Error('anchor miss ' + key);
  const indStart = m.index + m[0].length;
  const mathBegin = tex.indexOf('\\begin{math}', indStart);
  const mathEnd = tex.indexOf('\\end{math}', mathBegin);
  let body = tex.slice(mathBegin + '\\begin{math}'.length, mathEnd);
  const p1 = body.search(/premise\s*(?:\\;)?\s*1\s*:/);
  const p2 = body.search(/premise\s*(?:\\;)?\s*2\s*:/);
  const concl = body.search(/conclusion\s*:/);
  const rqLines = (arr: string[], firstBare: boolean) =>
    arr
      .map((s, i) => {
        const b = fmtBody(s);
        if (i === 0 && firstBare) return `,${b},\\\\`;
        return `\\Rq,${b},\\\\`;
      })
      .join('\n');
  if (part === 'base') {
    const afterP1 = body.indexOf('\n', p1) + 1;
    body = body.slice(0, afterP1) + rqLines(steps, true) + '\n' + body.slice(p2);
  } else {
    const afterP2 = body.indexOf('\n', p2) + 1;
    const hypRegion = body.slice(afterP2, concl);
    const ri = hypRegion.search(/\\Ri\b/);
    const riLineEnd = hypRegion.indexOf('\n', ri);
    const hypHeader = hypRegion.slice(0, riLineEnd >= 0 ? riLineEnd + 1 : ri + 3);
    body = body.slice(0, afterP2) + hypHeader + '\n' + rqLines(steps, false) + '\n' + body.slice(concl);
  }
  tex = tex.slice(0, mathBegin + '\\begin{math}'.length) + body + tex.slice(mathEnd);
  fs.writeFileSync(TEX_PATH, tex);
  console.log('synced', key, part, steps.length);
}

function syncFlat83(steps: string[]) {
  let tex = fs.readFileSync(TEX_PATH, 'utf8');
  const re =
    /\\\[Rcpo\(i_1;r_\{10\}\),Rcpo\(j_1;r_\{10\}\), Rcpo\(i_2;r_\{20\}\),Rcpo\(j_2;r_\{20\}\), \\Rq \\sim, r_1 \\Pne r_2, \\\]/;
  const m = tex.match(re);
  if (!m || m.index == null) {
    console.log('flat83 statement miss');
    return;
  }
  const proofStart = tex.indexOf('proof:', m.index);
  const mathBegin = tex.indexOf('\\begin{math}', proofStart);
  const mathEnd = tex.indexOf('\\end{math}', mathBegin);
  if (mathBegin < 0 || mathEnd < 0) {
    console.log('flat83 math miss');
    return;
  }
  const lines = steps.map((s, i) => {
    const b = fmtBody(s);
    if (i === 0) return `,${b},\\\\`;
    return `\\Rq,${b},\\\\`;
  });
  tex =
    tex.slice(0, mathBegin + '\\begin{math}'.length) +
    '\n' +
    lines.join('\n') +
    '\n' +
    tex.slice(mathEnd);
  fs.writeFileSync(TEX_PATH, tex);
  console.log('synced flat83', steps.length);
}

const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8'));
const bak = JSON.parse(fs.readFileSync('engine/scripts/ch27-80-83-backup.json', 'utf8'));

for (const [thm, pidx] of [
  [81, 0],
  [81, 1],
  [82, 0],
  [84, 0],
] as const) {
  const key = Object.keys(ind.proofs).find((k: string) =>
    k.startsWith(`Recursive_Function_Rcpo::${thm}::`)
  )!;
  const proof = ind.proofs[key][pidx];
  syncInductionToTex(thm, pidx, 'base', proof.base);
  syncInductionToTex(thm, pidx, 'then', proof.then);
}

const flat = bak['83:flat:0'] || JSON.parse(fs.readFileSync('proof-steps-table.json', 'utf8'))[
  Object.keys(JSON.parse(fs.readFileSync('proof-steps-table.json', 'utf8'))).find((k: string) =>
    k.startsWith('Recursive_Function_Rcpo::83::')
  )!
];
syncFlat83(flat);

// refresh backup from current
const table = JSON.parse(fs.readFileSync('proof-steps-table.json', 'utf8'));
const tk = Object.keys(table).find((k) => k.startsWith('Recursive_Function_Rcpo::83::'))!;
table[tk] = flat.map(fp);
fs.writeFileSync('proof-steps-table.json', JSON.stringify(table, null, 2));
bak['83:flat:0'] = flat;
fs.writeFileSync('engine/scripts/ch27-80-83-backup.json', JSON.stringify(bak, null, 2));
console.log('done');
