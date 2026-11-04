import { dumpFails } from './ch27-lab';

for (const [thm, part] of [
  [63, 'base'],
  [63, 'then'],
  [64, 'base'],
  [64, 'then'],
  [65, 'base'],
  [65, 'then'],
  [69, 'base'],
  [69, 'then'],
  [70, 'base'],
  [70, 'then'],
  [70, 'flat'],
] as const) {
  try {
    dumpFails(thm, part);
  } catch (e) {
    console.log(`thm ${thm} ${part} ERROR`, (e as Error).message);
  }
}
