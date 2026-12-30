import { BookOpen, Coins, Crown, Droplets, ScrollText, Sprout } from 'lucide-react';
import {
  FATHER_LETTER_LINES,
  FATHER_LETTER_POSTSCRIPT,
  GOD_SEED_LIFESPAN_MONTHS,
  GOD_SEED_ORIK_SELL_GOLD,
  GOD_SEED_WATERINGS_REQUIRED,
} from '../game/types';

interface FatherChestModalProps {
  onClose: () => void;
}

export function FatherChestModal({ onClose }: FatherChestModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="father-chest-title"
    >
      <div
        className="w-full max-w-2xl max-h-[92dvh] flex flex-col rounded-xl border border-amber-400/45 text-stone-100 shadow-2xl overflow-hidden"
        style={{ backgroundColor: 'rgba(15, 20, 27, 0.98)' }}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-white/10 bg-amber-950/20 flex items-center gap-3 shrink-0">
          <div className="w-10 h-10 rounded-lg border border-amber-400/40 bg-amber-500/15 flex items-center justify-center shrink-0">
            <ScrollText className="w-5 h-5 text-amber-300" />
          </div>
          <div className="min-w-0">
            <h2
              id="father-chest-title"
              className="font-display text-lg font-bold text-amber-200 leading-tight"
            >
              Father&apos;s Chest
            </h2>
            <p className="text-xs text-stone-300">
              Your father left these belongings behind for you.
            </p>
          </div>
        </div>

        {/* Scrollable Contents */}
        <div className="p-5 overflow-y-auto space-y-4">
          {/* Loot items */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div className="p-3 rounded-lg border border-amber-400/35 bg-amber-950/20 flex items-center gap-3">
              <div className="w-9 h-9 rounded-md bg-amber-500/15 border border-amber-400/30 flex items-center justify-center shrink-0">
                <Coins className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <div className="text-sm font-bold text-amber-200 tabular-nums">+100 Gold</div>
                <div className="text-[11px] text-stone-300">Added to your purse</div>
              </div>
            </div>

            <div className="p-3 rounded-lg border border-emerald-400/35 bg-emerald-950/20 flex items-center gap-3">
              <div className="w-9 h-9 rounded-md bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center shrink-0">
                <Sprout className="w-5 h-5 text-emerald-300" />
              </div>
              <div>
                <div className="text-sm font-bold text-emerald-200">1 God-Given Seed</div>
                <div className="text-[11px] text-stone-300">Rare sacred heirloom</div>
              </div>
            </div>
          </div>

          {/* Care guide */}
          <div className="p-3.5 rounded-lg border border-emerald-400/25 bg-emerald-950/15 space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-200">
              <Droplets className="w-4 h-4 text-sky-300 shrink-0" />
              <span>How to Plant the God-Given Seed</span>
            </div>
            <ul className="text-xs text-stone-200 space-y-1 list-disc list-inside leading-relaxed">
              <li>Walk to any empty plot on your farm and choose to plant the God-Given Seed.</li>
              <li>
                Water it <span className="font-semibold text-sky-200">{GOD_SEED_WATERINGS_REQUIRED} times</span> with your bucket so it takes root and begins to grow.
              </li>
              <li>
                Yields once every 28-day month for 1 full year ({GOD_SEED_LIFESPAN_MONTHS} months), granting +15% XP for 3 days per harvest.
              </li>
              <li>
                Cannot be sold to regular shops — only Orik the Merchant buys it for {GOD_SEED_ORIK_SELL_GOLD} Gold.
              </li>
            </ul>
          </div>

          {/* Father's Letter (plain prose — no hints or highlights) */}
          <div className="p-4 rounded-lg border border-white/15 bg-black/35 space-y-2.5">
            <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2">
              <div className="flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-amber-300" />
                <span className="font-display text-sm font-bold text-stone-100">Father&apos;s Letter</span>
              </div>
              <span className="text-[10px] text-stone-400">Saved to Journal</span>
            </div>
            <p className="text-xs text-stone-200 leading-relaxed font-serif">
              {FATHER_LETTER_LINES.join(' ')}
            </p>
            <p className="text-xs text-stone-200 leading-relaxed font-serif pt-1">
              {FATHER_LETTER_POSTSCRIPT}
            </p>
          </div>

          {/* Next step notice */}
          <div className="p-3 rounded-lg border border-amber-400/25 bg-amber-950/15 flex items-start gap-2.5 text-xs text-amber-100">
            <Crown className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
            <span>
              Earl Hakon now summons you to his hall in Skagen. Follow the golden arrow when you are ready.
            </span>
          </div>
        </div>

        {/* Sticky Footer */}
        <div className="px-5 py-3.5 border-t border-white/10 bg-black/30 flex justify-end shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-amber-400 hover:bg-amber-300 active:bg-amber-500 text-stone-950 font-display text-sm font-bold cursor-pointer transition-colors"
          >
            Close &amp; Continue
          </button>
        </div>
      </div>
    </div>
  );
}
