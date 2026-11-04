import { just, fingerprint as fp, ensure } from './ch27-lab';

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
const kk = (x: string) => x.replace(/\s+/g, '');
function hop(a: string, b: string) {
  return just(83, a, b) ?? null;
}

const extras = [
  'IsCpo(i_2;r_10)',
  'IsCpo(j_1;r_10)',
  'IsCpo(j_2;r_10)',
  'IsCpo(j_1;r_20)',
  'i_1 \\Ps i_2',
  'j_1 \\Ps j_2',
  'r_10 \\nPc r_20',
  'r_1 \\Ps r_10',
  'r_2 \\Ps r_20',
  'Rcpo(i_1;r_10)',
  'Rcpo(j_1;r_10)',
  'Rcpo(i_2;r_20)',
  'Rcpo(j_2;r_20)',
];

// A: folded IsCpo(i1;r10)
{
  const items = ['IsCpo(i_1;r_10)', 'IsCpo(i_1;r_20)', 'i_1 \\nPc r_20', ...extras];
  const B = ['IsCpo(i_1;r_10)', 'i_1 \\nPc r_20', 'IsCpo(i_1;r_20)', ...extras];
  console.log('folded is1<->npc', hop(fp(join(items)), join(B)));
}

// B: unfolded
{
  const items = [
    'i_1 \\nPc r_10',
    'r_10 \\Pu',
    'IsCpo(i_1;r_20)',
    'i_1 \\nPc r_20',
    ...extras,
  ];
  const B = ['i_1 \\nPc r_10', 'r_10 \\Pu', 'i_1 \\nPc r_20', 'IsCpo(i_1;r_20)', ...extras];
  console.log('unfolded is1<->npc', hop(fp(join(items)), join(B)));
}

// C: Ps-is with unfolded
{
  const items = [
    'i_1 \\nPc r_10',
    'r_10 \\Pu',
    'i_1 \\Ps i_2',
    'IsCpo(i_1;r_20)',
    'i_1 \\nPc r_20',
    ...extras.filter((x) => kk(x) !== kk('i_1 \\Ps i_2')),
  ];
  const B = [
    'i_1 \\nPc r_10',
    'r_10 \\Pu',
    'IsCpo(i_1;r_20)',
    'i_1 \\Ps i_2',
    'i_1 \\nPc r_20',
    ...extras.filter((x) => kk(x) !== kk('i_1 \\Ps i_2')),
  ];
  console.log('unfolded Ps<->is1', hop(fp(join(items)), join(B)));
}

// D: drop the duplicate-ish i1 nPc r10 via soft while keeping Pu? 
{
  const a = fp(join(['i_1 \\nPc r_10', 'r_10 \\Pu', 'IsCpo(i_1;r_20)', 'i_1 \\nPc r_20', ...extras]));
  // soft drop i1 nPc r10 (rcpo-1 reverse from IsCpo — but no matching IsCpo for r10)
  const B = split(a).filter((x) => kk(x) !== kk('i_1 \\nPc r_10'));
  console.log('soft drop i1 nPc r10', hop(a, join(B)));
  // drop Pu
  const C = split(a).filter((x) => kk(x) !== kk('r_10 \\Pu'));
  console.log('soft drop Pu', hop(a, join(C)));
}

// E: KEY — temporarily DROP IsCpo(i1;r20) via soft1 to nPc only? already have nPc
// Or: undup if two nPc somehow

// F: strategy — move Ps past is1 BEFORE adding nPc20, with i1;r10 unfolded
{
  let cur = fp(
    join([
      'i_1 \\Ps i_2',
      'i_1 \\nPc r_10',
      'r_10 \\Pu',
      'IsCpo(i_2;r_10)',
      'IsCpo(j_1;r_10)',
      'IsCpo(j_2;r_10)',
      'j_1 \\Ps j_2',
      'IsCpo(i_1;r_20)',
      'IsCpo(j_1;r_20)',
      'r_10 \\nPc r_20',
      'r_1 \\Ps r_10',
      'r_2 \\Ps r_20',
      'Rcpo(i_1;r_10)',
      'Rcpo(j_1;r_10)',
      'Rcpo(i_2;r_20)',
      'Rcpo(j_2;r_20)',
    ])
  );
  console.log('\\n--- move Ps to before IsCpo(i1;r20) before adding nPc ---');
  for (let g = 0; g < 20; g++) {
    const A = split(cur);
    const iPs = A.findIndex((x) => kk(x) === kk('i_1 \\Ps i_2'));
    const iIs = A.findIndex((x) => kk(x) === kk('IsCpo(i_1;r_20)'));
    console.log(`g=${g} Ps@${iPs} Is@${iIs} right=${A[iPs + 1]}`);
    if (iPs + 1 === iIs) {
      console.log('Ps before Is — good');
      break;
    }
    if (iIs + 1 === iPs) {
      console.log('Is before Ps');
      break;
    }
    const swapIdx = iPs < iIs ? iPs : iPs - 1;
    const B = A.slice();
    [B[swapIdx], B[swapIdx + 1]] = [B[swapIdx + 1]!, B[swapIdx]!];
    const j = hop(cur, join(B));
    console.log('  swap', A[swapIdx], '<->', A[swapIdx + 1], j);
    if (!j) break;
    cur = fp(join(B));
  }
  // Now add nPc AFTER Ps (between Ps and Is) or after Is?
  {
    const A = split(cur);
    const iPs = A.findIndex((x) => kk(x) === kk('i_1 \\Ps i_2'));
    const B = A.slice();
    B.splice(iPs + 1, 0, 'i_1 \\nPc r_20');
    console.log('add nPc after Ps', hop(cur, join(B)));
    if (hop(cur, join(B))) {
      cur = fp(join(B));
      console.log('111?', hop(cur, join(split(cur).map((x) => (kk(x) === kk('i_1 \\nPc r_20') ? 'i_2 \\nPc r_20' : x)))));
    }
  }
}
