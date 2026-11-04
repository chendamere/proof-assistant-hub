import fs from 'fs';
import { just, ensure, hypFor } from './ch19-lab';

const ind = JSON.parse(fs.readFileSync('public/induction-display.json', 'utf8')).proofs as Record<
  string,
  Array<{ base: string[]; then: string[]; hypothesis?: { left: string; right: string } | null }>
>;

function scan(label: string, steps: string[], thmHint: string, hyp: { leftSide: string; rightSide: string } | null) {
  for (let i = 0; i < steps.length - 1; i++) {
    const a = ensure(steps[i]!);
    const b = ensure(steps[i + 1]!);
    const aPs = a.includes('\\Ps') && a.includes('\\In');
    const aPn = a.includes('\\Pn') && a.includes('\\In');
    const bPs = b.includes('\\Ps') && b.includes('\\In');
    const bPn = b.includes('\\Pn') && b.includes('\\In');
    if ((aPs && bPn && !aPn) || (aPn && bPs && !bPn)) {
      // extract thm number from key
      const m = thmHint.match(/::(\d+)::/);
      const thm = m ? Number(m[1]) : 148;
      const j = just(thm, steps[i]!, steps[i + 1]!, hyp);
      console.log(`${thmHint} ${label}${i}: ${j ?? 'FAIL'}`);
      console.log(' A', a.slice(0, 140));
      console.log(' B', b.slice(0, 140));
    }
  }
}

for (const [k, arr] of Object.entries(ind)) {
  if (!k.includes('Number_Equal') && !k.includes('Number Equal') && !k.includes('ch19')) continue;
  for (let pi = 0; pi < arr.length; pi++) {
    const p = arr[pi]!;
    const h = p.hypothesis;
    const hyp = h ? { leftSide: h.left, rightSide: h.right } : null;
    // also try hypFor from key
    const m = k.match(/::(\d+)::/);
    const thm = m ? Number(m[1]) : 0;
    const hyp2 = hypFor(thm);
    scan('then', p.then ?? [], k, hyp2);
  }
}
