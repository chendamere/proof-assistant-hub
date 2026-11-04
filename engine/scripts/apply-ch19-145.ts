/**
 * Apply all validated mid paths for theorem 145.
 * Replaces only the 145 proof math block using unique anchors.
 */
import fs from 'fs';
import { checkPath, ensure, fingerprint, just, stepsFor } from './ch19-lab';

const r = String.raw;

const paths: Record<number, string[]> = {
  // 0->1 create-next-prev one-at-a-time
  0: [
    r`,i \Op, j \Op, i \nPu, j \nPu, i \Pne j, i \On, i \Op,`,
  ],
  // 2->3 nPu past Pne
  2: [
    r`,i \Op, j \Op, i \nPu, i \Pne j, j \nPu, i \On, j \On, i \Op, j \Op,`,
  ],
  // 4->5 create-copy one-at-a-time
  4: [
    r`,i \Oc i_1, i_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  ],
  // 5->6 Op on copies one-at-a-time
  5: [
    r`,i \Oc i_1, i_1 \Op, i_1 \Os, j \Oc j_1, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  ],
  // 6->7 Os bubble + rearrange
  6: [
    r`,i \Oc i_1, i_1 \Op, j \Oc j_1, i_1 \Os, j_1 \Op, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
    r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, i_1 \Os, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
    r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, j_1 \Os, i_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
    r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, j_1 \Os, i \Op, i_1 \Os, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
    r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, j_1 \Os, i \Op, j \Op, i_1 \Os, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
    r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, j_1 \Os, i \Op, j \Op, i \nPu, i_1 \Os, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
    r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i_1 \Os, i \On, j \On, i \Pne j, i \Op, j \Op,`,
    r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, i_1 \Os, j \On, i \Pne j, i \Op, j \Op,`,
    r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i_1 \Os, i \Pne j, i \Op, j \Op,`,
    r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i_1 \Os, i \Op, j \Op,`,
    r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, i_1 \Os, j \Op,`,
    r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os,`,
    r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, i \Op, j_1 \Os, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os,`,
    r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, i \Op, j \Op, j_1 \Os, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os,`,
    r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, i \Op, j \Op, i \nPu, j_1 \Os, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os,`,
    r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, j_1 \Os, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os,`,
    r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, i \On, j_1 \Os, j \On, i \Pne j, i \Op, j \Op, i_1 \Os,`,
    r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, j_1 \Os, i \Pne j, i \Op, j \Op, i_1 \Os,`,
    r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, j_1 \Os, i \Op, j \Op, i_1 \Os,`,
    r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j_1 \Os, j \Op, i_1 \Os,`,
    r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, j_1 \Os, i_1 \Os,`,
    r`,i \Oc i_1, i_1 \Op, j \Oc j_1, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  ],
  // 7->8 copy-identical one-at-a-time
  7: [
    r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  ],
  // 8->9 Ps past Ops
  8: [
    r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, i_1 \Op, j \Ps j_1, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Ps i_1, j \Ps j_1, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Ps i_1, i \Op, j \Ps j_1, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, i \Ps i_1, j \Ps j_1, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, i \Ps i_1, j_1 \Op, j \Ps j_1, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, i \Ps i_1, j \Ps j_1, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, i \Ps i_1, j \Op, j \Ps j_1, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  ],
  // 9->10 nPu via Ps
  9: [
    r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \Ps i_1, i \nPu, j \Ps j_1, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \Ps i_1, i_1 \nPu, j \Ps j_1, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \Ps i_1, i_1 \nPu, j \Ps j_1, j_1 \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  ],
  // 10->11 Ps left + Op/nPu
  10: [
    r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, i \Ps i_1, j \Op, j \Ps j_1, i_1 \nPu, j_1 \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, i \Ps i_1, j_1 \Op, j \Op, j \Ps j_1, i_1 \nPu, j_1 \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Ps i_1, i \Op, j_1 \Op, j \Op, j \Ps j_1, i_1 \nPu, j_1 \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, i_1 \Op, i \Op, j_1 \Op, j \Op, j \Ps j_1, i_1 \nPu, j_1 \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, i_1 \Op, i \Op, j_1 \Op, j \Ps j_1, j \Op, i_1 \nPu, j_1 \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, i_1 \Op, i \Op, j \Ps j_1, j_1 \Op, j \Op, i_1 \nPu, j_1 \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, i_1 \Op, j \Ps j_1, i \Op, j_1 \Op, j \Op, i_1 \nPu, j_1 \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i_1 \nPu, j_1 \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i \Op, j \Op, i_1 \nPu, j_1 \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i \Op, i_1 \nPu, j \Op, j_1 \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, i \Op, j \Op, j_1 \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, i \Op, j_1 \nPu, j \Op, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  ],
  // 11->12 On/Op rearrange
  11: [
    r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, j_1 \nPu, i \Op, i \On, j \Op, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, j_1 \nPu, i \On, i \Op, j \Op, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  ],
  // 12->13 drop On Op
  12: [
    r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, j_1 \nPu, j \On, j \Op, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  ],
  // 13->14 Pne front + Op/nPu
  13: [
    r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, i \Pne j, j_1 \nPu, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i \Pne j, i_1 \nPu, j_1 \nPu, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i_1 \Op, i \Pne j, j_1 \Op, i_1 \nPu, j_1 \nPu, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, j \Ps j_1, i \Pne j, i_1 \Op, j_1 \Op, i_1 \nPu, j_1 \nPu, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, i \Pne j, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, j_1 \nPu, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, j_1 \nPu, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, i \Op, j_1 \nPu, j \Op, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i_1 \nPu, i \Op, j \Op, j_1 \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i \Ps i_1, j \Ps j_1, i_1 \Op, j_1 \Op, i \Op, i_1 \nPu, j \Op, j_1 \nPu, i_1 \Os, j_1 \Os,`,
  ],
  // 14->15 Ps past Ops
  14: [
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i \Ps i_1, i_1 \Op, j \Ps j_1, j_1 \Op, i \Op, j \Op, i_1 \nPu, j_1 \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, i \Ps i_1, j \Ps j_1, j_1 \Op, i \Op, j \Op, i_1 \nPu, j_1 \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, i \Ps i_1, j_1 \Op, j \Ps j_1, i \Op, j \Op, i_1 \nPu, j_1 \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Ps i_1, j \Ps j_1, i \Op, j \Op, i_1 \nPu, j_1 \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Ps i_1, i \Op, j \Ps j_1, j \Op, i_1 \nPu, j_1 \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Op, i \Ps i_1, j \Ps j_1, j \Op, i_1 \nPu, j_1 \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Op, i \Ps i_1, j \Op, j \Ps j_1, i_1 \nPu, j_1 \nPu, i_1 \Os, j_1 \Os,`,
  ],
  // 15->16 nPu back via Ps
  15: [
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Op, j \Op, i \Ps i_1, i_1 \nPu, j \Ps j_1, j_1 \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Op, j \Op, i \Ps i_1, i \nPu, j \Ps j_1, j_1 \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Op, j \Op, i \Ps i_1, i \nPu, j \Ps j_1, j \nPu, i_1 \Os, j_1 \Os,`,
  ],
  // 16->17 Ps to Oc then copy-identical drop
  16: [
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Op, i \Ps i_1, j \Op, j \Ps j_1, i \nPu, j \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Ps i_1, i \Op, j \Op, j \Ps j_1, i \nPu, j \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, i \Ps i_1, j_1 \Op, i \Op, j \Op, j \Ps j_1, i \nPu, j \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i \Ps i_1, i_1 \Op, j_1 \Op, i \Op, j \Op, j \Ps j_1, i \nPu, j \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Ps i_1, i \Pne j, i_1 \Op, j_1 \Op, i \Op, j \Op, j \Ps j_1, i \nPu, j \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Op, j \Op, j \Ps j_1, i \nPu, j \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Op, j \Ps j_1, j \Op, i \nPu, j \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, i \Pne j, i_1 \Op, j_1 \Op, j \Ps j_1, i \Op, j \Op, i \nPu, j \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, i \Pne j, i_1 \Op, j \Ps j_1, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, i \Pne j, j \Ps j_1, i_1 \Op, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, j \Ps j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, i_1 \Os, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, j \Ps j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, i_1 \Os, j_1 \Os,`,
  ],
  // 17->18 Os bubble + Pne/Op rearrange
  17: [
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Op, j \Op, i \nPu, i_1 \Os, j \nPu, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Op, j \Op, i_1 \Os, i \nPu, j \nPu, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, j_1 \Op, i \Op, i_1 \Os, j \Op, i \nPu, j \nPu, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, j_1 \Op, i_1 \Os, i \Op, j \Op, i \nPu, j \nPu, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, i_1 \Os, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, j_1 \Os,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, i_1 \Os, j_1 \Op, i \Op, j \Op, i \nPu, j_1 \Os, j \nPu,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, i_1 \Os, j_1 \Op, i \Op, j \Op, j_1 \Os, i \nPu, j \nPu,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, i_1 \Os, j_1 \Op, i \Op, j_1 \Os, j \Op, i \nPu, j \nPu,`,
    r`,i \Oc i_1, j \Oc j_1, i \Pne j, i_1 \Op, i_1 \Os, j_1 \Op, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu,`,
    r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Pne j, i_1 \Os, j_1 \Op, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu,`,
    r`,i \Oc i_1, i_1 \Op, j \Oc j_1, i \Pne j, i_1 \Os, j_1 \Op, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu,`,
    r`,i \Oc i_1, i_1 \Op, j \Oc j_1, i_1 \Os, i \Pne j, j_1 \Op, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu,`,
    r`,i \Oc i_1, i_1 \Op, i_1 \Os, j \Oc j_1, i \Pne j, j_1 \Op, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu,`,
    r`,i \Oc i_1, i_1 \Op, i_1 \Os, j \Oc j_1, j_1 \Op, i \Pne j, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu,`,
  ],
  // 18->19 drop Op then create-copy
  18: [
    r`,i \Oc i_1, i_1 \Os, j \Oc j_1, j_1 \Op, j_1 \Os, i \Pne j, i \Op, j \Op, i \nPu, j \nPu,`,
    r`,i \Oc i_1, i_1 \Os, j \Oc j_1, j_1 \Os, i \Pne j, i \Op, j \Op, i \nPu, j \nPu,`,
    r`,j \Oc j_1, j_1 \Os, i \Pne j, i \Op, j \Op, i \nPu, j \nPu,`,
  ],
};

// Validate offline against current book steps
const book = stepsFor(145, 'flat');
console.log('book n', book.length);
for (const [hopStr, mids] of Object.entries(paths)) {
  const hop = Number(hopStr);
  const path = [book[hop]!, ...mids, book[hop + 1]!].map(ensure);
  const f = checkPath(145, path, null, false);
  if (f >= 0) {
    console.error('FAIL hop', hop, 'at', f);
    checkPath(145, path, null, true);
    process.exit(1);
  }
  if (fingerprint(path[path.length - 1]!) !== fingerprint(ensure(book[hop + 1]!))) {
    console.error('end mismatch hop', hop);
    process.exit(1);
  }
  console.log('hop', hop, 'OK mids', mids.length);
}

function rqLine(expr: string): string {
  const body = ensure(expr).replace(/^,/, '').replace(/,$/, '');
  return `\\Rq,${body},\\\\\n`;
}

// Build full proof from book + mids
const lines: string[] = [];
lines.push(', i \\Op, j \\Op, i \\nPu, j \\nPu, i \\Pne j,\\\\\n');
for (let i = 1; i < book.length; i++) {
  const mids = paths[i - 1] ?? [];
  for (const m of mids) lines.push(rqLine(m));
  // emit book step i (keep similar formatting for uniqueness where helpful)
  lines.push(rqLine(book[i]!));
}

const newProof =
  '\\begin{math} \n' +
  lines.join('') +
  '\\end{math}';

const texPath = 'src/data/theorems/Rules_of_Number_Equal_Relationship.tex';
let tex = fs.readFileSync(texPath, 'utf8');

const startMarker = String.raw`\[, i \Op, j \Op, i \nPu, j \nPu, i \Pne j, \Rq , i \Pne j, i \Op, j \Op, i \nPu, j \nPu, \]`;
const endMarker = String.raw`\[,i \Op, j \Op, i \nPu, j \nPu, i \nPne j, \Rq , i \nPne j,i \Op, j \Op, i \nPu, j \nPu, \]`;

const startIdx = tex.indexOf(startMarker);
const endIdx = tex.indexOf(endMarker);
if (startIdx < 0 || endIdx < 0 || endIdx <= startIdx) {
  console.error('anchors not found', { startIdx, endIdx });
  process.exit(1);
}

const block = tex.slice(startIdx, endIdx);
const mathStart = block.indexOf('\\begin{math}');
const mathEnd = block.indexOf('\\end{math}');
if (mathStart < 0 || mathEnd < 0) {
  console.error('math block not found in 145');
  process.exit(1);
}

const replaced =
  tex.slice(0, startIdx) +
  block.slice(0, mathStart) +
  newProof +
  block.slice(mathEnd + '\\end{math}'.length) +
  tex.slice(endIdx);

fs.writeFileSync(texPath, replaced);
console.log('145 proof block replaced; mid lines inserted');
