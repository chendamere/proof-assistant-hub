import { just, ensure, stepsFor, fingerprint } from './ch19-lab';

const s = stepsFor(154, 'flat').map((x) => ensure(x));
function check(label: string, a: string, b: string) {
  const t0 = Date.now();
  const j = just(154, a, b);
  console.log(`${j ? 'OK ' : 'FAIL'} ${label}: ${j ?? 'no'} (${Date.now() - t0}ms)`);
}

const puI = `\\Bb{i_1 \\Pu}{,}{,m_1 \\Pu,}`;
const arm = `{,j_0 \\Os,m_0 \\Os,i_1 \\Os,m_1 \\Os,\\Tc c_1,}{j_0 \\Os,m_0 \\Os,i_1 \\Os,m_1 \\Os,\\Tc c_2,}`;
const peJ = `\\Bb{j_0 \\Pe m_0}${arm}`;
const peI = `\\Bb{i_1 \\Pe m_1}${arm}`;
const coreL = `,i_1 \\Pne j_0,m_1 \\Pne m_0,${puI},${peJ}`;
const coreR = `,i_1 \\Pne j_0,m_1 \\Pne m_0,${puI},${peI}`;

check('dup pne', ensure(coreL + `,i_1 \\Pne j_0`), ensure(coreR + `,i_1 \\Pne j_0`));
check('ocs', ensure(`,i \\Oc i_1,j \\Oc j_0,m \\Oc m_0,m \\Oc m_1` + coreL), ensure(`,i \\Oc i_1,j \\Oc j_0,m \\Oc m_0,m \\Oc m_1` + coreR));
check('rcs', ensure(coreL + `,Rc(j_0;m_0),Rc(i_1;m_1)`), ensure(coreR + `,Rc(j_0;m_0),Rc(i_1;m_1)`));
check(
  'os between',
  ensure(`,i_1 \\Pne j_0,m_1 \\Pne m_0,${puI},j_0 \\Os,m_0 \\Os,i_1 \\Os,m_1 \\Os,\\Bb{j_0 \\Pe m_0}{,\\Tc c_1,}{,\\Tc c_2,}`),
  ensure(`,i_1 \\Pne j_0,m_1 \\Pne m_0,${puI},j_0 \\Os,m_0 \\Os,i_1 \\Os,m_1 \\Os,\\Bb{i_1 \\Pe m_1}{,\\Tc c_1,}{,\\Tc c_2,}`)
);

const a = s[27]!;
const flip = a.replace('m_0 \\Pne m_1', 'm_1 \\Pne m_0');
const ren = flip.replace('\\Bb{j_0 \\Pe m_0}', '\\Bb{i_1 \\Pe m_1}');
console.log('s27 flip changed', flip !== a, 'ren', ren !== flip);
check('s27 rename', flip, ren);
console.log('done');
