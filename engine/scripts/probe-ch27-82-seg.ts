import { just, hypFor, fingerprint as fp, ensure } from './ch27-lab';
import fs from 'fs';

function split(expr: string): string[] {
  const s = ensure(expr);
  const items: string[] = [];
  let depth = 0,
    start = 0;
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
const kk = (x: string) => x.replace(/\s+/g, '');

const hyp = hypFor(82, 0);
const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8'));
const key = Object.keys(ind.proofs).find((k: string) => k.startsWith('Recursive_Function_Rcpo::82::'))!;
const s = ind.proofs[key][0].then.map(fp);

for (let i = 110; i < 130 && i < s.length - 1; i++) {
  const j = just(82, s[i], s[i + 1], hyp);
  const hasPu = split(s[i]).some((x) => /\\Pu/.test(x) && !/\\nPu/.test(x));
  console.log(
    `${i}->${i + 1}`,
    j ?? 'FAIL',
    hasPu ? ' [hasPu]' : '',
    'nPne=' + split(s[i]).filter((x) => /Pne/.test(x)).length
  );
  if (!j) {
    console.log('  L', split(s[i]).map(kk).join(' | '));
    console.log('  R', split(s[i + 1]).map(kk).join(' | '));
  }
}
