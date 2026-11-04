import fs from 'fs';

const texPath = 'src/data/theorems/Rules_of_Number_Equal_Relationship.tex';
const emit = fs.readFileSync('engine/scripts/out/ch19-154-emit.txt', 'utf16le').replace(/^\uFEFF/, '');

function rqLines(afterHeader: string): string[] {
  const a = emit.indexOf(afterHeader);
  if (a < 0) throw new Error('no ' + afterHeader);
  const rest = emit.slice(a).split(/\r?\n/).slice(1);
  const out: string[] = [];
  for (const line of rest) {
    if (line.startsWith('=====') || line.startsWith('idx ') || line.startsWith('TO35')) break;
    if (line.startsWith('\\Rq')) out.push(line);
    else if (line.trim() === '') continue;
    else if (out.length) break;
  }
  return out;
}

const h24 = rqLines('===== H24 =====');
const h25 = rqLines('===== H25 =====');
const to30 = rqLines('===== TO30 =====');
const to35start = emit.indexOf('\\Rq,i \\Oc i_1,j \\Oc j_0,j \\Ps j_0,m \\Oc m_0,m \\Oc m_1,i_1 \\Pne j_0');
if (to35start < 0) throw new Error('no to35 body');
const to35 = emit
  .slice(to35start)
  .split(/\r?\n/)
  .filter((l) => l.startsWith('\\Rq'));
console.log('counts', h24.length, h25.length, to30.length, to35.length);

let raw = fs.readFileSync(texPath, 'utf8');
const crlf = raw.includes('\r\n');
const lines = raw.split(/\r?\n/);

function idx(pred: (l: string) => boolean, from = 0): number {
  const i = lines.findIndex((l, n) => n >= from && pred(l));
  if (i < 0) throw new Error('missing line');
  return i;
}

// Insert h24 before the direct i_1 Pne j_0 step that still has j Ps.
const j0 = idx((l) => l.includes('j \\Ps j_0, i_1 \\Pne j_0,'));
lines.splice(j0, 0, ...h24);
console.log('h24 before', j0);

// Insert h25 before the step that drops j Ps (no Ps, still j_0 Pe, i_1 Pne j_0 at the head group).
const drop = idx(
  (l) =>
    l.includes('\\Rq, i \\Oc i_1, j \\Oc j_0, m \\Oc m_0, m \\Oc m_1, i_1 \\Pne j_0,') &&
    !l.includes('\\Ps'),
  j0
);
lines.splice(drop, 0, ...h25);
console.log('h25 before', drop);

// Remove the two duplicate-witness steps (continuation repeats i_1 Pne j_0 before a second Bb).
const dupCont = lines
  .map((l, i) => (l.trimStart().startsWith('i_1 \\Pne j_0, m_0 \\Pne m_1, \\Bb{if(i_1 \\Pu)}') ? i : -1))
  .filter((i) => i >= 0);
if (dupCont.length !== 2) throw new Error('dup continuations ' + dupCont.length);
let startDel = dupCont[0]!;
while (startDel > 0 && !lines[startDel]!.includes('\\Rq')) startDel--;
const endDel = dupCont[1]!;
console.log('delete', startDel, 'through', endDel);
lines.splice(startDel, endDel - startDel + 1, ...to30);

// Replace the bad collapse step with the factor/reorder mids.
const bad = lines.findIndex((l) => l.includes('\\Rq, i \\Pne j, i \\Oc i_1, j \\Oc j_0, m \\Oc m_0, , Rc'));
if (bad < 0) throw new Error('no bad collapse');
const badEnd = lines[bad + 1]?.includes('\\Bb') ? bad + 1 : bad;
console.log('replace bad', bad, badEnd);
lines.splice(bad, badEnd - bad + 1, ...to35);

const out = lines.join(crlf ? '\r\n' : '\n');
fs.writeFileSync(texPath, out);
console.log('wrote', lines.length);
