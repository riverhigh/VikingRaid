import { useState } from 'react';
import { Award, CheckCircle2, Coins, Compass, Lock, ScrollText, Shield, X } from 'lucide-react';
import {
  EARL_TASKS,
  FATHER_LETTER_SECRET_REVEAL_REP,
  HudSnapshot,
  REPUTATION_GAIN_MULT,
  TASK_BOARD_POOL,
  TASK_BOARD_UNLOCK_REPUTATION,
  TASK_BOARD_WAVE_SIZE,
  TaskBoardEntry,
} from '../game/types';
import { CoinDisplay } from './CoinDisplay';

interface TaskBoardModalProps {
  hud: HudSnapshot;
  onCompleteTask: (taskId: string) => void;
  onClose: () => void;
}

function getProgress(hud: HudSnapshot, task: TaskBoardEntry): number {
  const inv = hud.inventory;
  switch (task.kind) {
    case 'wood':
      return inv.wood;
    case 'ore':
      return inv.ore;
    case 'fish':
      return inv.fish;
    case 'crops':
      return inv.crops;
    case 'hides':
      return inv.hides;
    case 'meat':
      return inv.meat;
    case 'exotic_spice':
      return hud.exoticSpices ?? 0;
    case 'sky_ingot':
      return hud.exoticIngots ?? 0;
    case 'rare_fish': {
      const bySp = inv.fishBySpecies ?? {};
      return (bySp.char ?? 0) + (bySp.pike ?? 0) + (bySp.sturgeon ?? 0) + (bySp.moonfin ?? 0);
    }
    case 'hunts':
      return hud.huntsWon;
  }
}

export function TaskBoardModal({ hud, onCompleteTask, onClose }: TaskBoardModalProps) {
  const [tab, setTab] = useState<'contracts' | 'reputation'>('contracts');
  const curRep = Math.round(hud.reputation ?? 0);
  const isLocked = curRep < TASK_BOARD_UNLOCK_REPUTATION;
  const boardPct = Math.max(0, Math.min(100, Math.round((curRep / TASK_BOARD_UNLOCK_REPUTATION) * 100)));
  const milestonePct = Math.max(0, Math.min(100, (curRep / FATHER_LETTER_SECRET_REVEAL_REP) * 100));
  const nextEarlTask = EARL_TASKS.find((t) => (t.minRep ?? 0) > curRep) ?? null;

  const activeTasks = hud.activeBoardTaskIds
    .map((id) => TASK_BOARD_POOL.find((t) => t.id === id))
    .filter((t): t is TaskBoardEntry => Boolean(t));
  const completedCount = hud.completedBoardTasks?.length ?? 0;
  const totalBatches = Math.ceil(TASK_BOARD_POOL.length / TASK_BOARD_WAVE_SIZE);
  const currentBatch = Math.min(totalBatches, Math.floor(completedCount / TASK_BOARD_WAVE_SIZE) + 1);
  const clearedInBatch = Math.max(0, TASK_BOARD_WAVE_SIZE - activeTasks.length);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-2.5 sm:p-4 pt-[max(0.5rem,env(safe-area-inset-top))] pb-[max(0.5rem,env(safe-area-inset-bottom))] pl-[max(0.5rem,env(safe-area-inset-left))] pr-[max(0.5rem,env(safe-area-inset-right))]">
      <div
        className="w-full max-w-4xl max-h-[92dvh] flex flex-col rounded-xl border border-amber-500/35 shadow-2xl overflow-hidden text-stone-100"
        style={{ backgroundColor: 'rgba(18, 22, 28, 0.96)' }}
      >
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-amber-950/30 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-amber-500/20 border border-amber-400/30 text-amber-300">
              {tab === 'reputation' ? <Shield size={18} /> : isLocked ? <Lock size={18} /> : <ScrollText size={18} />}
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold tracking-wide text-amber-100">
                Harbor Task Board
              </h2>
              <p className="text-[11px] text-stone-400">
                {tab === 'reputation'
                  ? `${curRep.toLocaleString()} Reputation · ${hud.rankInfo.title}`
                  : isLocked
                    ? `Requires ${TASK_BOARD_UNLOCK_REPUTATION} Reputation`
                    : activeTasks.length > 0
                      ? `Batch ${currentBatch}/${totalBatches} · ${clearedInBatch}/${TASK_BOARD_WAVE_SIZE} cleared · ${completedCount}/${TASK_BOARD_POOL.length} total`
                      : `All ${TASK_BOARD_POOL.length} contracts completed`}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-400 hover:text-white hover:bg-white/10 cursor-pointer"
            aria-label="Close task board"
          >
            <X size={18} />
          </button>
        </div>

        {/* Mode Switcher: Contracts | Check Reputation */}
        <div className="grid grid-cols-2 gap-1 p-1.5 border-b border-white/10 bg-black/25 shrink-0">
          <button
            type="button"
            onClick={() => setTab('contracts')}
            className={`flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition ${
              tab === 'contracts'
                ? 'bg-amber-400 text-stone-950'
                : 'text-stone-300 hover:bg-white/10'
            }`}
          >
            <ScrollText size={14} />
            <span>Contracts</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('reputation')}
            className={`flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition ${
              tab === 'reputation'
                ? 'bg-amber-400 text-stone-950'
                : 'text-stone-300 hover:bg-white/10'
            }`}
          >
            <Award size={14} />
            <span>Check Reputation</span>
          </button>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto viking-scroll p-3 sm:p-3.5 space-y-2.5">
          {tab === 'reputation' ? (
            <div className="space-y-3">
              <div className="rounded-lg border border-amber-400/35 bg-amber-950/20 p-4 text-center space-y-1.5">
                <div className="text-[11px] font-semibold uppercase tracking-widest text-amber-300/90">
                  Current Reputation
                </div>
                <div className="text-3xl font-bold text-amber-100 tabular-nums">
                  {curRep.toLocaleString()}
                </div>
                <div className="text-xs text-stone-300">
                  Standing: <strong className="text-stone-100">{hud.rankInfo.title}</strong> · Gain rate{' '}
                  <span className="tabular-nums text-amber-200">×{REPUTATION_GAIN_MULT}</span>
                </div>
              </div>

              {/* Next Earl Task Unlock */}
              <div className="rounded-lg border border-white/12 bg-white/[0.03] p-3 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-stone-200">Next Earl&apos;s Task Unlock</span>
                  <span className="tabular-nums font-semibold text-sky-300">
                    {nextEarlTask ? `${(nextEarlTask.minRep ?? 0).toLocaleString()} Rep` : 'All Unlocked'}
                  </span>
                </div>
                {nextEarlTask ? (
                  <>
                    <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full bg-sky-400 transition-all"
                        style={{
                          width: `${Math.max(0, Math.min(100, (curRep / Math.max(1, nextEarlTask.minRep ?? 1)) * 100))}%`,
                        }}
                      />
                    </div>
                    <p className="text-[11px] text-stone-400">
                      <strong className="text-stone-200">{nextEarlTask.title}</strong> —{' '}
                      {Math.max(0, (nextEarlTask.minRep ?? 0) - curRep).toLocaleString()} more Rep needed
                    </p>
                  </>
                ) : (
                  <p className="text-[11px] text-emerald-300">Every commission threshold has been unlocked.</p>
                )}
              </div>

              {/* 500,000 Reputation Milestone (neutral label — no spoiler) */}
              <div className="rounded-lg border border-white/12 bg-white/[0.03] p-3 space-y-2">
                <div className="flex items-center justify-between text-xs tabular-nums">
                  <span className="font-semibold text-stone-200">High Renown Milestone</span>
                  <span className="font-semibold text-amber-300">
                    {curRep.toLocaleString()} / {FATHER_LETTER_SECRET_REVEAL_REP.toLocaleString()}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full bg-amber-400 transition-all"
                    style={{ width: `${milestonePct}%` }}
                  />
                </div>
                <p className="text-[11px] text-stone-400">
                  {curRep >= FATHER_LETTER_SECRET_REVEAL_REP
                    ? 'Milestone reached! Check your Journal for new developments.'
                    : `${(FATHER_LETTER_SECRET_REVEAL_REP - curRep).toLocaleString()} Reputation remaining to reach this tier.`}
                </p>
              </div>

              {/* Recent Reputation Log */}
              <div className="rounded-lg border border-white/12 bg-black/25 p-3 space-y-1.5">
                <div className="text-[10.5px] font-semibold uppercase tracking-wide text-stone-400">
                  Recent Reputation Log
                </div>
                {(hud.reputationLog ?? []).length === 0 ? (
                  <p className="text-xs text-stone-500">
                    Earn Reputation through raids, defense, contracts, exotic trades, and village requests.
                  </p>
                ) : (
                  <div className="divide-y divide-white/8">
                    {hud.reputationLog.slice(0, 8).map((entry, idx) => (
                      <div
                        key={`${entry.day}-${entry.source}-${idx}`}
                        className="flex items-center justify-between gap-2 py-1.5 text-[11px] tabular-nums text-stone-300"
                      >
                        <span className="truncate">{entry.source}</span>
                        <span className="shrink-0 text-emerald-300 font-semibold">
                          +{entry.amount.toLocaleString()}{' '}
                          <span className="text-stone-500 font-normal">· D{entry.day}</span>
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : isLocked ? (
            <div className="rounded-lg border border-amber-500/35 bg-amber-950/20 p-6 text-center space-y-3">
              <div className="mx-auto w-12 h-12 rounded-full bg-amber-500/15 border border-amber-400/40 flex items-center justify-center text-amber-300">
                <Lock size={22} />
              </div>
              <div>
                <h3 className="text-base font-bold text-amber-200">Requires 500 Reputation</h3>
                <p className="text-xs text-stone-300 mt-1 max-w-xs mx-auto leading-relaxed">
                  Harbor captains only post contracts for trusted Norsemen. Earn Reputation through hunting, raids, village requests, and trade.
                </p>
              </div>
              <div className="max-w-xs mx-auto pt-1">
                <div className="flex justify-between text-[11px] text-stone-300 mb-1 tabular-nums">
                  <span>Current Reputation</span>
                  <strong className="text-amber-300">
                    {curRep.toLocaleString()} / {TASK_BOARD_UNLOCK_REPUTATION}
                  </strong>
                </div>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full bg-amber-400 transition-all"
                    style={{ width: `${boardPct}%` }}
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={() => setTab('reputation')}
                className="px-4 py-2 rounded-lg bg-amber-400/20 hover:bg-amber-400/30 border border-amber-400/40 text-xs font-semibold text-amber-200 cursor-pointer"
              >
                View Full Reputation Details
              </button>
            </div>
          ) : activeTasks.length === 0 ? (
            <div className="rounded-lg border border-emerald-500/30 bg-emerald-950/25 p-5 text-center space-y-1">
              <CheckCircle2 className="mx-auto text-emerald-400" size={26} />
              <p className="text-sm font-semibold text-emerald-200">
                All posted harbor contracts completed!
              </p>
              <p className="text-xs text-stone-400">
                Check back after voyages and raids for new trade requests.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 min-[560px]:grid-cols-2 gap-2.5">
            {activeTasks.map((task) => {
              const have = getProgress(hud, task);
              const ready = have >= task.target;
              const pct = Math.min(100, Math.round((have / task.target) * 100));
              return (
                <div
                  key={task.id}
                  className={`rounded-lg border p-3 transition-colors ${
                    ready
                      ? 'border-emerald-400/50 bg-emerald-950/20'
                      : task.crossTown
                        ? 'border-sky-400/30 bg-sky-950/15'
                        : 'border-white/12 bg-white/[0.03]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-sm font-semibold text-stone-100">{task.title}</span>
                        {task.crossTown && (
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-sky-500/20 text-sky-200 border border-sky-400/30">
                            <Compass size={10} /> Cross-Town
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-stone-400 mt-0.5">
                        {task.poster} · {task.origin}
                      </div>
                    </div>
                    <div className="flex flex-col items-end shrink-0 text-[11px] font-semibold">
                      <span className="inline-flex items-center gap-1 text-amber-300 tabular-nums">
                        <Coins size={12} /> {task.rewardGold}g
                      </span>
                      <span className="inline-flex items-center gap-1 text-sky-300 tabular-nums">
                        <Award size={11} /> +{task.rewardRep} Rep
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-stone-300 mt-1.5 leading-snug">{task.description}</p>

                  <div className="mt-2.5 flex items-center gap-3">
                    <div className="flex-1">
                      <div className="flex justify-between text-[10.5px] text-stone-400 mb-1 tabular-nums">
                        <span>Progress</span>
                        <span className={ready ? 'text-emerald-300 font-semibold' : ''}>
                          {Math.min(have, task.target)} / {task.target}
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            ready ? 'bg-emerald-400' : task.crossTown ? 'bg-sky-400' : 'bg-amber-400'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={!ready}
                      onClick={() => onCompleteTask(task.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 cursor-pointer transition ${
                        ready
                          ? 'bg-emerald-500 hover:bg-emerald-400 text-stone-950 shadow'
                          : 'bg-white/10 text-stone-500 cursor-not-allowed'
                      }`}
                    >
                      {ready ? 'Turn In' : 'Need Items'}
                    </button>
                  </div>
                </div>
              );
            })}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between px-4 py-2 border-t border-white/10 bg-black/30 text-[11px] text-stone-400 shrink-0">
          <span className="inline-flex items-center gap-1.5">Purse: <CoinDisplay gold={hud.gold} silver={hud.silver} size="xs" /></span>
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1 rounded-md border border-white/15 text-stone-200 hover:bg-white/10 cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
