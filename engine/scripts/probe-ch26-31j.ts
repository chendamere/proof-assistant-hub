import { just, ensure, checkPath, fingerprint } from './ch26-lab';

// Does assign-12 work without reordering (hyp scattered)?
console.log(
  'swap scattered',
  just(
    31,
    ',r_1 \\nPs r_2,r_1 \\Od m_1,m_1 \\nPs r_2,r_2 \\Od m_2,m_2 \\nPs r_1,m_1 \\nPe m_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
    ',r_1 \\nPs r_2,r_1 \\Od m_1,m_1 \\nPs r_2,r_2 \\Od m_2,m_2 \\nPs r_1,m_1 \\nPe m_2,Ins(m_2;r_2),Ins(m_1;r_1),m_1 \\Os,m_2 \\Os,'
  ) ?? 'FAIL'
);

// Gradual bubble from scattered to packed
const a =
  ',r_1 \\nPs r_2,r_1 \\Od m_1,m_1 \\nPs r_2,r_2 \\Od m_2,m_2 \\nPs r_1,m_1 \\nPe m_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,';
const mids = [
  // move r1 nPs rightward past Od/nPs? or move Od left
  ',r_1 \\Od m_1,r_1 \\nPs r_2,m_1 \\nPs r_2,r_2 \\Od m_2,m_2 \\nPs r_1,m_1 \\nPe m_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\Od m_1,m_1 \\nPs r_2,r_1 \\nPs r_2,r_2 \\Od m_2,m_2 \\nPs r_1,m_1 \\nPe m_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\Od m_1,m_1 \\nPs r_2,r_2 \\Od m_2,r_1 \\nPs r_2,m_2 \\nPs r_1,m_1 \\nPe m_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPs r_2,r_1 \\nPs r_2,m_2 \\nPs r_1,m_1 \\nPe m_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPe m_2,m_1 \\nPs r_2,r_1 \\nPs r_2,m_2 \\nPs r_1,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
  ',r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPe m_2,m_1 \\nPs r_2,m_2 \\nPs r_1,r_1 \\nPs r_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,',
];

console.log('\nbubbles from a');
let cur = a;
for (let i = 0; i < mids.length; i++) {
  const j = just(31, cur, mids[i]!);
  console.log(i, j ?? 'FAIL', '->', fingerprint(mids[i]!).slice(0, 70));
  if (j) cur = mids[i]!;
  else {
    // try smaller hops from cur to mid
    console.log('  stuck; try alt from cur');
  }
}

// finer hops for reorder: adjacent swaps of independent items
function atoms(s: string) {
  return ensure(s)
    .slice(1, -1)
    .split(',')
    .map((x) => x.trim())
    .filter(Boolean);
}
function fromAtoms(xs: string[]) {
  return ensure(xs.join(','));
}

const start = atoms(a);
console.log('\natoms', start);

// Try bubbling r1 Od left by swapping with neighbor
function trySwapAt(xs: string[], i: number) {
  const ys = xs.slice();
  [ys[i], ys[i + 1]] = [ys[i + 1]!, ys[i]!];
  return fromAtoms(ys);
}

let xs = start;
console.log('\nadjacent swaps toward packed hyp');
const target = atoms(
  ',r_1 \\Od m_1,r_2 \\Od m_2,m_1 \\nPe m_2,m_1 \\nPs r_2,m_2 \\nPs r_1,r_1 \\nPs r_2,Ins(m_1;r_1),Ins(m_2;r_2),m_1 \\Os,m_2 \\Os,'
);
// bubble sort style
for (let pass = 0; pass < 20; pass++) {
  let moved = false;
  for (let i = 0; i < xs.length - 1; i++) {
    // if out of order vs target positions, try swap
    const wantOrder = target;
    const ai = wantOrder.indexOf(xs[i]!);
    const bi = wantOrder.indexOf(xs[i + 1]!);
    if (ai < 0 || bi < 0) continue;
    if (ai > bi) {
      const nxt = trySwapAt(xs, i);
      const j = just(31, fromAtoms(xs), nxt);
      if (j) {
        console.log('swap', i, j);
        xs = atoms(nxt);
        moved = true;
      }
    }
  }
  if (!moved) break;
}
console.log('final', fromAtoms(xs));
console.log('match target', fingerprint(fromAtoms(xs)) === fingerprint(fromAtoms(target)));
console.log(
  'swap now?',
  just(
    31,
    fromAtoms(xs),
    fromAtoms([
      ...xs.slice(0, xs.indexOf('Ins(m_1;r_1)')),
      'Ins(m_2;r_2)',
      'Ins(m_1;r_1)',
      ...xs.slice(xs.indexOf('Ins(m_2;r_2)') + 1),
    ].filter((x, i, a) => !(x === 'Ins(m_2;r_2)' && a.indexOf('Ins(m_2;r_2)') !== i)))
  ) ?? 'FAIL'
);
