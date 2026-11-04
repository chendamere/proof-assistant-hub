import { normalizeSpacing } from '../src/inferenceRules/utils';
import { fromOperatorFirst } from '../src/inferenceRules/operatorFirst';

function ensure(s: string): string {
  let t = normalizeSpacing(fromOperatorFirst(s)).replace(/R_\(/g, 'R\\_(').trim();
  if (!t.startsWith(',')) t = ',' + t;
  if (!t.endsWith(',')) t = t + ',';
  return t;
}
function topItems(e: string): string[] {
  const items: string[] = [];
  let depth = 0;
  let start = 0;
  const s = ensure(e);
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '{') depth++;
    else if (s[i] === '}') depth--;
    else if (s[i] === ',' && depth === 0) {
      const p = s.slice(start, i).trim();
      if (p) items.push(p);
      start = i + 1;
    }
  }
  const t = s.slice(start).trim();
  if (t) items.push(t);
  return items;
}
function normItems(arm: string): string {
  return topItems(arm.startsWith(',') ? arm : ',' + arm)
    .join(',')
    .replace(/\s+/g, '');
}
function armEquals(arm: string, expr: string): boolean {
  const a = normItems(arm);
  const b = normItems(expr);
  console.log('a', a);
  console.log('b', b);
  if (a === b) return true;
  const a2 = normItems(fromOperatorFirst(ensure(expr)));
  const b2 = normItems(fromOperatorFirst(ensure(arm)));
  console.log('a2', a2);
  console.log('b2', b2);
  return a === a2 || b === b2 || a === b2 || b === a2;
}

const mid2 =
  ',\\Bb{if(j_1 \\Pu)}{, i_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \\Pne i_2, j_1 \\Pne j_2,}{, j_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),},';
const branch =
  ', j_1 \\nPu, \\In \\Ps i_1, i_1 \\Pne i_2, j_1 \\Pne j_2,i_1 \\nPu, i_1 \\On, j_1 \\On, Rc(i_1; j_1), Rc(i_2; j_2),';

const L = ensure(mid2);
const R = ensure(branch);
const bbItem = topItems(L)[0]!;
// split
let p = bbItem.indexOf('{');
const read = () => {
  const start = ++p;
  let d = 1;
  while (p < bbItem.length && d > 0) {
    if (bbItem[p] === '{') d++;
    else if (bbItem[p] === '}') d--;
    p++;
  }
  return bbItem.slice(start, p - 1);
};
read(); // cond
read(); // t
const f = read();
console.log('armEquals?', armEquals(f, R));
