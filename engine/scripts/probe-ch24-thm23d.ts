import { just, fingerprint, stepsFor } from './ch24-lab';

const A4 = ',m \\nPs j,j \\Oc k,k \\On,j \\Pn k,j \\nPn m,Del(j),k \\Os,';
const B4 = ',m \\nPs j,j \\Oc k,k \\On,j \\Pn k,j \\nPn m,m \\nPs k,Del(j),k \\Os,';
const Dup = ',m \\nPs j,j \\Oc k,k \\On,j \\Pn k,j \\nPn m,j \\nPn m,Del(j),k \\Os,';
const After = ',m \\nPs j,j \\Oc k,k \\On,j \\Pn k,j \\nPn m,m \\nPs k,Del(j),k \\Os,'; // = B4

console.log('A4->Dup', just(23, A4, Dup));
console.log('Dup->B4', just(23, Dup, B4));

// Search nPn dup
import { theorems } from '../../src/data/theorems';
for (const r of theorems) {
  if (r.leftSide.includes('\\nPn') && r.rightSide.includes('\\nPn') && 
      (r.rightSide.match(/\\nPn/g)||[]).length > (r.leftSide.match(/\\nPn/g)||[]).length) {
    console.log('dup', r.id, r.leftSide, '=>', r.rightSide);
  }
}

// hop9: big reorder of m nPs j and k nPs j
const s = stepsFor(23, 'flat');
const A9 = s[9]!;
const B9 = s[10]!;
console.log('\nA9', fingerprint(A9));
console.log('B9', fingerprint(B9));
// Bubble adjacent
function items(e: string): string[] {
  return e.replace(/^,/, '').replace(/,$/, '').split(',').map((x) => x.trim()).filter(Boolean);
}
function join(a: string[]) { return ',' + a.join(',') + ','; }
let cur = items(A9);
const goal = items(B9);
// try find any adjacent swap that works toward goal
for (let step = 0; step < 20; step++) {
  let moved = false;
  for (let i = 0; i < cur.length - 1; i++) {
    if (cur[i] === goal[i]) continue;
    // find where cur[i] should go - or swap if out of order
    const next = cur.slice();
    [next[i], next[i + 1]] = [next[i + 1]!, next[i]!];
    if (just(23, join(cur), join(next))) {
      console.log('swap', i, cur[i], '<->', cur[i+1], just(23, join(cur), join(next)));
      cur = next;
      moved = true;
      break;
    }
  }
  if (!moved) { console.log('stuck', fingerprint(join(cur))); break; }
  if (fingerprint(join(cur)) === fingerprint(join(goal))) { console.log('reached'); break; }
}

// hop14: rule 74 is i Ps j, j nPs m => i Ps j, i nPs m — here k Ps j, m nPs k => k Ps j, m nPs j? 
// Need i=m? No. Want m nPs k + k Ps j => m nPs j. That's m nPs k, k Ps j with different order.
// Rule: i nPs j, j Ps m => i nPs m? Search
for (const r of theorems) {
  if (/\\nPs/.test(r.leftSide) && /\\Ps/.test(r.leftSide) && /\\nPs/.test(r.rightSide) && r.leftSide.length < 50) {
    console.log(r.id, r.leftSide, '=>', r.rightSide);
  }
}
