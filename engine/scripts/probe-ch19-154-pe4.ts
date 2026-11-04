import { just, ensure, stepsFor } from './ch19-lab';

const s = stepsFor(154, 'flat').map((x) => ensure(x));
function check(label: string, a: string, b: string) {
  const t0 = Date.now();
  const j = just(154, a, b);
  console.log(`${j ? 'OK ' : 'FAIL'} ${label}: ${j ?? 'no'} (${Date.now() - t0}ms)`);
}

const pu = `\\Bb{i_1 \\Pu}{,}{,m_1 \\Pu,}`;
const arm = `{,j_0 \\Os,m_0 \\Os,i_1 \\Os,m_1 \\Os,\\Tc c_1,}{j_0 \\Os,m_0 \\Os,i_1 \\Os,m_1 \\Os,\\Tc c_2,}`;
const peJ = `\\Bb{j_0 \\Pe m_0}${arm}`;
const peI = `\\Bb{i_1 \\Pe m_1}${arm}`;
const ocs = `,i \\Oc i_1,j \\Oc j_0,m \\Oc m_0,m \\Oc m_1`;
const rcs = `,Rc(j_0;m_0),Rc(i_1;m_1)`;
const wit = `,i_1 \\Pne j_0,m_1 \\Pne m_0`;

check('rcs then thm', ensure(`${ocs}${rcs}${wit},${pu},${peJ}`), ensure(`${ocs}${rcs}${wit},${pu},${peI}`));
check(
  'drop pu',
  ensure(`${ocs}${rcs}${wit},${pu},${peI}`),
  ensure(`${ocs}${rcs}${wit},${peI}`)
);
check(
  'drop pu beside rc',
  ensure(`${ocs},Rc(j_0;m_0),i_1 \\Pne j_0,m_1 \\Pne m_0,Rc(i_1;m_1),${pu},${peI}`),
  ensure(`${ocs},Rc(j_0;m_0),i_1 \\Pne j_0,m_1 \\Pne m_0,Rc(i_1;m_1),${peI}`)
);

// actual s27 shuffled: move rcs left of the (flipped) witnesses
const flipped = s[27]!.replace('m_0 \\Pne m_1', 'm_1 \\Pne m_0');
console.log('has order', flipped.includes('m_1 \\Pne m_0,Rc(j_0;m_0),Rc(i_1;m_1)'));
const shuffled = flipped.replace(
  'i_1 \\Pne j_0,m_1 \\Pne m_0,Rc(j_0;m_0),Rc(i_1;m_1)',
  'Rc(j_0;m_0),Rc(i_1;m_1),i_1 \\Pne j_0,m_1 \\Pne m_0'
);
console.log('shuffled still has i1 pne', (shuffled.match(/i_1 \\Pne j_0/g) || []).length);
const ren = shuffled.replace('\\Bb{j_0 \\Pe m_0}', '\\Bb{i_1 \\Pe m_1}');
check('s27 shuffled rename', shuffled, ren);
console.log('done');
