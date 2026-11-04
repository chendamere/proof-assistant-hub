import { just, stepsFor, fingerprint, checkPath } from './ch19-lab';

const s = stepsFor(139, 'flat');

// @4 full
{
  const L = s[4]!;
  const R = s[5]!;
  const m = L.replace(', i \\Ps i_0, i_0 \\nPu,', ', i_0 \\nPu,');
  console.log('@4', checkPath(139, [L, m, R], null, true));
}

// @14 Or unfold
{
  const L = s[14]!;
  const R = s[15]!;
  const a1 = L.replace('{, \\Or,}', '{, i_0 \\Pe j_0, \\Or,}');
  const a2 = a1.replace('{, i_0 \\Pe j_0, \\Or,}', '{, i_0 \\Pe j_0, i_0 \\Pu, i_0 \\nPu,}');
  const a3 = a2.replace('{, i_0 \\Pe j_0, i_0 \\Pu, i_0 \\nPu,}', '{, i_0 \\Pu, i_0 \\Pe j_0, i_0 \\nPu,}');
  const a4 = a3.replace('{, i_0 \\Pu, i_0 \\Pe j_0, i_0 \\nPu,}', '{, i_0 \\Pu, i_0 \\nPu, i_0 \\Pe j_0,}');
  console.log('@14', checkPath(139, [L, a1, a2, a3, a4], null, true));
  console.log('end', fingerprint(a4) === fingerprint(R));
}

// @15 nPu via Pe (i→j)
{
  const L = s[15]!;
  const R = s[16]!;
  const m1 = L.replace('{,i_0 \\Pu, i_0 \\nPu, i_0 \\Pe j_0,}', '{,i_0 \\Pu, i_0 \\Pe j_0, i_0 \\nPu,}');
  const m2 = m1.replace('{,i_0 \\Pu, i_0 \\Pe j_0, i_0 \\nPu,}', '{,i_0 \\Pu, i_0 \\Pe j_0, j_0 \\nPu,}');
  const m3 = m2.replace('{,i_0 \\Pu, i_0 \\Pe j_0, j_0 \\nPu,}', '{,i_0 \\Pu, j_0 \\nPu, i_0 \\Pe j_0,}');
  console.log('@15', checkPath(139, [L, m1, m2, m3], null, true));
  console.log('end', fingerprint(m3) === fingerprint(R));
}

// @16 factor nPu out of Bb
{
  const L = s[16]!;
  const R = s[17]!;
  const b1 = L.replace('{,i_0 \\Pu, j_0 \\nPu, i_0 \\Pe j_0,}', '{, j_0 \\nPu, i_0 \\Pu, i_0 \\Pe j_0,}');
  const b2 = b1.replace(
    '\\Bb{if(i_0 \\Pu)}{, j_0 \\nPu, i_0 \\Pu, i_0 \\Pe j_0,}{, j_0 \\nPu, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}',
    'j_0 \\nPu, \\Bb{if(i_0 \\Pu)}{, i_0 \\Pu, i_0 \\Pe j_0,}{, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}'
  );
  const b3 = b2.replace(
    '\\Bb{if(i_0 \\Pu)}{, i_0 \\Pu, i_0 \\Pe j_0,}{, i_0 \\On, j_0 \\On, Rc(i_0; j_0), i_0 \\Pe j_0,}, i_0 \\Os',
    '\\Bb{if(i_0 \\Pu)}{, i_0 \\Pu,}{, i_0 \\On, j_0 \\On, Rc(i_0; j_0),}, i_0 \\Pe j_0, i_0 \\Os'
  );
  console.log('@16', checkPath(139, [L, b1, b2, b3], null, true));
  console.log('end', fingerprint(b3) === fingerprint(R));
}

// @21 Ps drop + bubble nPu
{
  const L = s[21]!;
  const R = s[22]!;
  const path = [
    L,
    `,i \\Oc i_0, j \\Oc j_0, j \\nPu, Rc(i_0; j_0), i_0 \\Pe j_0, i_0 \\Os, j_0 \\Os,`,
    `,i \\Oc i_0, j \\Oc j_0, Rc(i_0; j_0), j \\nPu, i_0 \\Pe j_0, i_0 \\Os, j_0 \\Os,`,
    `,i \\Oc i_0, j \\Oc j_0, Rc(i_0; j_0), i_0 \\Pe j_0, j \\nPu, i_0 \\Os, j_0 \\Os,`,
    `,i \\Oc i_0, j \\Oc j_0, Rc(i_0; j_0), i_0 \\Pe j_0, i_0 \\Os, j \\nPu, j_0 \\Os,`,
    `,i \\Oc i_0, j \\Oc j_0, Rc(i_0; j_0), i_0 \\Pe j_0, i_0 \\Os, j_0 \\Os, j \\nPu,`,
  ];
  console.log('@21', checkPath(139, path, null, true));
  console.log('end', fingerprint(path[path.length - 1]!) === fingerprint(R));
}
