/**
 * Rebuild early mids for thm128: create-copy split, then Oc/Rc reorder path.
 * Inserts with unique book-line anchors into Rules_of_Number_Equal_Relationship.tex only.
 */
import fs from 'fs';
import { just, stepsFor, ensure, checkPath, fingerprint } from './ch19-lab';

const r = String.raw;
const TEX = 'src/data/theorems/Rules_of_Number_Equal_Relationship.tex';

function toRqBlock(expr: string): string {
  let e = ensure(expr).slice(1, -1);
  // restore if( for Bb conditions in book form
  e = e.replace(/\\Bb\{(?!if\()/g, '\\Bb{if(');
  const bb = e.indexOf('\\Bb{');
  if (bb > 0) {
    const head = e.slice(0, bb).replace(/,\s*$/, '');
    return `\\Rq, ${head}, \\\\\\\\\\\\\n${e.slice(bb)},\\\\\\\\`;
  }
  return `\\Rq, ${e},\\\\\\\\`;
}

function findProofBounds(lines: string[]): { start: number; end: number } {
  const stmt =
    ', \\Bb{if(i \\Pne j)}{,\\Tc c_1,}{,\\Tc c_2,}, \\Rq , \\Bb{if(i \\Pne j)}{,\\Bb{if(i \\Pne j)}{,\\Tc c_1,}{,\\Tc c_3,},}{,\\Tc c_2,},';
  let stmtLine = -1;
  for (let i = 0; i < lines.length; i++) {
    if (lines[i]!.includes(stmt)) {
      stmtLine = i;
      break;
    }
  }
  if (stmtLine < 0) throw new Error('thm128 statement not found');
  let start = -1;
  let end = -1;
  for (let i = stmtLine; i < lines.length; i++) {
    if (lines[i]!.includes('proof:')) start = i;
    if (start >= 0 && lines[i]!.includes('\\end{math}')) {
      end = i;
      break;
    }
  }
  if (start < 0 || end < 0) throw new Error('thm128 proof bounds not found');
  return { start, end };
}

function insertAfterExact(lines: string[], needle: string, blockLines: string[], proofStart: number, proofEnd: number) {
  let idx = -1;
  for (let i = proofStart; i <= proofEnd; i++) {
    if (lines[i]!.includes(needle)) {
      if (idx >= 0) throw new Error('ambiguous needle: ' + needle.slice(0, 80));
      idx = i;
    }
  }
  if (idx < 0) throw new Error('needle not found: ' + needle.slice(0, 80));
  // Prefer insert after a complete \\Rq,...\\\\\\\\ line; if needle is mid-wrap, insert after the wrap-ending line
  let insertAt = idx;
  while (insertAt < proofEnd && !lines[insertAt]!.endsWith('\\\\\\\\') && !lines[insertAt]!.endsWith('\\\\')) {
    insertAt++;
  }
  // book lines often end with ,\\\\\\\\
  lines.splice(insertAt + 1, 0, ...blockLines);
  console.log('inserted', blockLines.length, 'lines after', insertAt + 1, 'needle', needle.slice(0, 70));
}

// ---- path construction ----
const s = stepsFor(128, 'flat');
const L = s[1]!;
const R = s[2]!; // both create-copies in one step currently

const midCreate = ensure(
  r`,i \Oc i_0, j \Oc j_0, Rc(i_0; j_0),i \Oc i_1,i_1 \Os,\Bb{if(i_0 \Pe j_0)}{,i_0 \Os, j_0 \Os, \Tc c_1, }{,i_0 \Os, j_0 \Os, \Tc c_2, },`
);
console.log('create path', checkPath(128, [L, midCreate, R], null, true));

// After both copies present (current s[2]), reorder toward s[3]:
// s[2]: i Oc i0, j Oc j0, Rc, i Oc i1, i1 Os, j Oc j1, j1 Os, Bb
// s[3]: i Oc i0, i Oc i1, j Oc j0, j Oc j1, Rc, i1 Os, j1 Os, Bb
const S2 = s[2]!;
const S3 = s[3]!;
console.log('2→3 direct', just(128, S2, S3));

const Bb = r`\Bb{if(i_0 \Pe j_0)}{,i_0 \Os, j_0 \Os, \Tc c_1, }{,i_0 \Os, j_0 \Os, \Tc c_2, }`;
// From probe-ch19-128c / compaction: rc-16, swap-copy-copy/release
const m1 = ensure(
  r`,i \Oc i_0,j \Oc j_0,i \Oc i_1,i_1 \Os,Rc(i_0; j_0),j \Oc j_1,j_1 \Os,${Bb},`
);
const m2 = ensure(
  r`,i \Oc i_0,i \Oc i_1,i_1 \Os,j \Oc j_0,Rc(i_0; j_0),j \Oc j_1,j_1 \Os,${Bb},`
);
const m3 = ensure(
  r`,i \Oc i_0,i \Oc i_1,j \Oc j_0,j \Oc j_1,j_1 \Os,Rc(i_0; j_0),i_1 \Os,${Bb},`
);
// Try path variants
for (const path of [
  [S2, m1, m2, S3],
  [S2, m1, m2, m3, S3],
  [S2, m1, S3],
]) {
  const f = checkPath(128, path, null, false);
  console.log(
    'reorder path',
    path.length,
    f < 0 ? 'OK' : 'FAIL@' + f,
    path.map((p, i) => (i ? just(128, path[i - 1]!, p) : 'start')).join(' | ')
  );
}

// Also dump current fails with justifications attempt for 3→4 (Rc intro)
console.log('3→4', just(128, s[3]!, s[4]!));
console.log('S3', ensure(s[3]!));
console.log('S4', ensure(s[4]!));
