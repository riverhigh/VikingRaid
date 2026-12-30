import { Flame, Hammer, X } from 'lucide-react';
import { HudSnapshot, MERGE_RECIPES, MergeRecipeId } from '../game/types';

interface CraftMergeModalProps {
  hud: HudSnapshot;
  onMergeItem: (recipeId: MergeRecipeId) => void;
  onToggleHoldTorch?: () => void;
  onClose: () => void;
}

export function CraftMergeModal({
  hud,
  onMergeItem,
  onToggleHoldTorch,
  onClose,
}: CraftMergeModalProps) {
  const getHave = (k: (typeof MERGE_RECIPES)[number]['inputs'][number]['key']) => {
    if (k === 'wood') return hud.inventory.wood ?? 0;
    if (k === 'oil') return hud.oilCount ?? 0;
    if (k === 'cloth') return hud.clothCount ?? 0;
    if (k === 'meat') return hud.inventory.meat ?? 0;
    if (k === 'hides') return hud.inventory.hides ?? 0;
    if (k === 'ore') return hud.inventory.ore ?? 0;
    if (k === 'mithrilOre') return hud.mithrilOre ?? 0;
    if (k === 'adamantiumOre') return hud.adamantiumOre ?? 0;
    if (k === 'frostCrystal') return hud.frostCrystal ?? 0;
    if (k === 'moonOre') return hud.moonOre ?? 0;
    return hud.inventory.arrows ?? 0;
  };

  const hasAnyTorch =
    (hud.torchState.unlit ?? 0) > 0 ||
    (hud.torchState.lit ?? 0) > 0 ||
    hud.torchState.holding !== 'none';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))]"
      style={{ backgroundColor: 'rgba(8, 12, 16, 0.84)' }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[92dvh] flex flex-col rounded-xl border border-amber-400/35 text-[#f2ede4] overflow-hidden shadow-2xl"
        style={{ backgroundColor: 'rgba(15, 20, 27, 0.98)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-white/10 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <Hammer className="w-5 h-5 text-amber-300 shrink-0" />
            <div className="min-w-0">
              <h2 className="font-display text-lg text-amber-300 tracking-wide truncate">
                Craft &amp; Merge
              </h2>
              <p className="text-[10.5px] text-stone-400 truncate">
                Weapon Wheel crafting · Survival gear, hybrid alloys &amp; special arrows
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded hover:bg-white/10 text-stone-300 cursor-pointer shrink-0"
            aria-label="Close craft menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Material Stock Strip */}
        <div className="px-4 py-2.5 border-b border-white/10 bg-black/25 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-stone-300 tabular-nums">
            <span>Wood: <b className="text-white">{hud.inventory.wood ?? 0}</b></span>
            <span>Oil: <b className="text-white">{hud.oilCount ?? 0}</b></span>
            <span>Cloth: <b className="text-white">{hud.clothCount ?? 0}</b></span>
            <span>Ore: <b className="text-sky-200">{hud.inventory.ore ?? 0}</b></span>
            <span>Mithril: <b className="text-teal-300">{hud.mithrilOre ?? 0}</b></span>
            <span>Adamant: <b className="text-violet-300">{hud.adamantiumOre ?? 0}</b></span>
            <span>Frost: <b className="text-cyan-300">{hud.frostCrystal ?? 0}</b></span>
            <span>Moon: <b className="text-fuchsia-300">{hud.moonOre ?? 0}</b></span>
            <span>Arrows: <b className="text-white">{hud.inventory.arrows ?? 0}</b></span>
            <span>Torches: <b className="text-amber-300">{hud.torchState.lit} lit / {hud.torchState.unlit} unlit</b></span>
          </div>
          {onToggleHoldTorch && hasAnyTorch && (
            <button
              type="button"
              onClick={onToggleHoldTorch}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer shrink-0 ${
                hud.torchState.holding === 'lit'
                  ? 'bg-orange-500 text-stone-950 hover:bg-orange-400'
                  : 'bg-amber-400 text-stone-950 hover:bg-amber-300'
              }`}
            >
              <Flame className="w-3.5 h-3.5" />
              {hud.torchState.holding !== 'none' ? 'Stow Torch' : 'Hold Torch'}
            </button>
          )}
        </div>

        {/* Recipe Grid */}
        <div className="flex-1 min-h-0 overflow-y-auto viking-scroll p-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {MERGE_RECIPES.map((rec) => {
              const canCraft = rec.inputs.every((inp) => getHave(inp.key) >= inp.qty);
              const catBadge =
                rec.category === 'alloy'
                  ? { label: 'Alloy', cls: 'bg-teal-500/20 text-teal-200 border-teal-400/40' }
                  : rec.category === 'arrows'
                    ? { label: 'Arrows', cls: 'bg-sky-500/20 text-sky-200 border-sky-400/40' }
                    : { label: 'Survival', cls: 'bg-amber-500/15 text-amber-200 border-amber-400/35' };
              return (
                <div
                  key={rec.id}
                  className="p-3 rounded-lg border border-white/15 bg-white/[0.04] flex flex-col justify-between gap-2.5"
                >
                  <div>
                    <div className="text-xs font-bold text-amber-200 flex items-center justify-between gap-1.5 flex-wrap">
                      <span className="flex items-center gap-1.5">
                        <span>{rec.name}</span>
                        <span className={`px-1.5 py-0.5 rounded border text-[9px] font-bold uppercase ${catBadge.cls}`}>
                          {catBadge.label}
                        </span>
                      </span>
                      <span className="text-[10.5px] font-semibold text-emerald-300 tabular-nums">
                        +{rec.outputQty} {rec.outputLabel}
                      </span>
                    </div>
                    <p className="text-[11px] text-stone-400 mt-1 leading-snug">{rec.description}</p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {rec.inputs.map((inp) => {
                        const have = getHave(inp.key);
                        const ok = have >= inp.qty;
                        return (
                          <span
                            key={inp.key}
                            className={`px-1.5 py-0.5 rounded text-[10px] tabular-nums border ${
                              ok
                                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                                : 'border-red-500/40 bg-red-500/10 text-red-200'
                            }`}
                          >
                            {inp.label}: {have}/{inp.qty}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={!canCraft}
                    onClick={() => onMergeItem(rec.id)}
                    className={`w-full py-1.5 rounded-md text-xs font-bold cursor-pointer ${
                      canCraft
                        ? 'bg-amber-400 hover:bg-amber-300 text-stone-950'
                        : 'bg-white/10 text-stone-500 cursor-not-allowed'
                    }`}
                  >
                    Merge / Craft
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
