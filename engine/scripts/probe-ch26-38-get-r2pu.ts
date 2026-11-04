import { just, ensure } from './ch26-lab';
import { theorems } from '../../src/data/theorems';

function hop(a: string, b: string) {
  return just(38, a, b, null);
}

const L =
  ',r_1 \\Pne r_2,r_1 \\Pu,r_10 \\Pu,r_1 \\Pc r_10,Cpo(r_10),r_20 \\Pu,r_2 \\Pc r_20,r_1 \\nPc r_2,Cpo(r_2),r_1 \\Pne r_2,';

// Search theorems that produce j Pu from i Pu
for (const t of theorems) {
  const l = t.leftSide, r = t.rightSide;
  if (!r.includes('\\Pu')) continue;
  const lPu = (l.match(/\\Pu/g) || []).length;
  const rPu = (r.match(/\\Pu/g) || []).length;
  if (rPu > lPu && rPu <= lPu + 1 && (l.includes('Pne') || l.includes('Pe') || l.includes('Pc') || l.includes('\\Ps'))) {
    console.log(t.id, l, '=>', r);
  }
}

console.log('\n--- trials ---');
const trials: [string, string][] = [
  ['Pne copy pu', ',r_1 \\Pne r_2,r_1 \\Pu,', ',r_1 \\Pne r_2,r_1 \\Pu,r_2 \\Pu,'],
  ['Pne pe', ',r_1 \\Pne r_2,r_1 \\Pu,', ',r_1 \\Pne r_2,r_1 \\Pu,r_1 \\Pe r_2,'],
  ['dup pe path', ',r_1 \\Pu,r_1 \\Pu,', ',r_1 \\Pu,r_1 \\Pe r_1,'],
  ['pc copy', ',r_2 \\Pc r_20,r_20 \\Pu,', ',r_2 \\Pc r_20,r_20 \\Pu,r_2 \\Pu,'],
  ['ps copy', ',r_2 \\Ps r_20,r_20 \\Pu,', ',r_2 \\Ps r_20,r_20 \\Pu,r_2 \\Pu,'],
  ['nPc copy', ',r_1 \\nPc r_2,r_1 \\Pu,', ',r_1 \\nPc r_2,r_1 \\Pu,r_2 \\Pu,'],
];
for (const [lab, a, b] of trials) console.log(lab, hop(a, b));

// Full: insert r2 Pu via Pne
{
  const mid =
    ',r_1 \\Pne r_2,r_1 \\Pu,r_2 \\Pu,r_10 \\Pu,r_1 \\Pc r_10,Cpo(r_10),r_20 \\Pu,r_2 \\Pc r_20,r_1 \\nPc r_2,Cpo(r_2),r_1 \\Pne r_2,';
  console.log('full add r2 Pu after r1 Pu', hop(L, mid));
}
{
  const mid =
    ',r_1 \\Pne r_2,r_1 \\Pu,r_10 \\Pu,r_1 \\Pc r_10,Cpo(r_10),r_2 \\Pu,r_20 \\Pu,r_2 \\Pc r_20,r_1 \\nPc r_2,Cpo(r_2),r_1 \\Pne r_2,';
  console.log('full add r2 Pu before r20', hop(L, mid));
}

// Maybe Cpo transfer doesn't need 196 - use Od?
// function-cpo-1: Cpo(r) <=> r Od m, Ins(m;r), m Os
console.log('cpo1', hop(',Cpo(r_2),', ',r_2 \\Od m,Ins(m;r_2),m \\Os,'));
