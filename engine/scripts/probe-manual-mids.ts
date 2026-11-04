import { just, fingerprint } from './ch24-lab.ts';

function tryPath(thm: number, label: string, path: string[]) {
  console.log(`\n## ${label}`);
  let ok = true;
  for (let i = 0; i < path.length - 1; i++) {
    const j = just(thm, path[i]!, path[i + 1]!);
    console.log(` ${i}->${i + 1}: ${j ?? 'FAIL'}`);
    console.log('   ', fingerprint(path[i]!));
    console.log('   ', fingerprint(path[i + 1]!));
    if (!j) ok = false;
  }
  console.log(ok ? 'PATH OK' : 'PATH FAIL');
}

// ---- thm 24: add m Ps j into both arms ----
{
  const A = ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),}{,j \\Pn m,Del(j),},';
  const M1 = ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),m \\Ps j,}{,j \\Pn m,Del(j),},';
  const B = ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),m \\Ps j,}{,j \\Pn m,Del(j),m \\Ps j,},';
  tryPath(24, '24 focus both arms via true-then-false', [A, M1, B]);
  const M2 = ',\\Bb{m \\Ps j}{,m \\Ps j,Del(j),}{,j \\Pn m,Del(j),m \\Ps j,},';
  tryPath(24, '24 focus both arms via false-then-true', [A, M2, B]);
}

// ---- thm 29: drop duplicate i Ps j ----
{
  const A = ',i \\Pne j,i \\Ps j,Del(j),i \\Ps j,';
  const B = ',i \\Pne j,i \\Ps j,Del(j),';
  console.log('\n## 29 drop dup', just(29, A, B));
  // maybe need to reorder first
  const M1 = ',i \\Pne j,i \\Ps j,i \\Ps j,Del(j),';
  tryPath(29, '29 reorder then drop', [A, M1, B]);
}

// ---- thm 31: introduce/clear j Ps k ----
{
  const A = ',j \\Pn k,Del(j),j \\Oc n,';
  const M = ',j \\Pn k,Del(j),j \\Ps k,j \\Oc n,';
  const M2 = ',j \\Pn k,Del(j),j \\Ps k,k \\Oc n,';
  const B = ',j \\Pn k,Del(j),k \\Oc n,';
  tryPath(31, '31 create sandwich', [A, M, M2, B]);
}

// ---- thm 32 base: introduce/clear i Pu ----
{
  const A = ',i \\Pu,Del(j),';
  const M = ',i \\Pu,Del(j),i \\Pu,';
  const M2 = ',i \\Pu,Del(j),i \\Pu,R(i),';
  const B = ',i \\Pu,Del(j),R(i),';
  tryPath(32, '32 base path', [A, M, M2, B]);
  // maybe introduce R first?
  const M3 = ',i \\Pu,Del(j),R(i),';
  console.log('32 A->B direct (skip mid)', just(32, A, M3));
  console.log('32 A->M', just(32, A, M));
  console.log('32 M->M2', just(32, M, M2));
  console.log('32 M2->B', just(32, M2, B));
}

// ---- thm 32 then In/Pn ----
{
  const A = ',\\In \\Ps i,i \\nPu,i \\On,R(i),Del(j),';
  const B = ',i \\nPu,i \\On,\\In \\Pn i,R(i),Del(j),';
  // mid: move In Ps next to On
  const M1 = ',i \\nPu,\\In \\Ps i,i \\On,R(i),Del(j),';
  tryPath(32, '32 then InPs->InPn', [A, M1, B]);
  const M2 = ',\\In \\Ps i,i \\On,i \\nPu,R(i),Del(j),';
  const M3 = ',i \\On,\\In \\Pn i,i \\nPu,R(i),Del(j),';
  const M4 = ',i \\nPu,i \\On,\\In \\Pn i,R(i),Del(j),';
  tryPath(32, '32 then alt', [A, M2, M3, M4]);
}

// ---- thm 27 drop trailing m nPs j ----
{
  const A = ',m \\nPs j,j \\nPn m,Del(j),m \\nPs j,';
  const B = ',m \\nPs j,j \\nPn m,Del(j),';
  console.log('\n## 27 drop', just(27, A, B));
  const M1 = ',m \\nPs j,m \\nPs j,j \\nPn m,Del(j),';
  tryPath(27, '27 reorder then drop', [A, M1, B]);
}

// ---- thm 28 Or-clear of j Pnm i with i Pne j ----
{
  const A =
    ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,j \\Pnm i,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},';
  const B =
    ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,\\Or,i \\nPs j,Del(j),i \\Ps j,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},';
  console.log('\n## 28 Or collide', just(28, A, B));
  // mid: reorder to put j Pnm i next to i Pne j then Or
  const M1 =
    ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,i \\Pne j,j \\Pnm i,i \\nPs j,Del(j),i \\Ps j,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},';
  tryPath(28, '28 reorder then Or', [A, M1, B]);
}

// ---- thm 28 collapse after Or ----
{
  const A =
    ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,\\Or,i \\nPs j,Del(j),i \\Ps j,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},';
  const B = ',\\Bb{j \\Pn i}{,\\Or,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},';
  console.log('\n## 28 collapse', just(28, A, B));
  const M1 = ',\\Bb{j \\Pn i}{,j \\nPu,j \\Pn i,\\Or,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},';
  tryPath(28, '28 drop after Or then collapse', [A, M1, B]);
  const M2 = ',\\Bb{j \\Pn i}{,\\Or,i \\nPs j,Del(j),i \\Ps j,}{,i \\Pne j,i \\nPs j,Del(j),i \\Ps j,},';
  tryPath(28, '28 collapse front then drop', [A, M2, B]);
}

// ---- thm 28 final Or absorb ----
{
  const A = ',i \\Pne j,Del(j),\\Or,';
  const B = ',\\Or,';
  console.log('\n## 28 final', just(28, A, B));
  const M1 = ',\\Or,i \\Pne j,Del(j),';
  tryPath(28, '28 reorder then drop into Or', [A, M1, B]);
  const M2 = ',i \\Pne j,\\Or,';
  tryPath(28, '28 drop Del then absorb', [A, M2, B]);
}

// ---- thm 35 drop Pu after R transfer ----
{
  const A = ',m \\Oc m_0,n \\Oc n_0,R(m_0),m_0 \\Pu,R(n_0),n_0 \\Pu,Del(j),m_0 \\Ps n_0,m_0 \\Os,n_0 \\Os,';
  const B = ',m \\Oc m_0,n \\Oc n_0,R(m_0),R(n_0),Del(j),m_0 \\Ps n_0,m_0 \\Os,n_0 \\Os,';
  console.log('\n## 35 drop Pus', just(35, A, B));
  const M1 = ',m \\Oc m_0,n \\Oc n_0,R(m_0),R(n_0),m_0 \\Pu,n_0 \\Pu,Del(j),m_0 \\Ps n_0,m_0 \\Os,n_0 \\Os,';
  tryPath(35, '35 reorder Pus then drop both', [A, M1, B]);
  const M2 = ',m \\Oc m_0,n \\Oc n_0,R(m_0),m_0 \\Pu,R(n_0),Del(j),m_0 \\Ps n_0,m_0 \\Os,n_0 \\Os,';
  const M3 = ',m \\Oc m_0,n \\Oc n_0,R(m_0),R(n_0),Del(j),m_0 \\Ps n_0,m_0 \\Os,n_0 \\Os,';
  // drop n0 Pu first then m0 Pu - but need R(n0) contiguous with n0 Pu?
  const M2b = ',m \\Oc m_0,n \\Oc n_0,R(m_0),m_0 \\Pu,R(n_0),n_0 \\Pu,Del(j),m_0 \\Ps n_0,m_0 \\Os,n_0 \\Os,';
  // actually try drop one at a time with R adjacent
  const D1 = ',m \\Oc m_0,n \\Oc n_0,R(m_0),m_0 \\Pu,R(n_0),Del(j),m_0 \\Ps n_0,m_0 \\Os,n_0 \\Os,';
  tryPath(35, '35 drop n0 Pu then m0 Pu', [A, D1, B]);
}
