import { just } from './ch19-lab';

const r = String.raw;
const L2 = r`,i \Ps j,i \Oc i_0,j \Oc j_0,i_0 \Ps j_0,Rc(i_0;j_0),i_0 \Os,j_0 \Os,`;
const dupAdj = r`,i \Ps j,i \Oc i_0,j \Oc j_0,i_0 \Ps j_0,i_0 \Ps j_0,Rc(i_0;j_0),i_0 \Os,j_0 \Os,`;
const R2 = r`,i \Ps j,i \Oc i_0,j \Oc j_0,i_0 \Ps j_0,Rc(i_0;j_0),i_0 \Ps j_0,i_0 \Os,j_0 \Os,`;
const midPe = r`,i \Ps j,i \Oc i_0,j \Oc j_0,i_0 \Ps j_0,Rc(i_0;j_0),i_0 \Ps j_0,i_0 \Pe j_0,i_0 \Os,j_0 \Os,`;
const R4 = r`,i \Ps j,i \Oc i_0,j \Oc j_0,Rc(i_0;j_0),i_0 \Pe j_0,i_0 \Os,j_0 \Os,`;
const drop1 = r`,i \Ps j,i \Oc i_0,j \Oc j_0,i_0 \Ps j_0,Rc(i_0;j_0),i_0 \Pe j_0,i_0 \Os,j_0 \Os,`;
const dropAdj = r`,i \Ps j,i \Oc i_0,j \Oc j_0,i_0 \Ps j_0,i_0 \Ps j_0,Rc(i_0;j_0),i_0 \Pe j_0,i_0 \Os,j_0 \Os,`;

console.log('L2→dupAdj', just(149, L2, dupAdj));
console.log('dupAdj→R2', just(149, dupAdj, R2));
console.log('R2→midPe', just(149, R2, midPe));
console.log('midPe→dropAdj', just(149, midPe, dropAdj));
console.log('dropAdj→drop1', just(149, dropAdj, drop1));
console.log('drop1→R4', just(149, drop1, R4));
console.log('midPe→drop1', just(149, midPe, drop1));
console.log('midPe→R4', just(149, midPe, R4));

// full path from L2 to R4 via book steps
console.log('\nfull');
const path = [L2, dupAdj, R2, midPe, dropAdj, drop1, R4];
for (let i = 0; i < path.length - 1; i++) {
  console.log(`${i}->${i + 1}`, just(149, path[i]!, path[i + 1]!) ?? 'FAIL');
}
