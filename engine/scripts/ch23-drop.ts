/** npx tsx engine/scripts/ch23-drop.ts <thm> "A"  — which single items can be dropped (A -> A minus item) validly; also single-item swaps. */
import { just } from './ch23-lab';
import { items, join } from './ch23-perm';

const thm = Number(process.argv[2]);
const A = items(process.argv[3]!);
const mode = process.argv[4] ?? 'drop';
for (let i = 0; i < A.length; i++) {
  if (mode === 'drop') {
    const B = A.filter((_, k) => k !== i);
    const j = just(thm, join(A), join(B));
    console.log(`drop ${i} ${A[i]}: ${j ?? 'no'}`);
  } else if (mode === 'swap' && i + 1 < A.length) {
    const B = [...A];
    [B[i], B[i + 1]] = [B[i + 1]!, B[i]!];
    const j = just(thm, join(A), join(B));
    console.log(`swap ${i},${i + 1} ${A[i]} <> ${A[i + 1]}: ${j ?? 'no'}`);
  }
}
