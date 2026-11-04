/**
 * Mid paths for remaining 145 fails 5..18
 */
import { just, ensure, checkPath, stepsFor, fingerprint } from './ch19-lab';

const r = String.raw;
const s = stepsFor(145, 'flat');

function tryPath(label: string, path: string[]) {
  console.log('\n' + label);
  const failAt = checkPath(145, path.map(ensure), null, true);
  console.log(failAt < 0 ? 'OK' : `broke at ${failAt}`);
  if (failAt < 0) {
    const last = ensure(path[path.length - 1]!);
    const target = ensure(s[Number(label.split('->')[1]?.split(' ')[0] ?? -1)] ?? last);
    // no-op
  }
}

// 5->6: add Op on i1/j1 from Os? or create-prev on copy
console.log('S5', ensure(s[5]!));
console.log('S6', ensure(s[6]!));
console.log('direct 5->6', just(145, s[5]!, s[6]!));

const p56 = [
  s[5]!,
  r`,i \Oc i_1, i_1 \Op, i_1 \Os, j \Oc j_1, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  s[6]!,
];
tryPath('5->6', p56);

// Maybe Op via create-next-prev on Os node?
const p56b = [
  s[5]!,
  r`,i \Oc i_1, i_1 \Os, i_1 \Op, j \Oc j_1, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, i_1 \Op, i_1 \Os, j \Oc j_1, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, i_1 \Op, i_1 \Os, j \Oc j_1, j_1 \Os, j_1 \Op, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  s[6]!,
];
tryPath('5->6b', p56b);

// 6->7: bubble Os right, rearrange Op
console.log('\nS7', ensure(s[7]!));
console.log('direct 6->7', just(145, s[6]!, s[7]!));

const p67 = [
  s[6]!,
  // move i1 Os right past stuff
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i_1 \Os, j_1 \Op, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, j_1 \Op, i_1 \Os, j_1 \Os, i \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  r`,i \Oc i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i_1 \Os, j_1 \Os, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op,`,
  s[7]!,
];
tryPath('6->7', p67);

// 7->8: add Ps via create-copy / copy-identical
console.log('\ndirect 7->8', just(145, s[7]!, s[8]!));
const p78 = [
  s[7]!,
  r`,i \Oc i_1, i \Ps i_1, j \Oc j_1, i_1 \Op, i \Op, j_1 \Op, j \Op, i \nPu, j \nPu, i \On, j \On, i \Pne j, i \Op, j \Op, i_1 \Os, j_1 \Os,`,
  s[8]!,
];
tryPath('7->8', p78);
