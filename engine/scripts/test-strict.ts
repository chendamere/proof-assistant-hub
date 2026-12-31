/**
 * Checks for the strict proof checker.
 * Usage: npx tsx engine/scripts/test-strict.ts
 */
import assert from 'assert';
import { justify } from '../src/strict/chain';
import { checkProof, obligations } from '../src/strict/proof';

const r = (id: string, leftSide: string, rightSide: string) => ({ id, leftSide, rightSide });
const swap = r('swap', ',i \\On, j \\On,', ',j \\On, i \\On,');
const create = r('create', ',', ',\\Ot m, m \\Os,');
const dist = r('dist', ',\\Brs{,}{,}, \\Tc c,', ',\\Brs{,\\Tc c,}{,\\Tc c,},');
const push = r('push', ',m \\Os, \\Blb{i \\Pe j}{,}{,},', ',\\Blb{i \\Pe j}{,m \\Os,}{,m \\Os,},');
const def = r('def', ',i \\Pu,', ',\\Bb{i \\Pu}{,}{,\\Or,},');
const ok = (a: string, b: string, rules: ReturnType<typeof r>[]) => justify(a, b, rules, 500).ok;

// One rule, either direction, in context.
assert(ok(',k \\Os, a \\On, b \\On,', ',k \\Os, b \\On, a \\On,', [swap]));
assert(ok(',b \\On, a \\On,', ',a \\On, b \\On,', [swap]));
// The rewritten part must stay in place.
assert(!ok(',a \\On, b \\On, k \\Os,', ',k \\Os, b \\On, a \\On,', [swap]));
// Distinct rule operands stay distinct.
assert(!ok(',a \\On, a \\On, k \\Os,', ',a \\On, k \\Os, a \\On,', [swap]));
assert(!ok(',i \\Ps j, i \\Pu,', ',i \\Pu, i \\Ps j,', [r('s', ',i \\Ps j, m \\Pu,', ',m \\Pu, i \\Ps j,')]));
// No naming conflicts.
assert(ok(',a \\On,', ',a \\On, \\Ot t, t \\Os,', [create]));
assert(!ok(',a \\On,', ',a \\On, \\Ot a, a \\Os,', [create]));
// Half branches.
assert(ok(',\\Bb{a \\Pu}{,x \\Os,}{,}, y \\On,', ',\\Bb{a \\Pu}{,x \\Os, y \\On,}{,y \\On,},', [dist]));
assert(ok(',x \\Os, \\Bb{a \\Pe b}{,\\Tc c,}{,},', ',\\Bb{a \\Pe b}{,x \\Os, \\Tc c,}{,x \\Os,},', [push]));
// A multi-step change needs every link.
const two = justify(',a \\Pu, b \\Pu,', ',\\Bb{a \\Pu}{,}{,\\Or,}, \\Bb{b \\Pu}{,}{,\\Or,},', [def]);
assert(two.ok && two.steps.length === 2 && two.steps.every((s) => s.ruleId === 'def'));
assert(!ok(',a \\Pu, b \\Pu,', ',\\Bb{a \\Pu}{,}{,\\Or,}, \\Bb{b \\Pu}{,}{,\\Or,},', []));
// Former shortcut patterns are rejected without rules.
assert(!ok(',\\Bb{i \\Pu}{,j \\On,}{,j \\Op,},', ',j \\On,', []));
assert(!ok(',i \\On, \\Bb{i \\Pu}{,\\Tc c_1,}{,\\Tc c_2,},', ',\\Bb{i \\Pu}{,i \\On, \\Tc c_1,}{,i \\On, \\Tc c_2,},', []));
assert(!ok(',i \\Pe j, \\Tc c,', ',\\Tc c,', []));
assert(!ok(',\\Tc c_1, \\Tc c_2,', ',\\Tc c_2, \\Tc c_1,', []));
assert(!ok(',<1>,', ',\\Or,', [swap]));

// Whole proofs.
const stmt = ', a \\On, b \\On, ⟺ , b \\On, a \\On,';
const steps = [',a \\On,b \\On,', ',b \\On,a \\On,'];
assert(checkProof(obligations(stmt, steps, undefined, []), [swap], new Set()).complete);
assert(!checkProof(obligations(stmt, steps, undefined, []), [swap], new Set(['swap'])).complete);
assert(!checkProof(obligations(', a \\On, b \\On, ⟺ , \\Or,', steps, undefined, []), [swap], new Set(), 200).complete);
assert(!checkProof(obligations(stmt, [], undefined, []), [swap], new Set()).complete);
console.log('strict checker: all checks passed');
