/** Quick status of protected theorems + 145 */
import { stepsFor, just } from './ch19-lab';

const targets = [5, 7, 14, 17, 25, 128, 138, 139, 140, 145, 149, 151];
for (const t of targets) {
  try {
    const s = stepsFor(t, 'flat');
    const fails: number[] = [];
    for (let i = 0; i < s.length - 1; i++) {
      if (!just(t, s[i]!, s[i + 1]!)) fails.push(i);
    }
    console.log(`T${t} n=${s.length} fails=${fails.length}${fails.length ? ' [' + fails.join(',') + ']' : ' PASS'}`);
  } catch (e: any) {
    console.log(`T${t} ERR ${e.message}`);
  }
}
