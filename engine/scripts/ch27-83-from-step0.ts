import { just, fingerprint as fp, ensure, stepsFor } from './ch27-lab';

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
  const t = s.slice(start).trim();
  if (t) items.push(t);
  return items;
}
function join(items: string[]) {
  return ',' + items.join(',') + ',';
}
function hop(a: string, b: string) {
  return just(83, a, b) ?? null;
}

const flat0 = fp(stepsFor(83, 'flat')[0]!);
const STMT = fp(
  ',IsCpo(i_1;r_10),IsCpo(j_1;r_10),IsCpo(i_1;r_20),IsCpo(j_1;r_20),r_10 \\nPc r_20,i_1 \\Ps i_2,j_1 \\Ps j_2,r_1 \\Ps r_10,r_2 \\Ps r_20,Rcpo(i_1;r_10),Rcpo(j_1;r_10),Rcpo(i_2;r_20),Rcpo(j_2;r_20),'
);

console.log('flat0', flat0);
console.log('flat0->STMT', hop(flat0, STMT));

// soft add one IsCpo
for (const is of [
  'IsCpo(i_1;r_10)',
  'IsCpo(j_1;r_10)',
  'IsCpo(i_1;r_20)',
  'IsCpo(j_1;r_20)',
]) {
  const A = split(flat0);
  // try insert after matching Rcpo
  for (let pos = 0; pos <= A.length; pos++) {
    const B = A.slice();
    B.splice(pos, 0, is);
    const j = hop(flat0, join(B));
    if (j) {
      console.log('add', is, 'at', pos, j);
      break;
    }
  }
}

// Rcpo -> IsCpo soft?
console.log(
  'Rcpo->IsCpo',
  hop(fp(',Rcpo(i_1;r_10),'), fp(',IsCpo(i_1;r_10),Rcpo(i_1;r_10),'))
);
console.log(
  'Rcpo->IsCpo replace',
  hop(fp(',Rcpo(i_1;r_10),'), fp(',IsCpo(i_1;r_10),'))
);

// From IsCpo+Rcpo soft to Pus
console.log(
  'Is+Rcpo -> Pus',
  hop(fp(',IsCpo(i_1;r_10),Rcpo(i_1;r_10),'), fp(',i_1 \\Pu,r_10 \\Pu,'))
);
console.log(
  'Pus -> Is+Rcpo',
  hop(fp(',i_1 \\Pu,r_10 \\Pu,'), fp(',IsCpo(i_1;r_10),Rcpo(i_1;r_10),'))
);
