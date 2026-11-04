import fs from 'fs';
const data = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8'));
const key = Object.keys(data.proofs).find((k: string) => k.startsWith('Function_Cpo::38::'))!;
const p = data.proofs[key][0];
const want: [string, number][] = [
  ['base', 45],
  ['base', 59],
  ['base', 80],
  ['then', 4],
  ['then', 27],
  ['then', 32],
  ['then', 33],
  ['then', 44],
  ['then', 56],
  ['then', 57],
  ['then', 58],
];
function tops(e: string) {
  const items: string[] = [];
  let d = 0, s = 0;
  const t = e.trim();
  for (let i = 0; i < t.length; i++) {
    if (t[i] === '{') d++;
    else if (t[i] === '}') d--;
    else if (t[i] === ',' && d === 0) {
      const x = t.slice(s, i).trim().replace(/\s+/g, ' ');
      if (x) items.push(x);
      s = i + 1;
    }
  }
  const tail = t.slice(s).trim().replace(/\s+/g, ' ');
  if (tail) items.push(tail);
  return items;
}
for (const [part, i] of want) {
  const steps = part === 'base' ? p.base : p.then;
  console.log('\n' + part, i);
  console.log('L', tops(steps[i]).join(' | '));
  console.log('R', tops(steps[i + 1]).join(' | '));
}
