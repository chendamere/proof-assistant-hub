import { ensure } from './ch19-lab';
import { normalizeSpacing } from '../src/inferenceRules/utils';
import { fromOperatorFirst } from '../src/inferenceRules/operatorFirst';

function localEnsure(s: string): string {
  let t = normalizeSpacing(fromOperatorFirst(s)).replace(/R_\(/g, 'R\\_(').trim();
  if (!t.startsWith(',')) t = ',' + t;
  if (!t.endsWith(',')) t = t + ',';
  return t;
}

function topItems(e: string): string[] {
  const items: string[] = [];
  let depth = 0;
  let start = 0;
  const s = localEnsure(e);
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

function splitBb(item: string) {
  const s = item.trim();
  if (!s.startsWith('\\Bb{') && !s.startsWith('\\Blb{')) return null;
  let p = s.indexOf('{');
  const readGroup = (): string | null => {
    if (s[p] !== '{') return null;
    const start = p + 1;
    let depth = 1;
    p++;
    while (p < s.length && depth > 0) {
      if (s[p] === '{') depth++;
      else if (s[p] === '}') depth--;
      p++;
    }
    return s.slice(start, p - 1);
  };
  const cond = readGroup();
  const t = readGroup();
  const f = readGroup();
  if (cond == null || t == null || f == null) return null;
  return { cond, t, f };
}

function normItems(arm: string): string {
  return topItems(arm.startsWith(',') ? arm : ',' + arm)
    .join(',')
    .replace(/\s+/g, '');
}

const r = String.raw;
const caseBb = localEnsure(
  r`,\Bb{if(j_1 \Pu)}{, i_1 \nPu, \In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2, Rc(i_1; j_1), Rc(i_2; j_2), i_1 \Pne i_2, j_1 \Pne j_2,}{, j_1 \nPu, \In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2, i_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_2; j_2),},`
);
const fals = localEnsure(
  r`, j_1 \nPu, \In \Ps i_1, i_1 \Pne i_2, j_1 \Pne j_2, i_1 \nPu, i_1 \On, j_1 \On, Rc(i_1; j_1), Rc(i_2; j_2),`
);

const items = topItems(caseBb);
console.log('items', items.length);
const bb = splitBb(items[0]!);
console.log('cond', JSON.stringify(bb?.cond));
console.log('normF', normItems(bb!.f));
console.log('normR', normItems(fals));
console.log('equal', normItems(bb!.f) === normItems(fals));
console.log('F items', topItems(',' + bb!.f.trim().replace(/^,/, '')));
console.log('R items', topItems(fals));
