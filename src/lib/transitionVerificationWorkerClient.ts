/**
 * Client for the transition verification worker. Falls back to the main thread
 * when the worker cannot load.
 */

import type { TransitionVerificationRequest, TransitionVerificationResponse, MatchInfo } from '@/workers/transitionVerificationWorker';
import { justify, setCertificates, type Certificates } from '@engine/strict/chain';

type Rule = { id: string; leftSide: string; rightSide: string };

export type VerifyTransitionParams = { targetLeft: string; targetRight: string; rules: Rule[] };

export interface VerifyTransitionResult {
  matched: boolean;
  matchInfo?: MatchInfo;
  reason?: string;
  diagnosis?: import('@engine/inferenceRules/errorDiagnosis').DiagnosisResult;
}

const WORKER_URL = new URL('../workers/transitionVerificationWorker.ts', import.meta.url);
let worker: Worker | null = null;
let workerFailed = false;
let sentRules: Rule[] | null = null;
let requestId = 0;
const pending = new Map<string, { resolve: (r: VerifyTransitionResult) => void; reject: (e: Error) => void }>();

function drop(err: Error) {
  workerFailed = true;
  worker?.terminate();
  worker = null;
  sentRules = null;
  for (const p of pending.values()) p.reject(err);
  pending.clear();
}

function getWorker(): Worker | null {
  if (workerFailed) return null;
  if (worker) return worker;
  try {
    worker = new Worker(WORKER_URL, { type: 'module' });
  } catch {
    workerFailed = true;
    return null;
  }
  worker.onmessage = (e: MessageEvent<TransitionVerificationResponse>) => {
    const p = pending.get(e.data.id);
    if (!p) return;
    pending.delete(e.data.id);
    p.resolve({ matched: e.data.matched, matchInfo: e.data.matchInfo, reason: e.data.reason ?? e.data.error });
  };
  worker.onerror = (e) => drop(new Error(e.message ?? 'Worker error'));
  return worker;
}

async function onMainThread({ targetLeft, targetRight, rules }: VerifyTransitionParams): Promise<VerifyTransitionResult> {
  await new Promise((r) => setTimeout(r, 0));
  const r = justify(targetLeft, targetRight, rules);
  if (!r.ok) return { matched: false, reason: r.reason };
  const first = r.steps[0];
  return {
    matched: true,
    matchInfo: {
      matchedRuleId: first?.ruleId ?? 'spacing',
      description: first ? undefined : 'Both sides are the same expression',
      ruleLeft: first?.ruleLeft ?? targetLeft,
      ruleRight: first?.ruleRight ?? targetRight,
      inferenceRuleName: r.steps.length > 1 ? `Chain of ${r.steps.length} rule applications` : first ? 'Equivalent Substitution' : 'Spacing',
      chain: r.steps,
    },
  };
}

let certs: Promise<Certificates> | null = null;
let sentCerts = false;
const loadCerts = () =>
  (certs ??= fetch(`${(import.meta.env.BASE_URL || '/').replace(/\/?$/, '/')}proof-chains.json`)
    .then((r) => (r.ok ? r.json() : {}))
    .catch(() => ({}))
    .then((c: Certificates) => {
      setCertificates(c);
      return c;
    }));

export async function verifyTransitionWorker(params: VerifyTransitionParams): Promise<VerifyTransitionResult> {
  const known = await loadCerts();
  const w = getWorker();
  if (!w) return onMainThread(params);
  const id = `tv-${++requestId}`;
  return new Promise<VerifyTransitionResult>((resolve, reject) => {
    pending.set(id, { resolve, reject });
    const req: TransitionVerificationRequest = { id, targetLeft: params.targetLeft, targetRight: params.targetRight };
    if (sentRules !== params.rules) {
      req.rules = params.rules;
      sentRules = params.rules;
    }
    if (!sentCerts) {
      req.certs = known;
      sentCerts = true;
    }
    w.postMessage(req);
  }).catch(() => onMainThread(params));
}
