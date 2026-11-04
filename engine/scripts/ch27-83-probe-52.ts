import { just, fingerprint as fp, ensure, stepsFor } from './ch27-lab';

function hop(a: string, b: string) {
  return just(83, a, b) ?? null;
}

// rcpo-52: IsCpo, Rcpo ~ IsCpo  (drop Rcpo)
console.log(
  '52 drop Rcpo',
  hop(fp(',IsCpo(i_1;r_10),Rcpo(i_1;r_10),'), fp(',IsCpo(i_1;r_10),'))
);
console.log(
  '52 add Rcpo (rev)',
  hop(fp(',IsCpo(i_1;r_10),'), fp(',IsCpo(i_1;r_10),Rcpo(i_1;r_10),'))
);

// soft IsCpo ~ nPc
console.log('1 soft drop to nPc', hop(fp(',IsCpo(i_1;r_10),'), fp(',i_1 \\nPc r_10,')));
console.log('1 soft add from nPc', hop(fp(',i_1 \\nPc r_10,'), fp(',IsCpo(i_1;r_10),')));

// soft IsCpo ~ IsCpo (rcpo-4) — reorder catalyst
console.log(
  '4 reorder IsCpo past Ps',
  hop(
    fp(',IsCpo(i_1;r_10),i_1 \\Ps i_2,Rcpo(i_1;r_10),'),
    fp(',i_1 \\Ps i_2,IsCpo(i_1;r_10),Rcpo(i_1;r_10),')
  )
);

// Ot r ~ IsCpo
console.log('Ot->IsCpo', hop(fp(',\\Ot r_10,'), fp(',IsCpo(i_1;r_10),')));
console.log('add Ot', hop(fp(',Rcpo(i_1;r_10),'), fp(',\\Ot r_10,Rcpo(i_1;r_10),')));

// Can we start from statement and drop IsCpo somehow to reach step0?
const stmt = fp(
  ',IsCpo(i_1;r_10),IsCpo(j_1;r_10),IsCpo(i_1;r_20),IsCpo(j_1;r_20),r_10 \\nPc r_20,i_1 \\Ps i_2,j_1 \\Ps j_2,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),'
);
const step0 = fp(stepsFor(83, 'flat')[0]!);
const step1 = fp(stepsFor(83, 'flat')[1]!);
console.log('stmt->step0', hop(stmt, step0));
console.log('stmt->step1', hop(stmt, step1));
console.log('step0 items', step0);
console.log('stmt==step1?', stmt === step1);

// Compare stmt to step1 multiset
function split(expr: string) {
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
  const t = s.slice(st).trim();
  if (t) items.push(t);
  return items;
}
function kk(x: string) {
  return x.replace(/\s+/g, '');
}
const A = split(stmt).map(kk).sort();
const B = split(step1).map(kk).sort();
console.log('stmt len', A.length, 'step1 len', B.length);
const only1 = B.filter((x) => {
  const i = A.indexOf(x);
  if (i >= 0) {
    A.splice(i, 1);
    return false;
  }
  return true;
});
const onlyS = A;
console.log('only in step1', only1);
console.log('only in stmt', onlyS);
