/**
 * Clear thenp1 fails 130-133:
 * - 130→131: add r10 Pu via rcpo-3 as Is|Pu|Rcpo (not Is|Rcpo|Pu)
 * - then mid-path to fold Cpo(r)|rOn|r1On and drop Pu / reorder to 133
 */
import { just, hypFor, stepsFor, fingerprint as fp, ensure, dumpFails } from './ch27-lab';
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
  return items;
}
function join(items: string[]) {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');
const hyp = hypFor(81, 1);
const steps = stepsFor(81, 'then', 1).map(fp);

const L130 = steps[130]!;
const goal133 = steps[133]!;

const alt131 = fp(
  join(
    (() => {
      const A = split(L130);
      const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
      const n = [...A];
      n.splice(iIs + 1, 0, 'r_10 \\Pu');
      return n;
    })()
  )
);

console.log('130→alt131', just(81, L130, alt131, hyp));
console.log('alt131', split(alt131).map(kk).join(' | '));
console.log('goal133', split(goal133).map(kk).join(' | '));

// Emit path prefix for TeX: replace steps 131.. until we clear
const path = [L130, alt131];
console.log('\nTEX fragment for 130-131:');
for (const p of path) {
  console.log('\\Rq' + p.replace(/^,/, ',').replace(/,$/, ',\\\\'));
}

// Write path JSON for further clearing
fs.mkdirSync('out', { recursive: true });
fs.writeFileSync(
  'out/ch27-81-then1-130path.json',
  JSON.stringify({ alt131, goal133, goal132: steps[132] }, null, 2)
);
console.log('\nWrote out/ch27-81-then1-130path.json');
console.log('then1 fails currently:', dumpFails(81, 'then', 1));
