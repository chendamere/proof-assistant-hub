/**
 * Isolate CommonArmFactor Os-into-Bb push using exact step fingerprints.
 */
import { ensure, fingerprint } from './ch19-lab';
import {
  matchesCommonArmFactor,
  matchesDerivedBbTransition,
} from '../src/inferenceRules/caseFocus';

const A = ensure(
  `,i \\Pne j,i \\Oc i_1,m \\Oc m_1,Rc(i_1;m_1),m_1 \\Os,j \\Oc j_0,m \\Oc m_0,Rc(j_0;m_0),i_1 \\Os,\\Bb{j_0 \\Pe m_0}{,j_0 \\Os,m_0 \\Os,\\Tc c_1,}{ j_0 \\Os,m_0 \\Os,\\Tc c_2,},`
);
const B = ensure(
  `,i \\Pne j,i \\Oc i_1,m \\Oc m_1,Rc(i_1;m_1),m_1 \\Os,j \\Oc j_0,m \\Oc m_0,Rc(j_0;m_0),\\Bb{j_0 \\Pe m_0}{,j_0 \\Os,m_0 \\Os,i_1 \\Os,\\Tc c_1,}{ j_0 \\Os,m_0 \\Os,i_1 \\Os,\\Tc c_2,},`
);
const Bbook = ensure(
  `,i \\Pne j,i \\Oc i_1,m \\Oc m_1,Rc(i_1;m_1),m_1 \\Os,j \\Oc j_0,m \\Oc m_0,Rc(j_0;m_0),\\Bb{j_0 \\Pe m_0}{,j_0 \\Os,m_0 \\Os,i_1 \\Os,\\Tc c_1,}{j_0 \\Os,m_0 \\Os,i_1 \\Os,\\Tc c_2,},`
);
const Bif = ensure(
  `,i \\Pne j,i \\Oc i_1,m \\Oc m_1,Rc(i_1;m_1),m_1 \\Os,j \\Oc j_0,m \\Oc m_0,Rc(j_0;m_0),\\Bb{if(j_0 \\Pe m_0)}{,j_0 \\Os,m_0 \\Os,i_1 \\Os,\\Tc c_1,}{ j_0 \\Os,m_0 \\Os,i_1 \\Os,\\Tc c_2,},`
);

console.log('fp A', fingerprint(A));
console.log('caf A→B', matchesCommonArmFactor(A, B));
console.log('der A→B', matchesDerivedBbTransition(A, B));
console.log('caf A→Bbook', matchesCommonArmFactor(A, Bbook));
console.log('caf A→Bif', matchesCommonArmFactor(A, Bif));
console.log('der A→Bif', matchesDerivedBbTransition(A, Bif));

// Also try with if() on both sides matching book style
const Aif = ensure(
  `,i \\Pne j, i \\Oc i_1, m \\Oc m_1, Rc(i_1; m_1), m_1 \\Os, j \\Oc j_0, m \\Oc m_0, Rc(j_0; m_0), i_1 \\Os, \\Bb{if(j_0 \\Pe m_0)}{, j_0 \\Os, m_0 \\Os, \\Tc c_1,}{ j_0 \\Os, m_0 \\Os, \\Tc c_2,},`
);
const Bif2 = ensure(
  `,i \\Pne j, i \\Oc i_1, m \\Oc m_1, Rc(i_1; m_1), m_1 \\Os, j \\Oc j_0, m \\Oc m_0, Rc(j_0; m_0), \\Bb{if(j_0 \\Pe m_0)}{, j_0 \\Os, m_0 \\Os, i_1 \\Os, \\Tc c_1,}{ j_0 \\Os, m_0 \\Os, i_1 \\Os, \\Tc c_2,},`
);
console.log('caf Aif→Bif2', matchesCommonArmFactor(Aif, Bif2));
console.log('der Aif→Bif2', matchesDerivedBbTransition(Aif, Bif2));
console.log('fp equal Aif Bif2?', fingerprint(Aif) === fingerprint(Bif2));
