/** Deterministic gameplay checks for HALLWAY session logic. */

import type { ChartNote, LaneId, PregeneratedChart } from '../src/chart/generate.ts'
import {
  createSession,
  pressKey,
  pressLane,
  resetSession,
  snapshot,
  tickSession,
} from '../src/game/session.ts'

interface CheckResult {
  name: string
  ok: boolean
  detail: string
}

const results: CheckResult[] = []

function check(name: string, ok: boolean, detail: string): void {
  results.push({ name, ok, detail })
  const mark = ok ? 'PASS' : 'FAIL'
  console.log(`${mark}  ${name}  ${detail}`)
}

function makeChart(notes: Array<{ time: number; lane: LaneId }>, songLength: number): PregeneratedChart {
  const chartNotes: ChartNote[] = notes.map((note, index) => ({
    index,
    time: note.time,
    lane: note.lane,
    strength: 1,
    energy: 1,
  }))
  return {
    songLength,
    estimatedBpm: 120,
    noteCount: chartNotes.length,
    beatOffset: 0,
    notes: chartNotes,
    fight: chartNotes.map((note) => ({
      noteIndex: note.index,
      time: note.time,
      lane: note.lane,
      side: note.lane === 'D' || note.lane === 'F' ? 'left' : 'right',
      strike: note.lane === 'D' || note.lane === 'K' ? 'low' : 'high',
      spawnTime: Math.max(0, note.time - 1.55),
      approachTime: Math.max(0, note.time - 1.2),
      strikeWindowStart: Math.max(0, note.time - 0.1),
      strikeWindowEnd: note.time + 0.1,
    })),
  }
}

function run(): void {
  {
    const session = createSession(makeChart([{ time: 1, lane: 'D' }, { time: 2, lane: 'F' }], 3))
    const judgment = pressLane(session, 'D', 1.0)
    const snap = snapshot(session)
    check(
      'hit',
      judgment === 'hit' && snap.hits === 1 && snap.combo === 1 && snap.hp === snap.maxHp && snap.outcome === 'playing',
      `judgment=${judgment} hits=${snap.hits} combo=${snap.combo} hp=${snap.hp}`,
    )
  }

  {
    const session = createSession(makeChart([{ time: 1, lane: 'J' }], 3))
    tickSession(session, 1.2)
    const snap = snapshot(session)
    check(
      'miss damage',
      snap.misses === 1 && snap.combo === 0 && snap.hp === snap.maxHp - session.config.missDamage && snap.outcome === 'playing',
      `misses=${snap.misses} hp=${snap.hp} combo=${snap.combo}`,
    )
  }

  {
    const session = createSession(makeChart([{ time: 1, lane: 'K' }], 3))
    const judgment = pressLane(session, 'D', 1.0)
    const snap = snapshot(session)
    check(
      'wrong key damage',
      judgment === 'wrong' && snap.wrongs === 1 && snap.hp === snap.maxHp - session.config.wrongDamage,
      `judgment=${judgment} wrongs=${snap.wrongs} hp=${snap.hp}`,
    )
  }

  {
    const session = createSession(makeChart([
      { time: 0.4, lane: 'D' },
      { time: 0.8, lane: 'F' },
      { time: 1.2, lane: 'J' },
      { time: 1.6, lane: 'K' },
      { time: 2.0, lane: 'D' },
      { time: 2.4, lane: 'F' },
    ], 4))
    tickSession(session, 3)
    const snap = snapshot(session)
    check(
      'KO',
      snap.outcome === 'ko' && snap.hp === 0 && snap.misses >= 5,
      `outcome=${snap.outcome} hp=${snap.hp} misses=${snap.misses}`,
    )

    resetSession(session)
    const restarted = snapshot(session)
    check(
      'KO restart',
      restarted.outcome === 'playing' && restarted.hp === restarted.maxHp && restarted.hits === 0 && restarted.misses === 0 && restarted.combo === 0,
      `outcome=${restarted.outcome} hp=${restarted.hp} hits=${restarted.hits} misses=${restarted.misses}`,
    )
  }

  {
    const session = createSession(makeChart([
      { time: 0.5, lane: 'D' },
      { time: 1.0, lane: 'F' },
    ], 1.4))
    pressKey(session, 'd', 0.5)
    pressKey(session, 'F', 1.0)
    tickSession(session, 1.4)
    const snap = snapshot(session)
    check(
      'song-end victory',
      snap.outcome === 'won' && snap.hp === snap.maxHp && snap.hits === 2 && snap.progress === 1,
      `outcome=${snap.outcome} hp=${snap.hp} hits=${snap.hits} progress=${snap.progress}`,
    )
  }

  {
    const session = createSession(makeChart([{ time: 0.5, lane: 'J' }], 1.0))
    pressLane(session, 'J', 0.52)
    tickSession(session, 0.7)
    const mid = snapshot(session)
    tickSession(session, 1.0)
    const end = snapshot(session)
    check(
      'progress and combo',
      mid.combo === 1 && mid.progress > 0 && mid.progress < 1 && end.outcome === 'won',
      `midProgress=${mid.progress.toFixed(3)} combo=${mid.combo} end=${end.outcome}`,
    )
  }

  {
    const session = createSession(makeChart([{ time: 1, lane: 'D' }], 2))
    pressLane(session, 'D', 0.7)
    const early = snapshot(session)
    check(
      'early press is a wrong',
      early.lastJudgment === 'wrong' && early.hp < early.maxHp && early.hits === 0,
      `hp=${early.hp} hits=${early.hits} judgment=${early.lastJudgment}`,
    )
  }

  {
    const easy = createSession(makeChart([{ time: 1, lane: 'D' }], 2), {
      timingWindow: 0.16,
      maxHp: 130,
      missDamage: 10,
      wrongDamage: 10,
    })
    const easyHit = pressLane(easy, 'D', 1.15)
    const easySnap = snapshot(easy)
    check(
      'easy window and health',
      easyHit === 'hit' && easySnap.maxHp === 130 && easySnap.hp === 130,
      `judgment=${easyHit} hp=${easySnap.hp}/${easySnap.maxHp}`,
    )

    const hard = createSession(makeChart([{ time: 1, lane: 'F' }], 2), {
      timingWindow: 0.065,
      maxHp: 75,
      missDamage: 25,
      wrongDamage: 25,
    })
    tickSession(hard, 1.08)
    const hardSnap = snapshot(hard)
    check(
      'hard window and health',
      hardSnap.maxHp === 75 && hardSnap.misses === 1 && hardSnap.hp === 50,
      `hp=${hardSnap.hp}/${hardSnap.maxHp} misses=${hardSnap.misses}`,
    )
  }

  const failed = results.filter((result) => !result.ok)
  if (failed.length > 0) {
    console.error(`\n${failed.length} check(s) failed`)
    process.exitCode = 1
    return
  }
  console.log(`\nAll ${results.length} session checks passed`)
}

run()
