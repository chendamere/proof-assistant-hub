import { just, hypFor, stepsFor, fingerprint as fp, ensure } from './ch27-lab';
const hyp = hypFor(81, 1);
const steps = stepsFor(81, 'then', 1).map(fp);
const L = steps[131]!,
  R = steps[132]!;
function split(expr: string): string[] {
  const s = ensure(expr);
  const items: string[] = [];
  let d = 0,
    st = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '{') d++;
    else if (s[i] === '}') d--;
    else if (s[i] === ',' && d === 0) {
      const p = s.slice(st, i).trim();
      if (p) items.push(p);
      st = i + 1;
    }
  }
  return items;
}
const kk = (x: string) => x.replace(/\s+/g, '');
console.log('L', split(L).map(kk).join(' | '));
console.log('R', split(R).map(kk).join(' | '));
console.log('direct', just(81, L, R, hyp));

// Diff: L has Cpo(r), r On, Rcpo(r1), Cpo(r10)... r1 On
// R drops Cpo(r), r On, r1 On — folds them somehow via rcpo-25?
const onlyL = split(L).map(kk).filter((x) => !split(R).map(kk).includes(x));
const onlyR = split(R).map(kk).filter((x) => !split(L).map(kk).includes(x));
console.log('onlyL', onlyL);
console.log('onlyR', onlyR);
