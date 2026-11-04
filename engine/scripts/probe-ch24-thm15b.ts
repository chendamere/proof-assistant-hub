import { just, fingerprint } from './ch24-lab';

// hop2: add dm nPs j and dn nPs j from m/n nPs via Od
const A2 = ',m \\nPs j,n \\nPs j,m \\Od dm,n \\Od dn,dm \\Pe dn,Del(j),dm \\Os,dn \\Os,';
const B2 = ',m \\nPs j,n \\nPs j,m \\Od dm,dm \\nPs j,n \\Od dn,dn \\nPs j,dm \\Pe dn,Del(j),dm \\Os,dn \\Os,';

const mids2 = [
  // add one then the other
  ',m \\nPs j,n \\nPs j,m \\Od dm,dm \\nPs j,n \\Od dn,dm \\Pe dn,Del(j),dm \\Os,dn \\Os,',
  ',m \\nPs j,n \\nPs j,m \\Od dm,n \\Od dn,dn \\nPs j,dm \\Pe dn,Del(j),dm \\Os,dn \\Os,',
  ',m \\nPs j,m \\Od dm,dm \\nPs j,n \\nPs j,n \\Od dn,dn \\nPs j,dm \\Pe dn,Del(j),dm \\Os,dn \\Os,',
  // via create path for each
  ',m \\nPs j,n \\nPs j,m \\Od dm,m \\nPs j,dm \\nPs j,n \\Od dn,dm \\Pe dn,Del(j),dm \\Os,dn \\Os,',
];

console.log('A2->B2', just(15, A2, B2));
for (const M of mids2) {
  console.log('mid', fingerprint(M));
  console.log('  A->M', just(15, A2, M), 'M->B', just(15, M, B2));
}

// hop5: drop dm nPs j, dn nPs j
const A5 = ',m \\nPs j,n \\nPs j,m \\Od dm,n \\Od dn,dm \\nPs j,dn \\nPs j,Del(j),dm \\Pe dn,dm \\Os,dn \\Os,';
const B5 = ',m \\nPs j,n \\nPs j,m \\Od dm,n \\Od dn,Del(j),dm \\Pe dn,dm \\Os,dn \\Os,';
console.log('\nA5->B5', just(15, A5, B5));
const mids5 = [
  ',m \\nPs j,n \\nPs j,m \\Od dm,n \\Od dn,dm \\nPs j,Del(j),dm \\Pe dn,dm \\Os,dn \\Os,',
  ',m \\nPs j,n \\nPs j,m \\Od dm,n \\Od dn,dn \\nPs j,Del(j),dm \\Pe dn,dm \\Os,dn \\Os,',
  ',m \\nPs j,n \\nPs j,m \\Od dm,dm \\nPs j,n \\Od dn,dn \\nPs j,Del(j),dm \\Pe dn,dm \\Os,dn \\Os,',
];
for (const M of mids5) {
  console.log('mid5', fingerprint(M), 'A->M', just(15, A5, M), 'M->B', just(15, M, B5));
}

// hop10: fold Od back + reorder
const A10 = ',n \\nPs j,m \\nPs j,Del(j),m \\Od dm,n \\Od dn,dm \\Pe dn,dm \\Os,dn \\Os,';
const B10 = ',m \\nPs j,n \\nPs j,Del(j),m \\Ps n,';
console.log('\nA10->B10', just(15, A10, B10));
const mids10 = [
  ',m \\nPs j,n \\nPs j,Del(j),m \\Od dm,n \\Od dn,dm \\Pe dn,dm \\Os,dn \\Os,',
  ',n \\nPs j,m \\nPs j,Del(j),m \\Ps n,',
  ',m \\nPs j,n \\nPs j,m \\Od dm,n \\Od dn,dm \\Pe dn,dm \\Os,dn \\Os,Del(j),',
  ',n \\nPs j,m \\nPs j,m \\Ps n,Del(j),',
];
for (const M of mids10) {
  console.log('mid10', fingerprint(M), 'A->M', just(15, A10, M), 'M->B', just(15, M, B10));
}
