import { just, hypFor, ensure } from './ch26-lab';

const hyp = hypFor(38);
const hop = (a: string, b: string) => {
  const j = just(38, a, b, hyp);
  return j && j !== 'thm-empty-branch-null' ? j : null;
};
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

const L =
  ',\\In \\Ps r_1,r_1 \\Pne r_2,r_1 \\Pc r_10,r_2 \\Pc r_20,r_1 \\nPc r_2,r_1 \\nPu,r_10 \\Pu,r_2 \\nPu,r_20 \\Pu,Cpo(r_10),Cpo(r_20),';

let cur = L;
function go(next: string, lab: string) {
  const j = hop(cur, next);
  console.log(lab, j ?? 'FAIL');
  if (!j) throw new Error(lab);
  cur = next;
}

// Unfold Cpo(r10) only
{
  const a = split(cur);
  const i = a.findIndex((x) => kk(x) === 'Cpo(r_10)');
  a.splice(i, 1, 'r_10 \\Od m', 'Ins(m;r_10)', 'm \\Os');
  go(join(a), 'unfold cpo10');
}
// 199: Od => ~, m nPs r_1  (or nPs with free j = r_1?)
{
  const a = split(cur);
  const i = a.findIndex((x) => kk(x) === 'r_10\\Odm');
  a.splice(i, 1, 'm \\nPs r_1'); // drop Od, add nPs; ~ absorbed?
  console.log('try replace Od with nPs', hop(cur, join(a)));
}
{
  const a = split(cur);
  const i = a.findIndex((x) => kk(x) === 'r_10\\Odm');
  a.splice(i + 1, 0, 'm \\nPs r_1'); // keep Od, add nPs
  console.log('try add nPs keep Od', hop(cur, join(a)));
}
{
  // 199 right is ~, m nPs j — so Od is dropped
  const a = split(cur);
  const i = a.findIndex((x) => kk(x) === 'r_10\\Odm');
  a.splice(i, 1); // drop Od
  a.splice(i, 0, 'm \\nPs r_1');
  console.log('drop Od add m nPs r1', hop(cur, join(a)));
}
{
  const a = split(cur);
  const i = a.findIndex((x) => kk(x) === 'r_10\\Odm');
  a.splice(i, 1);
  a.splice(i, 0, 'm \\nPs j');
  console.log('drop Od add m nPs j', hop(cur, join(a)));
}

// Minimal 199 with Ins Os
console.log('min 199', hop(',r_10 \\Od m,', ',m \\nPs r_1,'));
console.log('min 199 keep', hop(',r_10 \\Od m,', ',r_10 \\Od m,m \\nPs r_1,'));
console.log('min 199 with Ins', hop(',r_10 \\Od m,Ins(m;r_10),m \\Os,', ',m \\nPs r_1,Ins(m;r_10),m \\Os,'));

// Via 194 on existing nPc: add nPs r2, then somehow retarget?
console.log('194 on r1 nPc r2', hop(L, L.replace('r_1 \\nPc r_2', 'r_1 \\nPc r_2,r_1 \\nPs r_2')));

// Flip: get nPc r10 from Pc via 197 after getting both Pu
// Convert nPu->Pu: use 137? r1 Pne r2 with r2... we have r2 nPu
console.log('137 nPu?', hop(',r_1 \\Pne r_2,r_1 \\nPu,', ',r_1 \\Pne r_2,r_2 \\nPu,'));

// Convert r10 Pu to share: dup r10 Pu, 197 needs i Pu j Pu i nPs
// Get r1 Pu from r1 nPu? 
console.log('nPu to Pu', hop(',r_1 \\nPu,', ',r_1 \\Pu,'));
console.log('drop nPu add Pu', hop(',r_1 \\nPu,r_10 \\Pu,', ',r_1 \\Pu,r_10 \\Pu,'));
