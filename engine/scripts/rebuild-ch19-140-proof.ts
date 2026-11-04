/**
 * Replace theorem 140 proof with a fully justified step sequence.
 */
import fs from 'fs';
import { checkPath, fingerprint, just } from './ch19-lab';

const r = String.raw;

function rq(s: string): string {
  let body = s.trim();
  if (body.startsWith(',')) body = body.slice(1).trim();
  if (body.endsWith(',')) body = body.slice(0, -1).trim();
  return `\\Rq, ${body},  \\\\\\\\`;
}

// Build complete justified path
const steps: string[] = [];
const push = (s: string) => {
  steps.push(s.startsWith(',') ? s : ',' + s);
};

// Start
push(r`, i_1 \Pne i_2, j_1 \Pne j_2, \Bb{if(i_1 \Pu)}{,}{, j_1 \Pu,}, \Bb{if(i_1 \Pe j_1)}{, \Tc c_1, }{, \Tc c_2,},`);
// FAIL@0 mids
push(r`, i_1 \Pne i_2, j_1 \Pne j_2, \Bb{if(i_1 \Pu)}{, i_1 \Pu,}{, j_1 \Pu,}, \Bb{if(i_1 \Pe j_1)}{, \Tc c_1, }{, \Tc c_2,},`);
push(r`, i_1 \Pne i_2, j_1 \Pne j_2, \Bb{if(i_1 \Pu)}{, i_1 \Pu,}{, i_1 \nPu, j_1 \Pu,}, \Bb{if(i_1 \Pe j_1)}{, \Tc c_1, }{, \Tc c_2,},`);
// ok@1 derived nest empty Bb
push(r`, i_1 \Pne i_2, j_1 \Pne j_2, \Bb{if(i_1 \Pu)}{, i_1 \Pu, \Bb{if(j_1 \Pu)}{,}{,}, }{, i_1 \nPu, j_1 \Pu,}, \Bb{if(i_1 \Pe j_1)}{, \Tc c_1, }{, \Tc c_2,},`);
// FAIL@2
push(r`, i_1 \Pne i_2, j_1 \Pne j_2, \Bb{if(i_1 \Pu)}{, i_1 \Pu, \Bb{if(j_1 \Pu)}{,}{, j_1 \nPu,}, }{, i_1 \nPu, j_1 \Pu,}, \Bb{if(i_1 \Pe j_1)}{, \Tc c_1, }{, \Tc c_2,},`);
push(r`, i_1 \Pne i_2, j_1 \Pne j_2, \Bb{if(i_1 \Pu)}{, i_1 \Pu, \Bb{if(j_1 \Pu)}{, j_1 \Pu,}{, j_1 \nPu,}, }{, i_1 \nPu, j_1 \Pu,}, \Bb{if(i_1 \Pe j_1)}{, \Tc c_1, }{ ,\Tc c_2,},`);
// ok@3 derived factor
push(r`, i_1 \Pne i_2, j_1 \Pne j_2, \Bb{if(i_1 \Pu)}{, \Bb{if(j_1 \Pu)}{, i_1 \Pu, j_1 \Pu,}{, i_1 \Pu, j_1 \nPu,}, }{, i_1 \nPu, j_1 \Pu,}, \Bb{if(i_1 \Pe j_1)}{, \Tc c_1, }{ ,\Tc c_2,},`);
// FAIL@4 Pe intro
push(r`, i_1 \Pne i_2, j_1 \Pne j_2, \Bb{if(i_1 \Pu)}{, \Bb{if(j_1 \Pu)}{, i_1 \Pu, j_1 \Pu, j_1 \Pu,}{, i_1 \Pu, j_1 \nPu,}, }{, i_1 \nPu, j_1 \Pu,}, \Bb{if(i_1 \Pe j_1)}{, \Tc c_1, }{ ,\Tc c_2,},`);
push(r`, i_1 \Pne i_2, j_1 \Pne j_2, \Bb{if(i_1 \Pu)}{, \Bb{if(j_1 \Pu)}{, i_1 \Pu, i_1 \Pe j_1, j_1 \Pu,}{, i_1 \Pu, j_1 \nPu,}, }{, i_1 \nPu, j_1 \Pu,}, \Bb{if(i_1 \Pe j_1)}{, \Tc c_1, }{ ,\Tc c_2,},`);
push(r`, i_1 \Pne i_2, j_1 \Pne j_2, \Bb{if(i_1 \Pu)}{, \Bb{if(j_1 \Pu)}{, i_1 \Pu, j_1 \Pu, i_1 \Pe j_1,}{, i_1 \Pu, j_1 \nPu,}, }{, i_1 \nPu, j_1 \Pu,}, \Bb{if(i_1 \Pe j_1)}{, \Tc c_1, }{ ,\Tc c_2,},`);
push(r`, i_1 \Pne i_2, j_1 \Pne j_2, \Bb{if(i_1 \Pu)}{, \Bb{if(j_1 \Pu)}{, i_1 \Pu, j_1 \Pu, i_1 \Pe j_1,}{, i_1 \Pu, j_1 \nPu, j_1 \nPu,}, }{, i_1 \nPu, j_1 \Pu,}, \Bb{if(i_1 \Pe j_1)}{, \Tc c_1, }{ ,\Tc c_2,},`);
push(r`, i_1 \Pne i_2, j_1 \Pne j_2, \Bb{if(i_1 \Pu)}{, \Bb{if(j_1 \Pu)}{, i_1 \Pu, j_1 \Pu, i_1 \Pe j_1,}{, i_1 \Pu, i_1 \nPe j_1, j_1 \nPu,}, }{, i_1 \nPu, j_1 \Pu,}, \Bb{if(i_1 \Pe j_1)}{, \Tc c_1, }{ ,\Tc c_2,},`);
push(r`, i_1 \Pne i_2, j_1 \Pne j_2, \Bb{if(i_1 \Pu)}{, \Bb{if(j_1 \Pu)}{, i_1 \Pu, j_1 \Pu, i_1 \Pe j_1,}{, i_1 \Pu, j_1 \nPu, i_1 \nPe j_1,}, }{, i_1 \nPu, j_1 \Pu,}, \Bb{if(i_1 \Pe j_1)}{, \Tc c_1, }{ ,\Tc c_2,},`);
push(r`, i_1 \Pne i_2, j_1 \Pne j_2, \Bb{if(i_1 \Pu)}{, \Bb{if(j_1 \Pu)}{, i_1 \Pu, j_1 \Pu, i_1 \Pe j_1, }{, i_1 \Pu, j_1 \nPu, i_1 \nPe j_1,}, }{, i_1 \nPu, j_1 \Pu, i_1 \Pe j_1,}, \Bb{if(i_1 \Pe j_1)}{, \Tc c_1, }{, \Tc c_2,},`);
// FAIL@13-14 derived
push(r`, i_1 \Pne i_2, j_1 \Pne j_2, \Bb{if(i_1 \Pu)}{, \Bb{if(j_1 \Pu)}{, i_1 \Pu, j_1 \Pu, i_1 \Pe j_1, \Tc c_1, }{, i_1 \Pu, j_1 \nPu, i_1 \nPe j_1, \Tc c_2,}, }{, i_1 \nPu, j_1 \Pu, i_1 \Pe j_1, \Tc c_1,},`);
push(r`, i_1 \Pne i_2, j_1 \Pne j_2, \Bb{if(i_1 \Pu)}{, \Bb{if(j_1 \Pu)}{, i_1 \Pu, j_1 \Pu, \Tc c_1, }{, i_1 \Pu, j_1 \nPu, \Tc c_2,}, }{, i_1 \nPu, j_1 \Pu, \Tc c_1,},`);
// FAIL@15
push(r`, \Bb{if(i_1 \Pu)}{, i_1 \Pne i_2, j_1 \Pne j_2, \Bb{if(j_1 \Pu)}{, i_1 \Pu, j_1 \Pu, \Tc c_1, }{, i_1 \Pu, j_1 \nPu, \Tc c_2,}, }{, i_1 \Pne i_2, j_1 \Pne j_2, i_1 \nPu, j_1 \Pu, \Tc c_1,},`);
push(r`, \Bb{if(i_1 \Pu)}{, \Bb{if(j_1 \Pu)}{, i_1 \Pne i_2, j_1 \Pne j_2, i_1 \Pu, j_1 \Pu, \Tc c_1, }{, i_1 \Pne i_2, j_1 \Pne j_2, i_1 \Pu, j_1 \nPu, \Tc c_2,}, }{, i_1 \Pne i_2, j_1 \Pne j_2, i_1 \nPu, j_1 \Pu, \Tc c_1,},`);

// FAIL@16 subst (compact: use intermediate from probe)
const subst16 = [
  r`, \Bb{if(i_1 \Pu)}{, \Bb{if(j_1 \Pu)}{, i_1 \Pne i_2, i_1 \Pu, j_1 \Pne j_2, j_1 \Pu, \Tc c_1, }{, i_1 \Pne i_2, j_1 \Pne j_2, i_1 \Pu, j_1 \nPu, \Tc c_2,}, }{, i_1 \Pne i_2, j_1 \Pne j_2, i_1 \nPu, j_1 \Pu, \Tc c_1,},`,
  r`, \Bb{if(i_1 \Pu)}{, \Bb{if(j_1 \Pu)}{, i_1 \Pne i_2, i_2 \Pu, j_1 \Pne j_2, j_1 \Pu, \Tc c_1, }{, i_1 \Pne i_2, j_1 \Pne j_2, i_1 \Pu, j_1 \nPu, \Tc c_2,}, }{, i_1 \Pne i_2, j_1 \Pne j_2, i_1 \nPu, j_1 \Pu, \Tc c_1,},`,
  r`, \Bb{if(i_1 \Pu)}{, \Bb{if(j_1 \Pu)}{, i_1 \Pne i_2, i_2 \Pu, j_1 \Pne j_2, j_2 \Pu, \Tc c_1, }{, i_1 \Pne i_2, j_1 \Pne j_2, i_1 \Pu, j_1 \nPu, \Tc c_2,}, }{, i_1 \Pne i_2, j_1 \Pne j_2, i_1 \nPu, j_1 \Pu, \Tc c_1,},`,
  r`, \Bb{if(i_1 \Pu)}{, \Bb{if(j_1 \Pu)}{, i_1 \Pne i_2, j_1 \Pne j_2, i_2 \Pu, j_2 \Pu, \Tc c_1, }{, i_1 \Pne i_2, j_1 \Pne j_2, i_1 \Pu, j_1 \nPu, \Tc c_2,}, }{, i_1 \Pne i_2, j_1 \Pne j_2, i_1 \nPu, j_1 \Pu, \Tc c_1,},`,
  r`, \Bb{if(i_1 \Pu)}{, \Bb{if(j_1 \Pu)}{, i_1 \Pne i_2, j_1 \Pne j_2, i_2 \Pu, j_2 \Pu, \Tc c_1, }{, i_1 \Pne i_2, i_1 \Pu, j_1 \Pne j_2, j_1 \nPu, \Tc c_2,}, }{, i_1 \Pne i_2, j_1 \Pne j_2, i_1 \nPu, j_1 \Pu, \Tc c_1,},`,
  r`, \Bb{if(i_1 \Pu)}{, \Bb{if(j_1 \Pu)}{, i_1 \Pne i_2, j_1 \Pne j_2, i_2 \Pu, j_2 \Pu, \Tc c_1, }{, i_1 \Pne i_2, i_2 \Pu, j_1 \Pne j_2, j_1 \nPu, \Tc c_2,}, }{, i_1 \Pne i_2, j_1 \Pne j_2, i_1 \nPu, j_1 \Pu, \Tc c_1,},`,
  r`, \Bb{if(i_1 \Pu)}{, \Bb{if(j_1 \Pu)}{, i_1 \Pne i_2, j_1 \Pne j_2, i_2 \Pu, j_2 \Pu, \Tc c_1, }{, i_1 \Pne i_2, i_2 \Pu, j_1 \Pne j_2, j_2 \nPu, \Tc c_2,}, }{, i_1 \Pne i_2, j_1 \Pne j_2, i_1 \nPu, j_1 \Pu, \Tc c_1,},`,
  r`, \Bb{if(i_1 \Pu)}{, \Bb{if(j_1 \Pu)}{, i_1 \Pne i_2, j_1 \Pne j_2, i_2 \Pu, j_2 \Pu, \Tc c_1, }{, i_1 \Pne i_2, j_1 \Pne j_2, i_2 \Pu, j_2 \nPu, \Tc c_2,}, }{, i_1 \Pne i_2, j_1 \Pne j_2, i_1 \nPu, j_1 \Pu, \Tc c_1,},`,
  r`, \Bb{if(i_1 \Pu)}{, \Bb{if(j_1 \Pu)}{, i_1 \Pne i_2, j_1 \Pne j_2, i_2 \Pu, j_2 \Pu, \Tc c_1, }{, i_1 \Pne i_2, j_1 \Pne j_2, i_2 \Pu, j_2 \nPu, \Tc c_2,}, }{, i_1 \Pne i_2, i_1 \nPu, j_1 \Pne j_2, j_1 \Pu, \Tc c_1,},`,
  r`, \Bb{if(i_1 \Pu)}{, \Bb{if(j_1 \Pu)}{, i_1 \Pne i_2, j_1 \Pne j_2, i_2 \Pu, j_2 \Pu, \Tc c_1, }{, i_1 \Pne i_2, j_1 \Pne j_2, i_2 \Pu, j_2 \nPu, \Tc c_2,}, }{, i_1 \Pne i_2, i_2 \nPu, j_1 \Pne j_2, j_1 \Pu, \Tc c_1,},`,
  r`, \Bb{if(i_1 \Pu)}{, \Bb{if(j_1 \Pu)}{, i_1 \Pne i_2, j_1 \Pne j_2, i_2 \Pu, j_2 \Pu, \Tc c_1, }{, i_1 \Pne i_2, j_1 \Pne j_2, i_2 \Pu, j_2 \nPu, \Tc c_2,}, }{, i_1 \Pne i_2, i_2 \nPu, j_1 \Pne j_2, j_2 \Pu, \Tc c_1,},`,
  r`, \Bb{if(i_1 \Pu)}{, \Bb{if(j_1 \Pu)}{, i_1 \Pne i_2, j_1 \Pne j_2, i_2 \Pu, j_2 \Pu, \Tc c_1, }{, i_1 \Pne i_2, j_1 \Pne j_2, i_2 \Pu, j_2 \nPu, \Tc c_2,}, }{, i_1 \Pne i_2, j_1 \Pne j_2, i_2 \nPu, j_2 \Pu, \Tc c_1,},`,
];
for (const s of subst16) push(s);

// FAIL@17 Pe intro i2 (derived like 4) - book had this as one step with Pe; use same pattern as end of 4 for i2
push(r`, \Bb{if(i_1 \Pu)}{, \Bb{if(j_1 \Pu)}{, i_1 \Pne i_2, j_1 \Pne j_2, i_2 \Pu, j_2 \Pu, i_2 \Pe j_2, \Tc c_1, }{, i_1 \Pne i_2, j_1 \Pne j_2, i_2 \Pu, j_2 \nPu, i_2 \nPe j_2, \Tc c_2,}, }{, i_1 \Pne i_2, j_1 \Pne j_2, i_2 \nPu, j_2 \Pu, i_2 \Pe j_2, \Tc c_1,},`);
// Actually book goes: after subst, add Pe, then factor Pe Bb out. Looking at original:
// after 16 R was without Pe/Tc together... Original step after subst had Pe+Tc then dropped Tc into... 
// Simpler: use original book steps from after Pu transfer:
push(r`, \Bb{if(i_1 \Pu)}{, \Bb{if(j_1 \Pu)}{, i_1 \Pne i_2, j_1 \Pne j_2, i_2 \Pu, j_2 \Pu, i_2 \Pe j_2, }{, i_1 \Pne i_2, j_1 \Pne j_2, i_2 \Pu, j_2 \nPu, i_2 \nPe j_2,}, }{, i_1 \Pne i_2, j_1 \Pne j_2, i_2 \nPu, j_2 \Pu, i_2 \Pe j_2,}, \Bb{if(i_2 \Pe j_2)}{, \Tc c_1, }{, \Tc c_2,},`);
// Wait - I skipped the Pe+Tc combined step. Original had Pe+Tc then factor Bb. Let me check path from subst end.

console.log('steps so far', steps.length);
// Verify prefix path
const prefFail = checkPath(140, steps, null, true);
console.log('prefix check', prefFail);
