/**
 * Restore missing thm25 mids: one-arm unfold, Oc-pull path, final fold.
 */
import fs from 'fs';

const texPath = 'src/data/theorems/Rules_of_Number_Equal_Relationship.tex';
const text = fs.readFileSync(texPath, 'utf8');
const eol = text.includes('\r\n') ? '\r\n' : '\n';
const lines = text.split(/\r?\n/);

const r = String.raw;
const rq = (m: string) => `\\Rq${m}\\\\\\\\`;

// --- 1) trueOnly after outer-unfold (before both-arms unfold) ---
let bothIdx = -1;
for (let i = 0; i < lines.length; i++) {
  if (
    lines[i]!.includes('m \\Oc m_0, n \\Oc n_0, Rc(m_0;n_0), \\Bb{if(m_0 \\Pe n_0)}{,m_0 \\Os, n_0 \\Os, \\Tc c_1,}') &&
    lines[i]!.includes('Tc c_4') &&
    lines[i]!.includes('i_0 \\Os, j_0 \\Os, m \\Oc m_0')
  ) {
    // the both-arms line — insert trueOnly BEFORE the Rq that starts this expression
    // find preceding \Rq line
    for (let j = i; j >= Math.max(0, i - 3); j--) {
      if (lines[j]!.startsWith('\\Rq, i \\Oc i_0, j \\Oc j_0, Rc(i_0; j_0),') && lines[j + 1] === lines[i]) {
        bothIdx = j;
        break;
      }
    }
    if (bothIdx < 0 && lines[i]!.startsWith('\\Bb{if(i_0')) {
      // Rq on previous line
      bothIdx = i - 1;
    }
    break;
  }
}
if (bothIdx < 0) {
  // fallback: find the both-arms Rq by unique content
  for (let i = 0; i < lines.length - 1; i++) {
    if (
      lines[i]!.startsWith('\\Rq, i \\Oc i_0, j \\Oc j_0, Rc(i_0; j_0),') &&
      lines[i + 1]!.includes('m \\Oc m_0, n \\Oc n_0, Rc(m_0;n_0)') &&
      lines[i + 1]!.includes('Tc c_4') &&
      lines[i + 1]!.includes('i_0 \\Os, j_0 \\Os, m \\Oc m_0')
    ) {
      bothIdx = i;
      break;
    }
  }
}
if (bothIdx < 0) {
  console.error('both-arms unfold anchor not found');
  process.exit(1);
}
console.log('both-arms at line', bothIdx + 1);

const trueOnly = rq(
  r`, i \Oc i_0, j \Oc j_0, Rc(i_0; j_0),\\\\\\` +
    eol +
    r`\Bb{if(i_0 \Pe j_0)}{,i_0 \Os, j_0 \Os, m \Oc m_0, n \Oc n_0, Rc(m_0;n_0), \Bb{if(m_0 \Pe n_0)}{,m_0 \Os, n_0 \Os, \Tc c_1,}{,m_0 \Os, n_0 \Os, \Tc c_2,}, }{,i_0 \Os, j_0 \Os, \Bb{if(m \Pne n)}{,\Tc c_3,}{,\Tc c_4,},},`
);

// Insert as two physical lines matching file style — actually trueOnly is one Rq spanning 2 lines
// Simpler: insert single-line Rq forms for all mids

const trueOnlyMid = rq(
  r`,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,i_0 \Os,j_0 \Os,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,\Bb{if(m \Pne n)}{,\Tc c_3,}{,\Tc c_4,},},`
);

// --- 2) Oc-pull mids after both-arms, before Oc-outside form ---
let ocOutIdx = -1;
for (let i = bothIdx + 1; i < lines.length - 1; i++) {
  if (
    lines[i]!.startsWith('\\Rq, m \\Oc m_0, n \\Oc n_0, i \\Oc i_0, j \\Oc j_0, Rc(i_0; j_0),') &&
    lines[i + 1]!.includes('Rc(m_0;n_0), \\Bb{if(m_0 \\Pe n_0)}{,m_0 \\Os, n_0 \\Os,i_0 \\Os')
  ) {
    ocOutIdx = i;
    break;
  }
}
if (ocOutIdx < 0) {
  console.error('Oc-outside anchor not found');
  process.exit(1);
}
console.log('Oc-outside at line', ocOutIdx + 1);

const ocPullMids = [
  r`,\Bb{if(i \Pne j)}{,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`,
  r`,m \Oc m_0,n \Oc n_0,\Bb{if(i \Pne j)}{,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`,
  r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,i_0 \Os,j_0 \Os,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`,
  r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,i_0 \Os,Rc(m_0;n_0),j_0 \Os,\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`,
  r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,Rc(m_0;n_0),i_0 \Os,j_0 \Os,\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`,
  r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,Rc(m_0;n_0),j_0 \Os,i_0 \Os,\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`,
  r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,Rc(m_0;n_0),j_0 \Os,\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,i_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`,
  r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`,
  r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,},}{,i_0 \Os,Rc(m_0;n_0),j_0 \Os,\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`,
  r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,},}{,Rc(m_0;n_0),i_0 \Os,j_0 \Os,\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`,
  r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,},}{,Rc(m_0;n_0),j_0 \Os,i_0 \Os,\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,\Tc c_4,},},`,
  r`,m \Oc m_0,n \Oc n_0,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,i_0 \Os,j_0 \Os,\Tc c_2,},}{,Rc(m_0;n_0),j_0 \Os,\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,i_0 \Os,\Tc c_3,}{,m_0 \Os,n_0 \Os,i_0 \Os,\Tc c_4,},},`,
].map(rq);

// --- 3) final fold mids before last Rq ---
let finalIdx = -1;
for (let i = 0; i < lines.length; i++) {
  if (lines[i]!.startsWith('\\Rq, \\Bb{if(m \\Pne n)}{,\\Bb{if(i \\Pne j)}{,\\Tc c_1,}')) {
    finalIdx = i;
    break;
  }
}
if (finalIdx < 0) {
  console.error('final fold anchor not found');
  process.exit(1);
}
console.log('final at line', finalIdx + 1);

const foldMids = [
  r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Bb{if(i \Pne j)}{,\Tc c_1,}{,\Tc c_3,},}{,m_0 \Os,n_0 \Os,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{if(i_0 \Pe j_0)}{,i_0 \Os,j_0 \Os,\Tc c_2,}{,i_0 \Os,j_0 \Os,\Tc c_4,},},`,
  r`,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),\Bb{if(m_0 \Pe n_0)}{,m_0 \Os,n_0 \Os,\Bb{if(i \Pne j)}{,\Tc c_1,}{,\Tc c_3,},}{,m_0 \Os,n_0 \Os,\Bb{if(i \Pne j)}{,\Tc c_2,}{,\Tc c_4,},},`,
].map(rq);

// Apply inserts from bottom to top so indices stay valid
lines.splice(finalIdx, 0, ...foldMids);
lines.splice(ocOutIdx, 0, ...ocPullMids);
lines.splice(bothIdx, 0, trueOnlyMid);

fs.writeFileSync(texPath, lines.join(eol));
console.log('inserted trueOnly=1 ocPull=' + ocPullMids.length + ' fold=' + foldMids.length);
void trueOnly;
