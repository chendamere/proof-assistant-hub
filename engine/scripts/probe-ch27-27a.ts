import { dumpFails, stepsFor, fingerprint, just, hypFor } from './ch27-lab';
import { matchesDerivedBbTransition } from '../src/inferenceRules/caseFocus';

// Discover whether 27 is induction
try {
  dumpFails(27, 'base');
  dumpFails(27, 'then');
} catch (e) {
  console.log('no induction', (e as Error).message);
  dumpFails(27, 'flat');
}
