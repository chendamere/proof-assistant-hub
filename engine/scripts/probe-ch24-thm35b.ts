import { just, fingerprint } from './ch24-lab';

const A =
  ',m \\Oc m_0,n \\Oc n_0,R(m_0),m_0 \\Pu,R(n_0),n_0 \\Pu,Del(j),m_0 \\Ps n_0,m_0 \\Os,n_0 \\Os,';
const B =
  ',m \\Oc m_0,n \\Oc n_0,R(m_0),R(n_0),Del(j),m_0 \\Ps n_0,m_0 \\Os,n_0 \\Os,';

console.log('direct', just(35, A, B));
const M1 = ',m \\Oc m_0,n \\Oc n_0,R(m_0),R(n_0),n_0 \\Pu,Del(j),m_0 \\Ps n_0,m_0 \\Os,n_0 \\Os,';
const M2 = ',m \\Oc m_0,n \\Oc n_0,R(m_0),m_0 \\Pu,R(n_0),Del(j),m_0 \\Ps n_0,m_0 \\Os,n_0 \\Os,';
console.log('drop m Pu', just(35, A, M1));
console.log('drop n Pu', just(35, A, M2));
console.log('M1->B', just(35, M1, B));
console.log('M2->B', just(35, M2, B));

console.log('bare', just(35, ',R(m_0),m_0 \\Pu,', ',R(m_0),'));
console.log('bare2', just(35, ',m_0 \\Pu,R(m_0),', ',R(m_0),'));
console.log('null', just(35, ',m_0 \\Pu,R(m_0),', ',m_0 \\Pu,'));
