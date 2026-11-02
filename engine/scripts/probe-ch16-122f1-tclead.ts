import { prior } from './probe-ch16-122f1-lib';
// rules where \Tc appears at top level (depth 0) next to a branch, i.e. code-distribution style
function topLevelTc(s: string): boolean {
  let d = 0; let cur = '';
  const parts: string[] = [];
  for (const ch of s) {
    if (ch === '{') { d++; cur += ch; }
    else if (ch === '}') { d--; cur += ch; }
    else if (ch === ',' && d === 0) { parts.push(cur.trim()); cur = ''; }
    else cur += ch;
  }
  parts.push(cur.trim());
  return parts.some((p) => /^\\Tc\s/.test(p)) && parts.some((p) => /^\\B/.test(p));
}
for (const r of prior) {
  if (topLevelTc(r.leftSide) || topLevelTc(r.rightSide)) console.log(`${r.id}\n   L: ${r.leftSide}\n   R: ${r.rightSide}`);
}
