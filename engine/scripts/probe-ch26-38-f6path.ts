import { just, ensure } from './ch26-lab';

function hop(a: string, b: string) {
  return just(38, a, b, null);
}
function split(expr: string): string[] {
  const s = ensure(expr);
  const items: string[] = [];
  let depth = 0, start = 0;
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
function join(items: string[]): string {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');

const L0 =
  ',r_1 \\Pne r_2,r_1 \\Ps r_10,r_2 \\Ps r_20,r_10 \\Pu,r_20 \\Pu,r_1 \\nPc r_2,Cpo(r_1),r_1 \\Oc n_1,n_1 \\On,n_1 \\Pu,Cpo(r_2),r_2 \\Oc n_2,n_2 \\On,n_2 \\Pu,Rc(n_1;n_2),n_1 \\Pe n_2,n_1 \\Os,n_2 \\Os,';

let cur = L0;
function go(next: string, lab: string) {
  const j = hop(cur, next);
  console.log(lab, j ?? 'FAIL');
  if (!j) throw new Error(lab);
  cur = next;
}

// bubble n1 Pu before On
{
  const a = split(cur);
  const iOn = a.findIndex((x) => kk(x) === 'n_1\\On');
  const iPu = a.findIndex((x) => kk(x) === 'n_1\\Pu');
  [a[iOn], a[iPu]] = [a[iPu]!, a[iOn]!];
  go(join(a), 'bubble n1');
}
// f6: Cpo past Oc
{
  const a = split(cur);
  const iC = a.findIndex((x) => kk(x) === 'Cpo(r_1)');
  const iOc = a.findIndex((x) => kk(x) === 'r_1\\Ocn_1');
  [a[iC], a[iOc]] = [a[iOc]!, a[iC]!];
  go(join(a), 'f6 Cpo past Oc');
}
console.log('atoms', split(cur).map((x, i) => `${i}:${x}`).join(' | '));

// Try moving n1 Pu left one by one listing each
{
  const a = split(cur);
  const iPu = a.findIndex((x) => kk(x) === 'n_1\\Pu');
  console.log('left of Pu', a[iPu - 1]);
  const n = a.slice();
  [n[iPu - 1], n[iPu]] = [n[iPu]!, n[iPu - 1]!];
  console.log('swap Pu left', hop(cur, join(n)));
}

// Alternative path: ops5 first then rearrange via f6 with temp move of Pu
cur = L0;
{
  const a = split(cur);
  const iOn = a.findIndex((x) => kk(x) === 'n_1\\On');
  const iPu = a.findIndex((x) => kk(x) === 'n_1\\Pu');
  [a[iOn], a[iPu]] = [a[iPu]!, a[iOn]!];
  go(join(a), 'bubble2');
}
{
  const a = split(cur);
  const iOc = a.findIndex((x) => kk(x) === 'r_1\\Ocn_1');
  const iPu = a.findIndex((x) => kk(x) === 'n_1\\Pu');
  a.splice(iPu, 1);
  a.splice(iOc, 0, 'r_1 \\Pu');
  go(join(a), 'ops5');
}
console.log('after ops5', split(cur).filter((x) => /Cpo|Pu|Oc|On/.test(x) && /r_1|n_1/.test(x)));

// Move r1 Pu left past Cpo using: f6 Cpo past Oc first, then...
// Current: Cpo, rPu, Oc, On
// Want: rPu, Cpo, Oc, On
// Idea: f6 reverse? Oc, Cpo was from Cpo, Oc. Here Cpo, rPu, Oc.
// Move Oc left past rPu?
{
  const a = split(cur);
  const iPu = a.findIndex((x) => kk(x) === 'r_1\\Pu');
  const iOc = a.findIndex((x) => kk(x) === 'r_1\\Ocn_1');
  console.log('Pu idx', iPu, 'Oc idx', iOc, 'between', a.slice(iPu, iOc + 1));
  const n = a.slice();
  [n[iPu], n[iPu + 1]] = [n[iPu + 1]!, n[iPu]!]; // swap Cpo? wait Pu is after Cpo
  // atoms: Cpo, rPu, Oc — swap rPu with Oc?
  const n2 = a.slice();
  const iP = n2.findIndex((x) => kk(x) === 'r_1\\Pu');
  [n2[iP], n2[iP + 1]] = [n2[iP + 1]!, n2[iP]!];
  console.log('swap rPu with Oc', hop(cur, join(n2)), join(n2).match(/Cpo\(r_1\),.*?n_1 \\On/)?.[0]);
}

// Path: Cpo,rPu,Oc -> move Cpo right past Oc via two steps
// Step A: swap rPu right with Oc: Cpo, Oc, rPu — does ops-rel allow?
{
  const a = split(cur);
  const iP = a.findIndex((x) => kk(x) === 'r_1\\Pu');
  [a[iP], a[iP + 1]] = [a[iP + 1]!, a[iP]!];
  console.log('rPu past Oc', hop(cur, join(a)));
}
// Step: use f6 reverse from Cpo, Oc (need adjacent)
{
  // First get Cpo, Oc adjacent by moving rPu right past Oc
  const a = split(cur);
  // Cpo, rPu, Oc, On -> Cpo, Oc, rPu, On
  const iP = a.findIndex((x) => kk(x) === 'r_1\\Pu');
  [a[iP], a[iP + 1]] = [a[iP + 1]!, a[iP]!];
  const mid = join(a);
  const j1 = hop(cur, mid);
  console.log('to Cpo,Oc,rPu', j1);
  if (j1) {
    // f6 reverse: Oc, Cpo, rPu
    const b = split(mid);
    const iC = b.findIndex((x) => kk(x) === 'Cpo(r_1)');
    [b[iC], b[iC + 1]] = [b[iC + 1]!, b[iC]!];
    const mid2 = join(b);
    console.log('f6 rev to Oc,Cpo,rPu', hop(mid, mid2));
    // then rPu left: Oc, rPu, Cpo or rPu, Oc, Cpo
  }
}
