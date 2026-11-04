/**
 * Replace thm141 proof body with validated full mid-path.
 * Anchors on unique thm141 statement; does not touch protected theorems.
 */
import fs from 'fs';
import { ensure } from './ch19-lab';

const TEX = 'src/data/theorems/Rules_of_Number_Equal_Relationship.tex';
const path: string[] = JSON.parse(fs.readFileSync('engine/scripts/out/ch19-141-path-full.json', 'utf8'));

function toBookExpr(expr: string): string {
  let e = ensure(expr).slice(1, -1);
  e = e.replace(/\\Bb\{(?!if\()([^{}]+)\}/g, '\\Bb{if($1)}');
  e = e.replace(/\\Blb\{(?!if\()([^{}]+)\}/g, '\\Blb{if($1)}');
  return e;
}

function toRqLines(expr: string, isFirst: boolean): string[] {
  const e = toBookExpr(expr);
  if (isFirst) return [`, ${e},\\\\`];
  const bb = e.indexOf('\\Bb{');
  if (bb > 0) {
    const head = e.slice(0, bb).replace(/,\s*$/, '');
    return [`\\Rq, ${head}, \\\\\\\\\\\\`, `${e.slice(bb)},\\\\\\\\`];
  }
  return [`\\Rq, ${e},\\\\\\\\`];
}

// Unique thm141 statement (with j \nPu on RHS) — thm142 drops j \nPu
const stmt = ', i \\nPu, j \\nPu, i \\On, j \\On, i \\Pne j, \\Rq , i \\Pne j, i \\nPu, j \\nPu, i \\On, j \\On,';

const tex = fs.readFileSync(TEX, 'utf8');
const lines = tex.split(/\r?\n/);

let stmtLine = -1;
for (let i = 0; i < lines.length; i++) {
  if (lines[i]!.includes(stmt)) {
    if (stmtLine >= 0) throw new Error('ambiguous thm141 statement');
    stmtLine = i;
  }
}
if (stmtLine < 0) throw new Error('thm141 statement not found');

let proofStart = -1;
let proofEnd = -1;
for (let i = stmtLine; i < lines.length; i++) {
  if (lines[i]!.includes('proof:')) proofStart = i;
  if (proofStart >= 0 && lines[i]!.includes('\\end{math}')) {
    proofEnd = i;
    break;
  }
}
if (proofStart < 0 || proofEnd < 0) throw new Error('proof bounds missing');

let beginMath = -1;
for (let i = proofStart; i <= proofEnd; i++) {
  if (lines[i]!.includes('\\begin{math}')) {
    beginMath = i;
    break;
  }
}
if (beginMath < 0) throw new Error('begin{math} missing');

// Sanity: protected markers must not change count
const markers: Record<string, string> = {
  thm128: ', \\Bb{if(i \\Pne j)}{,\\Tc c_1,}{,\\Tc c_2,}, \\Rq , \\Bb{if(i \\Pne j)}{,\\Bb{if(i \\Pne j)}{,\\Tc c_1,}{,\\Tc c_3,},}{,\\Tc c_2,},',
  thm140: 'i_1 \\Pne i_2, j_1 \\Pne j_2',
  thm139: 'i \\nPu, j \\nPu, i \\Pne j, \\Rq , i \\Pne j, i \\nPu, j \\nPu,',
  thm5: 'i_0 \\Pe j_0, i_0 \\Os, j_0 \\Os,\\\\\\',
};
const before: Record<string, number> = {};
for (const [k, m] of Object.entries(markers)) before[k] = tex.split(m).length - 1;

const body: string[] = [];
for (let i = 0; i < path.length; i++) body.push(...toRqLines(path[i]!, i === 0));

const newLines = [...lines.slice(0, beginMath + 1), ...body, ...lines.slice(proofEnd)];
const out = newLines.join('\n');

for (const [k, m] of Object.entries(markers)) {
  const after = out.split(m).length - 1;
  if (after !== before[k]) throw new Error(`marker ${k} changed ${before[k]} -> ${after}`);
}

// Ensure we only rewrote one proof: thm141 stmt still present once
if ((out.split(stmt).length - 1) !== 1) throw new Error('thm141 stmt count changed');

fs.writeFileSync(TEX, out);
console.log('replaced thm141 proof: steps', path.length, 'stmtLine', stmtLine + 1);
console.log('beginMath', beginMath + 1, 'old end', proofEnd + 1, 'new body lines', body.length);
console.log('markers ok', before);
