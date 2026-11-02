import { loadFlat1, ensure } from './probe-ch16-122f1-lib';
import * as cf from '../src/inferenceRules/caseFocus';
const s = loadFlat1();
for (const [a, b] of [[45, 46], [47, 48], [49, 50], [51, 52], [52, 53]] as const) {
  const hits: string[] = [];
  for (const [name, fn] of Object.entries(cf)) {
    if (!name.startsWith('matches') || name === 'matchesDerivedBbTransition') continue;
    try { if ((fn as (l: string, r: string) => boolean)(ensure(s[a]!), ensure(s[b]!))) hits.push(name); } catch { /* ignore */ }
  }
  console.log(`${a}->${b}:`, hits.join(', ') || '(none)');
}
