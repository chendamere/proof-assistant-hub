import { stepsFor, fingerprint as fp, ensure, just, hypFor } from './ch27-lab';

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
const kk = (x: string) => x.replace(/\s+/g, '');
const steps = stepsFor(81, 'then', 1).map(fp);
const hyp = hypFor(81, 1);

let prevC = false;
for (let i = 0; i < steps.length; i++) {
  const has = split(steps[i]!).some((x) => kk(x) === kk('Cpo(r)'));
  const hasR1 = split(steps[i]!).some((x) => kk(x) === kk('r_1 \\On'));
  if (has !== prevC || (has && i < 5) || i === 130 || i === 122) {
    if (has || prevC) {
      console.log(
        i,
        'Cpo(r)=',
        has,
        'r1On=',
        hasR1,
        '|',
        split(steps[i]!)
          .filter((x) => /Cpo|\\\\On|Rcpo\(r_1|nPu/.test(x))
          .map(kk)
          .join(' | ')
      );
    }
    prevC = has;
  }
}

// When does r1On first appear?
for (let i = 0; i < steps.length; i++) {
  if (split(steps[i]!).some((x) => kk(x) === kk('r_1 \\On'))) {
    console.log('\nfirst r1On at', i);
    console.log(split(steps[i]!).map(kk).join(' | '));
    if (i > 0) {
      console.log('prev', split(steps[i - 1]!).map(kk).join(' | '));
      console.log('rule', just(81, steps[i - 1]!, steps[i]!, hyp));
    }
    break;
  }
}
