import { Award, CheckCircle2, Coins, Compass, Lock, ScrollText, X } from 'lucide-react';
import {
  HudSnapshot,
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
  const isLocked = (hud.reputation ?? 0) < TASK_BOARD_UNLOCK_REPUTATION;
  const repPct = Math.max(0, Math.min(100, Math.round(((hud.reputation ?? 0) / TASK_BOARD_UNLOCK_REPUTATION) * 100)));
  const activeTasks = hud.activeBoardTaskIds
    .map((id) => TASK_BOARD_POOL.find((t) => t.id === id))
    .filter((t): t is TaskBoardEntry => Boolean(t));
  const completedCount = hud.completedBoardTasks?.length ?? 0;
  const totalBatches = Math.ceil(TASK_BOARD_POOL.length / TASK_BOARD_WAVE_SIZE);
  const currentBatch = Math.min(totalBatches, Math.floor(completedCount / TASK_BOARD_WAVE_SIZE) + 1);
  const clearedInBatch = Math.max(0, TASK_BOARD_WAVE_SIZE - activeTasks.length);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 sm:p-5">
      <div
        className="w-full max-w-lg max-h-[86vh] flex flex-col rounded-xl border border-amber-500/35 shadow-2xl overflow-hidden text-stone-100"
        style={{ backgroundColor: 'rgba(18, 22, 28, 0.96)' }}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-amber-950/30">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-amber-500/20 border border-amber-400/30 text-amber-300">
              {isLocked ? <Lock size={18} /> : <ScrollText size={18} />}
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold tracking-wide text-amber-100">
                Harbor Task Board
              </h2>
              <p className="text-[11px] text-stone-400">
                {isLocked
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

        <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-2.5">
          {isLocked ? (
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
                    {Math.round(hud.reputation ?? 0)} / {TASK_BOARD_UNLOCK_REPUTATION}
                  </strong>
                </div>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full bg-amber-400 transition-all"
                    style={{ width: `${repPct}%` }}
                  />
                </div>
              </div>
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
            activeTasks.map((task) => {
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
            })
          )}
        </div>

        <div className="flex items-center justify-between px-4 py-2.5 border-t border-white/10 bg-black/30 text-[11px] text-stone-400">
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
