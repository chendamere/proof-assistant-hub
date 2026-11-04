import { dumpFails, stepsFor, just, hypFor, fingerprint as fp } from './ch27-lab';

function split(expr: string): string[] {
  const s = expr.startsWith(',') ? expr : ',' + expr;
  const items: string[] = [];
  let depth = 0, start = 0;
  const body = s.endsWith(',') ? s : s + ',';
  for (let i = 0; i < body.length; i++) {
    if (body[i] === '{') depth++;
    else if (body[i] === '}') depth--;
    else if (body[i] === ',' && depth === 0) {
      const p = body.slice(start, i).trim();
      if (p) items.push(p);
      start = i + 1;
    }
  }
  return items;
}

function brief(expr: string) {
  return split(fp(expr)).map((x) => x.replace(/\\\\/g, '').trim()).join(' | ');
}

function show(thm: number, part: 'base' | 'then' | 'flat', idx = 0) {
  const hyp = part === 'then' ? hypFor(thm, idx) : null;
  const steps = part === 'flat' ? stepsFor(thm, 'flat') : stepsFor(thm, part, idx);
  const fails: number[] = [];
  for (let i = 0; i + 1 < steps.length; i++) {
    if (!just(thm, steps[i]!, steps[i + 1]!, hyp)) fails.push(i);
  }
  console.log(`\n==== ${thm} ${part}p${idx} n=${steps.length} fails=${fails.length} ====`);
  console.log('fail idxs:', fails.slice(0, 12).join(','), fails.length > 12 ? '...' : '');
  for (const i of fails.slice(0, 4)) {
    console.log(`\n-- fail ${i} --`);
    console.log('L:', brief(steps[i]!));
    console.log('R:', brief(steps[i + 1]!));
  }
}

show(81, 'base', 0);
show(81, 'then', 0);
show(81, 'base', 1);
show(81, 'then', 1);
show(82, 'base', 0);
show(82, 'then', 0);
try {
  show(83, 'flat', 0);
} catch (e) {
  console.log('83 flat err', (e as Error).message);
}
show(84, 'base', 0);
show(84, 'then', 0);
