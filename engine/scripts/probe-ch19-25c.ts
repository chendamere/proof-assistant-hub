import { just, stepsFor, fingerprint } from './ch19-lab';

const s = stepsFor(25, 'flat');
s.forEach((x, i) => console.log(i, fingerprint(x).slice(0, 140)));
console.log('---');
for (let i = 0; i < s.length - 1; i++) {
  console.log(`${i}->${i + 1}: ${just(25, s[i]!, s[i + 1]!) ?? 'FAIL'}`);
}

// After inserting trueOnly mid between 1 and 2
const r = String.raw;
const trueOnly = r`,i \Oc i_0,j \Oc j_0,Rc(i_0; j_0),\Bb{i_0 \Pe j_0}{,i_0 \Os,j_0 \Os,m \Oc m_0,n \Oc n_0,Rc(m_0;n_0),\Bb{m_0 \Pe n_0}{,m_0 \Os,n_0 \Os,\Tc c_1,}{,m_0 \Os,n_0 \Os,\Tc c_2,},}{,i_0 \Os,j_0 \Os,\Bb{m \Pne n}{,\Tc c_3,}{,\Tc c_4,},},`;
console.log('\n1→trueOnly→2', just(25, s[1]!, trueOnly), just(25, trueOnly, s[2]!));
