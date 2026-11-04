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
  return ok;
}

// 24
tryPath(24, '24', [
  ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),}{,j \\Pn m,Del(j),},',
  ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,j \\Pn m,Del(j),},',
  ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,m \\Ps j,}{,j \\Pn m,Del(j),},',
  ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),m \\Ps j,}{,j \\Pn m,Del(j),},',
  ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),m \\Ps j,}{,j \\Pn m,Del(j),m \\Ps j,},',
]);

// 29
tryPath(29, '29', [
  ',i \\Pne j,i \\Ps j,Del(j),i \\Ps j,',
  ',i \\Pne j,i \\Ps j,i \\Ps j,Del(j),',
  ',i \\Pne j,i \\Ps j,Del(j),',
]);

// 31 drop k Ps j (not j Ps k)
tryPath(31, '31', [
  ',j \\Pn k,j \\Oc n,Del(j),',
  ',j \\Pn k,Del(j),j \\Oc n,',
  ',j \\Pn k,Del(j),k \\Ps j,j \\Oc n,',
  ',j \\Pn k,Del(j),k \\Ps j,k \\Oc n,',
  ',j \\Pn k,Del(j),k \\Oc n,',
  ',j \\Pn k,k \\Oc n,Del(j),',
]);

// 32 base short
tryPath(32, '32 base short', [',i \\Pu,R(i),Del(j),', ',i \\Pu,Del(j),R(i),']);

// 32 base contiguous
tryPath(32, '32 base contig', [
  ',i \\Pu,R(i),Del(j),',
  ',i \\Pu,Del(j),',
  ',i \\Pu,i \\Pu,Del(j),',
  ',i \\Pu,i \\Pu,R(i),Del(j),',
  ',i \\Pu,i \\Pu,Del(j),R(i),',
  ',i \\Pu,Del(j),R(i),',
]);

// 32 In/Pn
tryPath(32, '32 InPn fwd', [
  ',\\In \\Ps i,i \\nPu,i \\On,R(i),Del(j),',
  ',i \\nPu,\\In \\Ps i,i \\On,R(i),Del(j),',
  ',i \\nPu,i \\On,\\In \\Pn i,R(i),Del(j),',
]);
tryPath(32, '32 InPn rev', [
  ',i \\nPu,i \\On,\\In \\Pn i,Del(j),R(i),',
  ',i \\nPu,\\In \\Ps i,i \\On,Del(j),R(i),',
  ',\\In \\Ps i,i \\nPu,i \\On,Del(j),R(i),',
]);
tryPath(32, '32 then21', [
  ',\\In \\Ps i,\\Bb{i \\Ps j}{,}{,},i \\nPu,Del(j),R(i),',
  ',\\In \\Ps i,i \\nPu,Del(j),R(i),',
  ',i \\nPu,\\In \\Ps i,Del(j),R(i),',
]);

// 35
tryPath(35, '35', [
  ',m \\Oc m_0,n \\Oc n_0,R(m_0),m_0 \\Pu,R(n_0),n_0 \\Pu,Del(j),m_0 \\Ps n_0,m_0 \\Os,n_0 \\Os,',
  ',m \\Oc m_0,n \\Oc n_0,R(m_0),m_0 \\Pu,R(n_0),Del(j),m_0 \\Ps n_0,m_0 \\Os,n_0 \\Os,',
  ',m \\Oc m_0,n \\Oc n_0,R(m_0),R(n_0),Del(j),m_0 \\Ps n_0,m_0 \\Os,n_0 \\Os,',
]);

// 27@8
tryPath(27, '27 drop', [
  ',m \\nPs j,j \\nPn m,Del(j),m \\nPs j,',
  ',m \\nPs j,m \\nPs j,j \\nPn m,Del(j),',
  ',m \\nPs j,j \\nPn m,Del(j),',
]);

// 27@1
tryPath(27, '27 dist', [
  ',\\Bb{m \\Ps j}{,}{,\\Bb{j \\Pn m}{,}{,},},Del(j),m \\nPs j,',
  ',\\Bb{m \\Ps j}{,Del(j),}{,\\Bb{j \\Pn m}{,}{,},Del(j),},m \\nPs j,',
  ',\\Bb{m \\Ps j}{,Del(j),}{,\\Bb{j \\Pn m}{,Del(j),}{,Del(j),},},m \\nPs j,',
  ',\\Bb{m \\Ps j}{,Del(j),m \\nPs j,}{,\\Bb{j \\Pn m}{,Del(j),}{,Del(j),},m \\nPs j,},',
  ',\\Bb{m \\Ps j}{,Del(j),m \\nPs j,}{,\\Bb{j \\Pn m}{,Del(j),m \\nPs j,}{,Del(j),m \\nPs j,},},',
]);

// 27@2
tryPath(27, '27 focus', [
  ',\\Bb{m \\Ps j}{,Del(j),m \\nPs j,}{,\\Bb{j \\Pn m}{,Del(j),m \\nPs j,}{,Del(j),m \\nPs j,},},',
  ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),m \\nPs j,}{,\\Bb{j \\Pn m}{,Del(j),m \\nPs j,}{,Del(j),m \\nPs j,},},',
  ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),m \\nPs j,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),m \\nPs j,}{,Del(j),m \\nPs j,},},',
]);

// 27@3
tryPath(27, '27 add Ps', [
  ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),m \\nPs j,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),m \\nPs j,}{,Del(j),m \\nPs j,},},',
  ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,m \\nPs j,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),m \\nPs j,}{,Del(j),m \\nPs j,},},',
  ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,m \\Ps j,m \\nPs j,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),m \\nPs j,}{,Del(j),m \\nPs j,},},',
  ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),m \\Ps j,m \\nPs j,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),m \\nPs j,}{,Del(j),m \\nPs j,},},',
  ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),m \\Ps j,m \\nPs j,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),m \\Ps j,m \\nPs j,}{,Del(j),m \\nPs j,},},',
]);

// 27@4
tryPath(27, '27 Or', [
  ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),m \\Ps j,m \\nPs j,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),m \\Ps j,m \\nPs j,}{,Del(j),m \\nPs j,},},',
  ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),\\Or,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),m \\Ps j,m \\nPs j,}{,Del(j),m \\nPs j,},},',
  ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),\\Or,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),\\Or,}{,Del(j),m \\nPs j,},},',
]);

// 27@5
tryPath(27, '27 drop Or', [
  ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),\\Or,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),\\Or,}{,Del(j),m \\nPs j,},},',
  ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,\\Or,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),\\Or,}{,Del(j),m \\nPs j,},},',
  ',\\Bb{m \\Ps j}{,Del(j),\\Or,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),\\Or,}{,Del(j),m \\nPs j,},},',
  ',\\Bb{m \\Ps j}{,\\Or,}{,\\Bb{j \\Pn m}{,j \\Pn m,Del(j),\\Or,}{,Del(j),m \\nPs j,},},',
  ',\\Bb{m \\Ps j}{,\\Or,}{,\\Bb{j \\Pn m}{,Del(j),j \\Pn m,\\Or,}{,Del(j),m \\nPs j,},},',
  ',\\Bb{m \\Ps j}{,\\Or,}{,\\Bb{j \\Pn m}{,Del(j),\\Or,}{,Del(j),m \\nPs j,},},',
  ',\\Bb{m \\Ps j}{,\\Or,}{,\\Bb{j \\Pn m}{,\\Or,}{,Del(j),m \\nPs j,},},',
]);

// 28 collide+collapse+final
tryPath(28, '28 collide', [
  ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,j \\Pnm i,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
  ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,i \\Pne j,j \\Pnm i,i \\nPs j,Del(j),i \\Ps j,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
  ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,i \\Pne j,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
  ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
  ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,i \\Pne j,i \\nPs j,i \\Ps j,Del(j),}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
  ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,i \\Pne j,\\Or,Del(j),}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
  ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,\\Or,Del(j),}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
  ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,\\Or,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
  ',\\Bb{j \\Pn i}{,j \\nPu,\\Or,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
  ',\\Bb{j \\Pn i}{,\\Or,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},',
]);

tryPath(28, '28 final', [
  ',i \\Pne j,Del(j),\\Or,',
  ',i \\Pne j,Del(j),i \\Pne j,i \\nPne j,',
  ',Del(j),i \\Pne j,i \\nPne j,',
  ',Del(j),\\Or,',
  ',\\Or,',
]);

// 25 distribute
tryPath(25, '25 dist', [
  ',\\Bb{m \\Ps j}{,}{,m \\nPs j,\\Bb{j \\Pn m}{,}{,j \\nPn m,},},Del(j),m \\Ps j,',
  ',\\Bb{m \\Ps j}{,}{,m \\nPs j,\\Bb{j \\Pn m}{,}{,j \\nPn m,},},m \\Ps j,Del(j),',
  ',\\Bb{m \\Ps j}{,m \\Ps j,}{,m \\nPs j,\\Bb{j \\Pn m}{,}{,j \\nPn m,},m \\Ps j,},Del(j),',
  ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),}{,m \\nPs j,\\Bb{j \\Pn m}{,}{,j \\nPn m,},m \\Ps j,Del(j),},',
  ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),}{,m \\nPs j,\\Bb{j \\Pn m}{,m \\Ps j,Del(j),}{,j \\nPn m,m \\Ps j,Del(j),},},',
  ',\\Bb{m \\Ps j}{,Del(j),m \\Ps j,}{,m \\nPs j,\\Bb{j \\Pn m}{,Del(j),m \\Ps j,}{,j \\nPn m,Del(j),m \\Ps j,},},',
]);
