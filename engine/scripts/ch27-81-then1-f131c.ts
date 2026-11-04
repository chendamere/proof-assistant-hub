import { just, hypFor, stepsFor, fingerprint as fp, ensure } from './ch27-lab';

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
function join(items: string[]) {
  return ',' + items.join(',') + ',';
}
const kk = (x: string) => x.replace(/\s+/g, '');
const hyp = hypFor(81, 1);

// Can i nPu act as stand-in if we rename via temporary Ps from hyp application?
// hyp changes Rcpo(i;r)↔Rcpo(i;r_10). 

// Try: get r1 nPu by undup i nPu + ... no

// Use recursive-function-r rules for On/nPu
function t(n: string, a: string, b: string) {
  console.log(n, just(81, a, b, hyp) ?? 'null');
}

t('On→nPu R?', ',r_1 \\On,', ',r_1 \\nPu,');
t('Os release creates nPu?', ',r_1 \\On,r_1 \\Os,', ',r_1 \\nPu,');
t('Op nPu', ',r_1 \\Op,', ',r_1 \\nPu,');

// From thenp0: how was r1 nPu present at start?
const t0 = stepsFor(81, 'then', 0).map(fp);
console.log('then0 step0', split(t0[0]!).map(kk).join(' | '));

// Connectivity create Ps from Pc?
t(
  'Pc to Ps',
  ',r_1 \\Pc r_10,r_10 \\nPc r,',
  ',r_1 \\Pc r_10,r_10 \\nPc r,i \\Ps r_1,'
);
t(
  'In Pn to Ps',
  ',\\In \\Pn i,',
  ',\\In \\Pn i,i \\Ps r_1,'
);
t(
  'nsiin reverse gives Ps?',
  ',\\In \\Pn i,i \\On,',
  ',\\In \\Ps i,i \\On,'
);

// After nsiin reverse we have In Ps i — still not i Ps r1

// identical node: from i and r1 both On?
t(
  'two Ons make Ps',
  ',i \\On,r_1 \\On,',
  ',i \\On,r_1 \\On,i \\Ps r_1,'
);

// Try fold using i nPu on a Renamed Rcpo — if we could make Rcpo(i;r) with Cpo(r)|rOn|iOn
// We have i On near front and Cpo(r)|rOn. If Rcpo(i;r) existed:
t(
  'fold Rcpo(i;r) with i nPu',
  ',i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r),',
  ',i \\nPu,Rcpo(i;r),'
);

// At alt131 we have Rcpo(i;r10) not Rcpo(i;r). Hyp R has Rcpo(i;r10), hyp L has Rcpo(i;r).
// Can we apply hyp reverse to get Rcpo(i;r), fold with i nPu|Cpo(r)|rOn|iOn, then hyp forward?
t(
  'hyp reverse Rcpo i;r10 → i;r',
  ',Rcpo(i;r_10),',
  ',Rcpo(i;r),'
);

// Full hyp application on formulas
const alt131 = fp(
  join(
    (() => {
      const A = split(stepsFor(81, 'then', 1).map(fp)[130]!);
      const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i;r_10)'));
      const n = [...A];
      n.splice(iIs + 1, 0, 'r_10 \\Pu');
      return n;
    })()
  )
);
console.log('\nalt131', split(alt131).map(kk).join(' | '));

// Replace Rcpo(i;r10) with Rcpo(i;r) via hyp?
{
  const A = split(alt131);
  const n = A.map((x) => (kk(x) === kk('Rcpo(i;r_10)') ? 'Rcpo(i;r)' : x));
  console.log('hyp rev on alt131', just(81, alt131, join(n), hyp) ?? 'null');
}

// Bring i nPu, Cpo(r), rOn, iOn, Rcpo(i;r10) together and try fold as if i matches
t(
  'fold wrong: i nPu with Rcpo(i;r10) and Cpo(r) not Cpo(r10)',
  ',i \\nPu,Cpo(r),r \\On,i \\On,Rcpo(i;r_10),',
  ',i \\nPu,Rcpo(i;r_10),'
);
t(
  'fold correct Cpo(r10)',
  ',i \\nPu,Cpo(r_10),r_10 \\On,i \\On,Rcpo(i;r_10),',
  ',i \\nPu,Rcpo(i;r_10),'
);

// Is the 131→132 removal maybe NOT fold but deleting via IsCpo(i;r) absorbing Cpo(r)|rOn|iOn?
// Removed: Cpo(r), rOn, r1On — has r1On not iOn. iOn STAYS in both 131 and 132!

console.log('\n131 has iOn?', /i\\On/.test(kk(alt131)));
const g132 = stepsFor(81, 'then', 1).map(fp)[132]!;
console.log('132', split(g132).map(kk).join(' | '));
console.log('132 has iOn?', split(g132).some((x) => kk(x) === kk('i \\On')));
console.log('132 has r1On?', split(g132).some((x) => kk(x) === kk('r_1 \\On')));
console.log('132 has Cpo(r)?', split(g132).some((x) => kk(x) === kk('Cpo(r)')));
