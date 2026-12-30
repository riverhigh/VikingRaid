import { Crown, RotateCcw, ShieldAlert } from 'lucide-react';
import { HEIR_POOL, HeirOption, HudSnapshot } from '../game/types';

interface DeathModalProps {
  hud: HudSnapshot;
  onRansom: () => void;
  onBreakOut: () => void;
  onChooseHeir: (heir: HeirOption) => void;
}

export function DeathModal({ hud, onRansom, onBreakOut, onChooseHeir }: DeathModalProps) {
  const canPay = hud.gold >= hud.ransomCost && hud.ransomCost > 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(8, 10, 14, 0.84)' }}
    >
      <div
        className="w-full max-w-2xl max-h-[92dvh] overflow-y-auto viking-scroll rounded-xl border border-amber-400/25 p-4 sm:p-5 text-[#f2ede4] shadow-2xl"
        style={{ backgroundColor: 'rgba(18, 22, 28, 0.98)' }}
      >
        <div className="flex items-center gap-3 mb-2">
          {hud.diedOfOldAge ? (
            <Crown className="w-6 h-6 text-amber-400 shrink-0" />
          ) : (
            <ShieldAlert className="w-6 h-6 text-red-400 shrink-0" />
          )}
          <h2 className="font-display text-2xl tracking-wide">
            {hud.diedOfOldAge ? 'A Full Life Lived' : 'Struck Down'}
          </h2>
        </div>
        <p className="text-sm text-stone-400 mb-5">
          {hud.diedOfOldAge
            ? `${hud.leaderName} passed peacefully at age ${hud.age}. Choose an heir to inherit everything at age 16.`
            : `${hud.leaderName} (Age ${hud.age}) fell to ${hud.deathCause || 'danger'}. Your farm, coins, and lands remain safe.`}
        </p>

        {!hud.diedOfOldAge && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
            <button
              onClick={onBreakOut}
              className="py-3 px-4 rounded border border-white/15 hover:bg-white/10 text-left transition-colors cursor-pointer flex items-center gap-2.5"
              style={{ backgroundColor: 'rgba(255,255,255,0.04)' }}
            >
              <RotateCcw className="w-4 h-4 text-amber-300 shrink-0" />
              <div>
                <div className="text-sm font-semibold text-stone-100">Wake at Skagen</div>
                <div className="text-xs text-stone-400 mt-0.5">Keep your grind &amp; coins</div>
              </div>
            </button>

            <button
              onClick={onRansom}
              disabled={!canPay}
              className={`py-3 px-4 rounded border text-left transition-colors cursor-pointer ${
                canPay
                  ? 'border-amber-400/40 hover:bg-amber-400/15'
                  : 'border-white/10 opacity-50 cursor-not-allowed'
              }`}
              style={{ backgroundColor: 'rgba(255,255,255,0.04)' }}
            >
              <div className="text-sm font-semibold text-amber-300 tabular-nums">
                Full Heal · {hud.ransomCost}g
              </div>
              <div className="text-xs text-stone-400 mt-0.5">Recover at full health</div>
            </button>
          </div>
        )}

        <div className="border-t border-white/10 pt-4">
          <div className="flex items-center gap-2 text-xs font-medium text-amber-300 mb-3">
            <Crown className="w-4 h-4" />
            <span>Pass farm, ships &amp; lands to an heir (starts fresh at Age 16)</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {HEIR_POOL.map((heir) => (
              <button
                key={heir.id}
                onClick={() => onChooseHeir(heir)}
                className="p-3 rounded border border-white/10 hover:border-amber-400/50 hover:bg-white/5 text-left transition-colors cursor-pointer"
              >
                <div className="text-xs font-semibold text-stone-100">{heir.name}</div>
                <div className="text-[11px] text-stone-400 mt-0.5">{heir.trait}</div>
                <div className="text-[11px] text-amber-300 font-medium mt-1.5">{heir.bonus}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
