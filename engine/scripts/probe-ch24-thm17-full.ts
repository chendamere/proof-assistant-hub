import { just, fingerprint, checkPath } from './ch24-lab';

const path = [
  // hop0
  ',j \\Pn k,Del(j),',
  ',j \\Oc j_0,j_0 \\On,j_0 \\Ps k,j_0 \\Os,Del(j),',
  ',j \\Oc j_0,j_0 \\On,k \\Ps j_0,j_0 \\Os,Del(j),',
  // existing
  ',j \\Oc j_0,j_0 \\On,k \\Ps j_0,j_0 \\Os,j \\nPu,Del(j),',
  ',j \\Oc j_0,j_0 \\On,j \\Pn j_0,k \\Ps j_0,j_0 \\Os,j \\nPu,Del(j),',
  ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,k \\Ps j_0,j_0 \\Os,Del(j),',
  ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,k \\Ps j_0,j_0 \\Os,Del(j),',
  // hop5
  ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j \\nPs j_0,k \\Ps j_0,j_0 \\Os,Del(j),',
  ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j_0 \\nPs j,k \\Ps j_0,j_0 \\Os,Del(j),',
  // existing duplex
  ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j_0 \\nPs j,j_0 \\nPs j,k \\Ps j_0,j_0 \\Os,Del(j),',
  // hop7
  ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j_0 \\nPs j,k \\Ps j_0,j_0 \\nPs j,j_0 \\Os,Del(j),',
  ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j_0 \\nPs j,k \\Ps j_0,k \\nPs j,j_0 \\Os,Del(j),',
  ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j_0 \\nPs j,k \\nPs j,k \\Ps j_0,j_0 \\Os,Del(j),',
  // existing
  ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j_0 \\nPs j,k \\nPs j,k \\Ps j_0,Del(j),j_0 \\Os,',
  ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j_0 \\nPs j,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,',
  // hop10
  ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,j \\nPs j_0,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,',
  ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,j \\Pnm j_0,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,',
  ',j \\Oc j_0,j_0 \\On,j \\nPu,j \\Pn j_0,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,',
  ',j \\Oc j_0,j_0 \\On,j \\Pn j_0,j \\nPu,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,',
  ',j \\Oc j_0,j_0 \\On,j \\nPu,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,',
  ',j \\Oc j_0,j_0 \\On,k \\nPs j,j \\nPu,Del(j),k \\Ps j_0,j_0 \\Os,',
  ',j \\Oc j_0,j_0 \\On,k \\nPs j,Del(j),k \\Ps j_0,j_0 \\Os,',
  // hop11
  ',j \\Oc j_0,k \\nPs j,j_0 \\On,Del(j),k \\Ps j_0,j_0 \\Os,',
  ',k \\nPs j,j \\Oc j_0,j_0 \\On,Del(j),k \\Ps j_0,j_0 \\Os,',
  // existing
  ',k \\nPs j,j \\Oc j_0,j \\Ps j_0,j_0 \\On,Del(j),k \\Ps j_0,j_0 \\Os,',
  // hop13
  ',k \\nPs j,j \\Oc j_0,j \\Ps j_0,Del(j),j_0 \\On,k \\Ps j_0,j_0 \\Os,',
  ',k \\nPs j,j \\Oc j_0,j \\Ps j_0,Del(j),k \\Ps j_0,j_0 \\On,j_0 \\Os,',
  ',k \\nPs j,j \\Oc j_0,j \\Ps j_0,Del(j),k \\Ps j_0,j_0 \\Os,',
  // existing
  ',k \\nPs j,j \\Oc j_0,Del(j),k \\Ps j_0,j_0 \\Os,',
  ',k \\nPs j,Del(j),j \\Oc j_0,k \\Ps j_0,j_0 \\Os,',
  ',k \\nPs j,Del(j),j \\Oc j_0,j \\Ps j_0,k \\Ps j_0,j_0 \\Os,',
  // hop17
  ',k \\nPs j,Del(j),j \\Oc j_0,j_0 \\Ps j,k \\Ps j_0,j_0 \\Os,',
  ',k \\nPs j,Del(j),j \\Oc j_0,k \\Ps j_0,j_0 \\Ps j,j_0 \\Os,',
  ',k \\nPs j,Del(j),j \\Oc j_0,k \\Ps j_0,k \\Ps j,j_0 \\Os,',
  ',k \\nPs j,Del(j),j \\Oc j_0,k \\Ps j,k \\Ps j_0,j_0 \\Os,',
  ',k \\nPs j,Del(j),j \\Oc j_0,k \\Ps j,j \\Ps j_0,j_0 \\Os,',
  ',k \\nPs j,Del(j),j \\Oc j_0,j \\Ps j_0,k \\Ps j,j_0 \\Os,',
  // existing finish
  ',k \\nPs j,Del(j),j \\Oc j_0,j \\Ps j_0,j_0 \\Os,k \\Ps j,',
  ',k \\nPs j,Del(j),j \\Oc j_0,j_0 \\Os,k \\Ps j,',
  ',k \\nPs j,Del(j),k \\Ps j,',
];

let fail = -1;
for (let i = 0; i < path.length - 1; i++) {
  const j = just(17, path[i]!, path[i + 1]!);
  if (!j) {
    console.log('FAIL', i, fingerprint(path[i]!), '=>', fingerprint(path[i + 1]!));
    fail = i;
    break;
  }
  console.log(i, j);
}
console.log(fail < 0 ? 'ALL OK len=' + path.length : 'failed at ' + fail);

// emit tex bodies
if (fail < 0) {
  for (const s of path) {
    const body = s.replace(/^,/, ', ').replace(/,/g, ', ').replace(/, ,/g, ',').replace(/\\/g, '\\');
    // cleaner: just print the step content without leading comma for Rq lines
  }
}
