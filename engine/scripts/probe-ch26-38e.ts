/**
 * Confirm braced-subscript capture vs renamed vars.
 */
import { just } from './ch26-lab';

function hop(label: string, a: string, b: string) {
  console.log(`${label}: ${just(38, a, b, null) ?? 'FAIL'}`);
}

console.log('=== conn-196 naming ===');
hop('i j', ',i \\Pu, j \\Pu, i \\Pc j,', ',i \\Pu, j \\Pu, i \\Ps j,');
hop('r1 r2', ',r_1 \\Pu, r_2 \\Pu, r_1 \\Pc r_2,', ',r_1 \\Pu, r_2 \\Pu, r_1 \\Ps r_2,');
hop('r1 r10brace', ',r_1 \\Pu, r_{10} \\Pu, r_1 \\Pc r_{10},', ',r_1 \\Pu, r_{10} \\Pu, r_1 \\Ps r_{10},');
hop('r1 r10plain', ',r_1 \\Pu, r_10 \\Pu, r_1 \\Pc r_10,', ',r_1 \\Pu, r_10 \\Pu, r_1 \\Ps r_10,');
hop('r s', ',r \\Pu, s \\Pu, r \\Pc s,', ',r \\Pu, s \\Pu, r \\Ps s,');
hop('r1 s1', ',r_1 \\Pu, s_1 \\Pu, r_1 \\Pc s_1,', ',r_1 \\Pu, s_1 \\Pu, r_1 \\Ps s_1,');
hop('u1 u10brace', ',u_1 \\Pu, u_{10} \\Pu, u_1 \\Pc u_{10},', ',u_1 \\Pu, u_{10} \\Pu, u_1 \\Ps u_{10},');
hop('a a0', ',a \\Pu, a_0 \\Pu, a \\Pc a_0,', ',a \\Pu, a_0 \\Pu, a \\Ps a_0,');
hop('r1 t1', ',r_1 \\Pu, t_1 \\Pu, r_1 \\Pc t_1,', ',r_1 \\Pu, t_1 \\Pu, r_1 \\Ps t_1,');

console.log('\n=== f-cpo-5 naming ===');
hop('r1 r2', ',r_1 \\Ps r_2, Cpo(r_1),', ',r_1 \\Ps r_2, Cpo(r_2),');
hop('r1 r10brace', ',r_1 \\Ps r_{10}, Cpo(r_1),', ',r_1 \\Ps r_{10}, Cpo(r_{10}),');
hop('r1 s1', ',r_1 \\Ps s_1, Cpo(r_1),', ',r_1 \\Ps s_1, Cpo(s_1),');
hop('r1 t1', ',r_1 \\Ps t_1, Cpo(r_1),', ',r_1 \\Ps t_1, Cpo(t_1),');

console.log('\n=== ops-rel-5 with braces ===');
hop('r1 n1', ',r_1 \\Pu, r_1 \\Oc n_1,', ',r_1 \\Oc n_1, n_1 \\Pu,');
hop('r1 n10brace', ',r_1 \\Pu, r_1 \\Oc n_{10},', ',r_1 \\Oc n_{10}, n_{10} \\Pu,');

console.log('\n=== conn-202 with braces ===');
hop('r1 n1', ',r_1 \\Pc r_2, r_1 \\Oc n_1,', ',r_1 \\Oc n_1, n_1 \\Pc r_2,');
hop('r1 nPc', ',r_1 \\nPc r_2, r_1 \\Oc n_1,', ',r_1 \\Oc n_1, n_1 \\nPc r_2,');

// Is there nPc transfer via Pe-style or other?
console.log('\n=== search transfer nPc along Oc via ops ===');
hop('ops nPc?', ',r_1 \\nPc r_2, r_1 \\Oc n_1,', ',r_1 \\Oc n_1, n_1 \\nPc r_2,');
hop('via nPs first', ',r_1 \\nPs r_2, r_1 \\Oc n_1,', ',r_1 \\Oc n_1, n_1 \\nPs r_2,'); // ops-rel-8

// For 13->14: r1 nPc r2 -> n1 nPc r2 with r1 Oc n1
// Path: add nPs, transfer nPs via ops-8, convert nPs to nPc via 197?
hop('197 nPs->nPc', ',i \\Pu, j \\Pu, i \\nPs j,', ',i \\Pu, j \\Pu, i \\nPc j,');
hop('197 nPc->nPs', ',i \\Pu, j \\Pu, i \\nPc j,', ',i \\Pu, j \\Pu, i \\nPs j,');
