import { useState } from 'react';
import { Beer, Droplets, Flame, Heart, Utensils, X } from 'lucide-react';
import {
  formatMoney,
  getTotalSilver,
  HudSnapshot,
  TAVERN_DINE_MENU,
  TavernDineItemId,
} from '../game/types';
import { CoinDisplay } from './CoinDisplay';

interface TavernMenuModalProps {
  hud: HudSnapshot;
  onOrder: (itemId: TavernDineItemId) => void;
  onOpenLedger: () => void;
  onExitTavern: () => void;
  onClose: () => void;
}

export function TavernMenuModal({
  hud,
  onOrder,
  onOpenLedger,
  onExitTavern,
  onClose,
}: TavernMenuModalProps) {
  const [tab, setTab] = useState<'all' | 'drink' | 'meal'>('all');
  const totalSilver = getTotalSilver(hud);
  const items = tab === 'all' ? TAVERN_DINE_MENU : TAVERN_DINE_MENU.filter((i) => i.category === tab);

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center p-3 sm:p-4"
      style={{ backgroundColor: 'rgba(6, 9, 14, 0.72)' }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[88vh] flex flex-col rounded-xl border border-amber-400/35 shadow-2xl overflow-hidden text-stone-100"
        style={{ backgroundColor: 'rgba(20, 14, 11, 0.96)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 px-4 py-3.5 border-b border-amber-400/20 bg-amber-500/[0.06]">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <Beer className="w-5 h-5 text-amber-300 shrink-0" />
              <h2 className="font-display text-lg font-bold text-amber-200 truncate">
                Mead Hall Tavern
              </h2>
            </div>
            <p className="text-[11px] text-amber-100/75 mt-0.5">
              Dine-in only — ale, mead &amp; hearth meals are served hot at the bar and tables.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close tavern menu"
            className="p-1.5 rounded-lg hover:bg-white/10 text-stone-400 hover:text-stone-100 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Vital Stats + Purse */}
        <div className="px-4 py-2.5 border-b border-white/10 bg-black/25 space-y-2">
          <div className="flex items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 tabular-nums text-[11px]">
              <span className="flex items-center gap-1 text-rose-300">
                <Heart className="w-3.5 h-3.5" /> {hud.hp}/{hud.maxHp}
              </span>
              <span className="flex items-center gap-1 text-amber-300">
                <Utensils className="w-3.5 h-3.5" /> {hud.hunger}%
              </span>
              <span className="flex items-center gap-1 text-sky-300">
                <Droplets className="w-3.5 h-3.5" /> {hud.thirst}%
              </span>
              {hud.vigorTimer > 0 && (
                <span className="flex items-center gap-1 text-emerald-300">
                  <Flame className="w-3.5 h-3.5" /> {hud.vigorTimer}s
                </span>
              )}
            </div>
            <CoinDisplay gold={hud.gold} silver={hud.silver} size="xs" />
          </div>
          <div className="flex items-center gap-1.5">
            {([
              ['all', 'All Fare'],
              ['drink', 'Ale & Mead'],
              ['meal', 'Hot Meals'],
            ] as const).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`px-2.5 py-1 rounded text-[11px] font-semibold cursor-pointer transition-colors ${
                  tab === id
                    ? 'bg-amber-400 text-stone-950'
                    : 'bg-white/5 text-stone-300 hover:bg-white/10'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Dine-in Menu */}
        <div className="flex-1 overflow-y-auto px-4 py-2 divide-y divide-white/8">
          {items.map((item) => {
            const canAfford = totalSilver >= item.priceSilver;
            const isDrink = item.category === 'drink';
            return (
              <div key={item.id} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    {isDrink ? (
                      <Beer className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    ) : (
                      <Utensils className="w-3.5 h-3.5 text-orange-300 shrink-0" />
                    )}
                    <span className="text-sm font-semibold text-stone-100 truncate">
                      {item.name}
                    </span>
                  </div>
                  <p className="text-[11px] text-stone-400 mt-0.5 leading-snug">
                    {item.description}
                  </p>
                  <div className="text-[10.5px] text-emerald-300/90 mt-1 tabular-nums">
                    +{item.hungerRestore} Food · +{item.thirstRestore} Drink · +{item.hpRestore} HP · +{item.staminaRestore} Stam
                    {item.vigorSeconds > 0 ? ` · ${item.vigorSeconds}s Vigor` : ''}
                  </div>
                </div>
                <button
                  type="button"
                  disabled={!canAfford}
                  onClick={() => onOrder(item.id)}
                  className={`px-3 py-2 rounded-lg text-xs font-bold tabular-nums whitespace-nowrap shrink-0 cursor-pointer ${
                    canAfford
                      ? isDrink
                        ? 'bg-amber-400 text-stone-950 hover:bg-amber-300'
                        : 'bg-orange-400 text-stone-950 hover:bg-orange-300'
                      : 'bg-white/5 text-stone-500 cursor-not-allowed'
                  }`}
                >
                  {isDrink ? 'Drink' : 'Eat'} · {formatMoney(item.priceSilver)}
                </button>
              </div>
            );
          })}
        </div>

        {/* Footer actions */}
        <div className="flex items-center justify-between gap-2 px-4 py-3 border-t border-white/10 bg-black/30">
          <button
            type="button"
            onClick={onOpenLedger}
            className="px-3 py-1.5 rounded border border-amber-400/35 text-amber-200 hover:bg-amber-400/10 text-xs font-semibold cursor-pointer whitespace-nowrap"
          >
            {hud.ownsTavern ? 'Manage Ledger & Inn' : 'Buy Tavern'}
          </button>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onExitTavern}
              className="px-3 py-1.5 rounded border border-white/15 text-stone-300 hover:bg-white/10 text-xs font-semibold cursor-pointer whitespace-nowrap"
            >
              Step Outside
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 rounded bg-white/10 hover:bg-white/15 text-stone-100 text-xs font-semibold cursor-pointer"
            >
              Stay Inside
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
