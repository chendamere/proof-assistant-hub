/** npx tsx engine/scripts/ch23-absorb.ts <thm> "A" — chain absorbing every item into \Or (items before Or dropped right-to-left, then trailing). */
import { just } from './ch23-lab';
import { items, join } from './ch23-perm';

const thm = Number(process.argv[2]);
let cur = items(process.argv[3]!);
const chain = [join(cur)];
let guard = 0;
while (cur.length > 1 && guard++ < 60) {
  const k = cur.findIndex((x) => x.trim() === '\\Or');
  if (k < 0) {
    console.log('no Or');
    break;
  }
  // try dropping items adjacent to Or (before first, then after)
  let done = false;
  for (const idx of [k - 1, k + 1]) {
    if (idx < 0 || idx >= cur.length) continue;
    const next = cur.filter((_, i) => i !== idx);
    const j = just(thm, join(cur), join(next));
    if (j) {
      console.log(`drop ${cur[idx]}  via ${j}`);
      cur = next;
      chain.push(join(cur));
      done = true;
      break;
    }
  }
  if (!done) {
    console.log('STUCK at', join(cur));
    break;
  }
}
console.log(chain.join('\n'));
