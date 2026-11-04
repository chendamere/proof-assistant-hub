/**
 * Replace thm128 proof block with the validated full mid-path.
 * Anchors on the unique thm128 statement; does not touch thm140.
 */
import fs from 'fs';
import { ensure } from './ch19-lab';

const TEX = 'src/data/theorems/Rules_of_Number_Equal_Relationship.tex';
const path: string[] = JSON.parse(fs.readFileSync('engine/scripts/out/ch19-128-path-full.json', 'utf8'));

function toBookExpr(expr: string): string {
  let e = ensure(expr).slice(1, -1); // drop wrapping commas
  // restore if(...) on Bb/Blb conditions for book form:
  // \Bb{i_0 \Pe j_0}{...} → \Bb{if(i_0 \Pe j_0)}{...}
  e = e.replace(/\\Bb\{(?!if\()([^{}]+)\}/g, '\\Bb{if($1)}');
  e = e.replace(/\\Blb\{(?!if\()([^{}]+)\}/g, '\\Blb{if($1)}');
  return e;
}

function toRqLines(expr: string, isFirst: boolean): string[] {
  const e = toBookExpr(expr);
  if (isFirst) {
    // opening line of proof
    const bb = e.indexOf('\\Bb{');
    if (bb === 0 || e.trimStart().startsWith('\\Bb{')) {
      return [`, ${e},\\\\\\\\`];
    }
    return [`, ${e},\\\\\\\\`];
  }
  const bb = e.indexOf('\\Bb{');
  if (bb > 0) {
    const head = e.slice(0, bb).replace(/,\s*$/, '');
    const tail = e.slice(bb);
    return [`\\Rq, ${head}, \\\\\\\\\\\\`, `${tail},\\\\\\\\`];
  }
  return [`\\Rq, ${e},\\\\\\\\`];
}

const stmt =
  ', \\Bb{if(i \\Pne j)}{,\\Tc c_1,}{,\\Tc c_2,}, \\Rq , \\Bb{if(i \\Pne j)}{,\\Bb{if(i \\Pne j)}{,\\Tc c_1,}{,\\Tc c_3,},}{,\\Tc c_2,},';

const tex = fs.readFileSync(TEX, 'utf8');
const lines = tex.split(/\r?\n/);

let stmtLine = -1;
for (let i = 0; i < lines.length; i++) {
  if (lines[i]!.includes(stmt)) {
    if (stmtLine >= 0) throw new Error('ambiguous thm128 statement');
    stmtLine = i;
  }
}
if (stmtLine < 0) throw new Error('thm128 statement not found');

let proofStart = -1;
let proofEnd = -1;
for (let i = stmtLine; i < lines.length; i++) {
  if (lines[i]!.includes('proof:')) proofStart = i;
  if (proofStart >= 0 && lines[i]!.includes('\\begin{math}')) {
    // body starts after begin{math}
  }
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

// Preserve thm140 sanity: count a unique 140 marker before/after
const marker140 = 'i_1 \\Pne i_2, j_1 \\Pne j_2';
const before140 = tex.split(marker140).length - 1;

const body: string[] = [];
for (let i = 0; i < path.length; i++) {
  body.push(...toRqLines(path[i]!, i === 0));
}

const newLines = [
  ...lines.slice(0, beginMath + 1),
  ...body,
  ...lines.slice(proofEnd),
];

const out = newLines.join('\n');
const after140 = out.split(marker140).length - 1;
if (before140 !== after140) {
  throw new Error(`thm140 marker count changed ${before140} -> ${after140}`);
}

fs.writeFileSync(TEX, out);
console.log('replaced thm128 proof: steps', path.length, 'stmtLine', stmtLine + 1);
console.log('beginMath', beginMath + 1, 'old end', proofEnd + 1);
console.log('thm140 markers', after140);
