import { just, fingerprint } from './ch24-lab.ts';

function tryPath(thm: number, label: string, path: string[]) {
  console.log(`\n## ${label}`);
  let ok = true;
  for (let i = 0; i < path.length - 1; i++) {
    const j = just(thm, path[i]!, path[i + 1]!);
    console.log(` ${i}->${i + 1}: ${j ?? 'FAIL'}`);
    if (!j) {
      console.log('   L', fingerprint(path[i]!));
      console.log('   R', fingerprint(path[i + 1]!));
      ok = false;
    }
  }
  console.log(ok ? 'PATH OK' : 'PATH FAIL');
}

// 25 @4: distribute Del, m Ps j into nested Bbs
{
  const A = ',\\Bb{m \\Ps j}{,}{,m \\nPs j,\\Bb{j \\Pn m}{,}{,j \\nPn m,},},Del(j),m \\Ps j,';
  const B =
    ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,m \\nPs j,\\Bb{j \\Pn m}{,Del(j),m \\Ps j,}{,j \\nPn m,Del(j),m \\Ps j,},},';
  // Step: first push into outer Bb both arms (common factor reverse) — but false arm structure differs
  // Mid1: push only into true arm via... 
  const M1 = ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,m \\nPs j,\\Bb{j \\Pn m}{,}{,j \\nPn m,},},';
  // Mid2: push m nPs j into nested, keeping Del outside nested
  const M2 =
    ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,}{,m \\nPs j,j \\nPn m,},},';
  const M3 =
    ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,m \\nPs j,j \\nPn m,Del(j),m \\Ps j,},},';
  // Actually R false starts with m nPs j outside nested still
  // R = Bb{m Ps j}{,Del,m Ps j,}{,m nPs j, Bb{j Pn m}{,Del,m Ps j,}{,j nPn m,Del,m Ps j,},}
  const M1b =
    ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,m \\nPs j,\\Bb{j \\Pn m}{,}{,j \\nPn m,},},';
  const M2b =
    ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,m \\nPs j,\\Bb{j \\Pn m}{,Del(j),m \\Ps j,}{,j \\nPn m,Del(j),m \\Ps j,},},';
  tryPath(25, '25@4 two-step distribute', [A, M1b, M2b]);

  // Try factor then redistribute nested separately
  const F1 = ',\\Bb{m \\Ps j}{,}{,m \\nPs j,\\Bb{j \\Pn m}{,}{,j \\nPn m,},Del(j),m \\Ps j,},';
  const F2 =
    ',\\Bb{m \\Ps j}{,}{,m \\nPs j,\\Bb{j \\Pn m}{,Del(j),m \\Ps j,}{,j \\nPn m,Del(j),m \\Ps j,},},';
  const F3 =
    ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,m \\nPs j,\\Bb{j \\Pn m}{,Del(j),m \\Ps j,}{,j \\nPn m,Del(j),m \\Ps j,},},';
  tryPath(25, '25@4 push false-nested first', [A, F1, F2, F3]);
}

// 25 @6: add m nPs j into deepest false before Or
{
  const A =
    ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,m \\nPs j,j \\nPn m,Del(j),m \\Ps j,},},';
  const B =
    ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,m \\nPs j,j \\nPn m,Del(j),m \\nPs j,m \\Ps j,},},';
  // The search found weird duplicate-Bb mids - ignore those.
  // Manual: add m nPs j next to m Ps j in deepest false
  console.log('\n25@6 direct', just(25, A, B));
  // reorder m Ps j next to existing m nPs j then it's already there? 
  // A deepest false: m nPs j, j nPn m, Del, m Ps j
  // B deepest false: m nPs j, j nPn m, Del, m nPs j, m Ps j
  // So insert m nPs j before m Ps j
  const bareA = ',m \\nPs j,j \\nPn m,Del(j),m \\Ps j,';
  const bareB = ',m \\nPs j,j \\nPn m,Del(j),m \\nPs j,m \\Ps j,';
  console.log('bare insert', just(25, bareA, bareB));
  const bareM = ',m \\nPs j,j \\nPn m,m \\nPs j,Del(j),m \\Ps j,';
  tryPath(25, '25@6 bare', [bareA, bareM, bareB]);
}

// 25 @8: drop after Or in deepest false
{
  const A =
    ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,m \\nPs j,j \\nPn m,Del(j),\\Or,},},';
  const B =
    ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,\\Or,},},';
  const M1 =
    ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,j \\nPn m,Del(j),\\Or,},},';
  const M2 =
    ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,Del(j),\\Or,},},';
  const M3 =
    ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,\\Bb{j \\Pn m}{,m \\nPs j,Del(j),m \\Ps j,}{,\\Or,},},';
  tryPath(25, '25@8 drop before Or stepwise', [A, M1, M2, M3]);
  console.log('error-code whole', just(25, A, B));
  console.log(
    'error bare',
    just(25, ',m \\nPs j,j \\nPn m,Del(j),\\Or,', ',\\Or,')
  );
  tryPath(25, '25@8 bare drop', [
    ',m \\nPs j,j \\nPn m,Del(j),\\Or,',
    ',j \\nPn m,Del(j),\\Or,',
    ',Del(j),\\Or,',
    ',\\Or,',
  ]);
}

// 27 @1 distribute
{
  const A = ',\\Bb{m \\Ps j}{,}{,\\Bb{j \\Pn m}{,}{,},},Del(j),m \\nPs j,';
  const B =
    ',\\Bb{m \\Ps j}{,Del(j),m \\nPs j,}{,\\Bb{j \\Pn m}{,Del(j),m \\nPs j,}{,Del(j),m \\nPs j,},},';
  const M1 = ',\\Bb{m \\Ps j}{,Del(j),m \\nPs j,}{,\\Bb{j \\Pn m}{,}{,},},';
  const M2 =
    ',\\Bb{m \\Ps j}{,Del(j),m \\nPs j,}{,\\Bb{j \\Pn m}{,Del(j),m \\nPs j,}{,Del(j),m \\nPs j,},},';
  tryPath(27, '27@1 two-step', [A, M1, M2]);
  // common factor reverse should do all at once if structure matches
  console.log('direct', just(27, A, B));
  console.log(
    'factor test',
    just(
      27,
      ',\\Bb{m \\Ps j}{,Del(j),m \\nPs j,}{,\\Bb{j \\Pn m}{,Del(j),m \\nPs j,}{,Del(j),m \\nPs j,},},',
      ',\\Bb{m \\Ps j}{,}{,\\Bb{j \\Pn m}{,}{,},},Del(j),m \\nPs j,'
    )
  );
}

// 27 @2 focus conditions into arms
{
  const A =
    ',\\Bb{m \\Ps j}{,Del(j),m \\nPs j,}{,\\Bb{j \\Pn m}{,Del(j),m \\nPs j,}{,Del(j),m \\nPs j,},},';
  const B =
    ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),m \\nPs j,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),m \\nPs j,}{,Del(j),m \\nPs j,},},';
  const M1 =
    ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),m \\nPs j,}{,\\Bb{j \\Pn m}{,Del(j),m \\nPs j,}{,Del(j),m \\nPs j,},},';
  tryPath(27, '27@2 focus one then other', [A, M1, B]);
}

// 27 @3 add m Ps j into both focused arms  
{
  const A =
    ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),m \\nPs j,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),m \\nPs j,}{,Del(j),m \\nPs j,},},';
  const B =
    ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),m \\Ps j,m \\nPs j,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),m \\Ps j,m \\nPs j,}{,Del(j),m \\nPs j,},},';
  const M1 =
    ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),m \\Ps j,m \\nPs j,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),m \\nPs j,}{,Del(j),m \\nPs j,},},';
  tryPath(27, '27@3 add Ps one then other', [A, M1, B]);
}

// 27 @4 Or collide
{
  const A =
    ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),m \\Ps j,m \\nPs j,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),m \\Ps j,m \\nPs j,}{,Del(j),m \\nPs j,},},';
  const B =
    ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),\\Or,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),\\Or,}{,Del(j),m \\nPs j,},},';
  const M1 =
    ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),\\Or,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),m \\Ps j,m \\nPs j,}{,Del(j),m \\nPs j,},},';
  tryPath(27, '27@4 Or one then other', [A, M1, B]);
  console.log(
    'bare Or',
    just(27, ',m \\Ps j,Del(j),m \\Ps j,m \\nPs j,', ',m \\Ps j,Del(j),\\Or,')
  );
  console.log(
    'bare Or2',
    just(27, ',m \\Ps j,m \\nPs j,', ',\\Or,')
  );
}

// 27 @5 drop before Or
{
  const A =
    ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),\\Or,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),\\Or,}{,Del(j),m \\nPs j,},},';
  const B =
    ',\\Bb{m \\Ps j}{,\\Or,}{,\\Bb{j \\Pn m}{,\\Or,}{,Del(j),m \\nPs j,},},';
  const M1 =
    ',\\Bb{m \\Ps j}{,\\Or,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),\\Or,}{,Del(j),m \\nPs j,},},';
  tryPath(27, '27@5 drop one then other', [A, M1, B]);
}
