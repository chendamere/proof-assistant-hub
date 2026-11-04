import { just, ensure } from './ch26-lab';

const L =
  ',r_1 \\Pne r_2,r_1 \\Ps r_10,r_2 \\Ps r_20,r_10 \\Pu,r_20 \\Pu,r_1 \\Pu,r_2 \\Pu,Cpo(r_1),r_1 \\Oc n_1,n_1 \\nPc r_2,n_1 \\nPs r_2,Cpo(r_2),r_2 \\Oc n_2,n_1 \\nPu,n_1 \\On,n_2 \\nPu,n_2 \\On,Rc(n_1;n_2),n_1 \\Pe n_2,n_1 \\Os,n_2 \\Os,';
const R =
  ',r_1 \\Pne r_2,r_1 \\Ps r_10,r_2 \\Ps r_20,r_10 \\Pu,r_20 \\Pu,r_1 \\Pu,r_2 \\Pu,Cpo(r_1),r_1 \\Oc n_1,n_1 \\nPc r_2,n_1 \\nPs r_2,Cpo(r_2),r_2 \\Oc n_2,n_1 \\nPu,n_2 \\nPu,Rc(n_1;n_2),n_1 \\Pe n_2,n_1 \\Os,n_2 \\Os,';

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

// Try: bubble On next to Oc, then create-next-prev reverse
let cur = L;
const trials: string[] = [];

// Adjacent nPu, On → drop On? 
{
  const a = split(cur);
  // already n1 nPu, n1 On adjacent
  a.splice(a.findIndex((x) => kk(x) === 'n_1\\On'), 1);
  console.log('drop n1 On raw', hop(cur, join(a)));
}
// Move On next to Oc (after Oc): Oc, On
{
  const a = split(cur);
  const iOn = a.findIndex((x) => kk(x) === 'n_1\\On');
  const [on] = a.splice(iOn, 1);
  const iOc = a.findIndex((x) => kk(x) === 'r_1\\Ocn_1');
  a.splice(iOc + 1, 0, on!);
  const mid = join(a);
  console.log('On after Oc', hop(cur, mid));
  if (hop(cur, mid)) {
    const b = split(mid);
    b.splice(b.findIndex((x) => kk(x) === 'n_1\\On'), 1);
    console.log('drop On after Oc', hop(mid, join(b)));
  }
}
// On after Oc with nothing between — maybe need Oc, n, On pattern via create-next
// create-next: i Oc m, m On <=> ?
{
  const a = split(cur);
  // rearrange to Oc, On adjacent by bubbling On left past nPu
  const iOn = a.findIndex((x) => kk(x) === 'n_1\\On');
  const iNpu = a.findIndex((x) => kk(x) === 'n_1\\nPu');
  [a[iNpu], a[iOn]] = [a[iOn]!, a[iNpu]!];
  const mid = join(a);
  console.log('On before nPu', hop(cur, mid));
}

// Search: both Ons at once
console.log('both at once', hop(L, R));

// Bubble n1 On right to end then drop?
{
  let c = cur;
  for (let g = 0; g < 10; g++) {
    const a = split(c);
    const iOn = a.findIndex((x) => kk(x) === 'n_1\\On');
    if (iOn < 0 || iOn === a.length - 1) break;
    [a[iOn], a[iOn + 1]] = [a[iOn + 1]!, a[iOn]!];
    const n = join(a);
    const j = hop(c, n);
    console.log('bubble On right', g, j);
    if (!j) break;
    c = n;
  }
}

// Ops-rel reverse for On? create-next-prev
// Look at: r Oc n, n On => just r Oc n (drop On)
{
  const a = split(L);
  // Build: move n1 On to right after Oc — need path
  // Current block: Oc n1, n1 nPc, n1 nPs, Cpo r2, Oc n2, n1 nPu, n1 On
  // Move On left toward Oc n1
  let c = L;
  const targetIdx = () => split(c).findIndex((x) => kk(x) === 'r_1\\Ocn_1') + 1;
  for (let g = 0; g < 15; g++) {
    const a = split(c);
    const iOn = a.findIndex((x) => kk(x) === 'n_1\\On');
    const want = a.findIndex((x) => kk(x) === 'r_1\\Ocn_1') + 1;
    if (iOn === want) break;
    if (iOn > want) {
      [a[iOn - 1], a[iOn]] = [a[iOn]!, a[iOn - 1]!];
    } else {
      [a[iOn], a[iOn + 1]] = [a[iOn + 1]!, a[iOn]!];
    }
    const n = join(a);
    const j = hop(c, n);
    console.log(`move On toward Oc ${g} (from ${iOn} to ${want})`, j);
    if (!j) {
      console.log(' stuck at', a.map((x) => x).join(' | '));
      break;
    }
    c = n;
  }
  console.log('final On pos', split(c).findIndex((x) => kk(x) === 'n_1\\On'), 'Oc+1', split(c).findIndex((x) => kk(x) === 'r_1\\Ocn_1') + 1);
  {
    const a = split(c);
    a.splice(a.findIndex((x) => kk(x) === 'n_1\\On'), 1);
    console.log('drop when beside Oc?', hop(c, join(a)));
  }
}
