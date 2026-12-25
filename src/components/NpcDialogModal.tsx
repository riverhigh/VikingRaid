import { Coins, Store, X } from 'lucide-react';
import { FISH_DEFS, FISH_SPECIES_LIST, HudSnapshot, MARKET_PRICES, NpcId, VILLAGE_NPCS } from '../game/types';

interface NpcDialogModalProps {
  hud: HudSnapshot;
  npcId: NpcId;
  onClose: () => void;
  onFulfillRequest: () => void;
  onOpenVillageTab: (tab: HudSnapshot['initialTab']) => void;
  onBuyMerchant: (kind: 'ore' | 'wood' | 'feed' | 'fingerlings') => void;
  onSellMerchant: (kind: 'fish' | 'hides' | 'plunder') => void;
}

export function NpcDialogModal({
  hud,
  npcId,
  onClose,
  onFulfillRequest,
  onOpenVillageTab,
  onBuyMerchant,
  onSellMerchant,
}: NpcDialogModalProps) {
  const npc = VILLAGE_NPCS.find((n) => n.id === npcId);
  if (!npc) return null;

  const req = hud.activeRequest?.npcId === npcId ? hud.activeRequest : null;
  const reqCount = req
    ? req.kind === 'hides'
      ? hud.inventory.hides
      : req.kind === 'fish'
        ? hud.inventory.fish ?? 0
        : req.kind === 'crops'
          ? hud.inventory.crops
          : req.kind === 'ore'
            ? hud.inventory.ore ?? 0
            : req.progress
    : 0;
  const reqReady = req ? reqCount >= req.target : false;

  const mBuyPrice = (base: number) => Math.max(8, Math.round(base * (1.85 - hud.merchantPriceMult * 0.85)));
  const mSellPrice = (base: number) => Math.max(base, Math.round(base * Math.max(1.05, hud.merchantPriceMult + 0.12)));

  const totalFishCount = FISH_SPECIES_LIST.reduce((s, sp) => s + (hud.inventory.fishBySpecies?.[sp] ?? 0), 0);
  const avgFishBase =
    totalFishCount > 0
      ? Math.round(
          FISH_SPECIES_LIST.reduce((s, sp) => s + (hud.inventory.fishBySpecies?.[sp] ?? 0) * FISH_DEFS[sp].sellPrice, 0) /
            totalFishCount,
        )
      : FISH_DEFS.trout.sellPrice;

  const quickStore: { label: string; tab: HudSnapshot['initialTab'] } | null =
    npcId === 'astrid'
      ? { label: 'Open Market Stall', tab: 'market' }
      : npcId === 'torvald'
        ? { label: 'Open Blacksmith', tab: 'smith' }
        : npcId === 'freya'
          ? { label: 'Open Animal Dealer', tab: 'livestock' }
          : npcId === 'bjorn'
            ? { label: 'Open Butcher Store', tab: 'butcher' }
            : npcId === 'gunnar'
              ? { label: 'Open Stable & Wagons', tab: 'stable' }
              : npcId === 'maren'
                ? { label: 'Open Mead Hall Tavern', tab: 'tavern' }
                : npcId === 'sigrid'
                  ? { label: 'Open Shipyard', tab: 'shipyard' }
                  : null;

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(8, 12, 16, 0.72)' }}
    >
      <div
        className="w-full max-w-md rounded-lg border border-white/15 text-[#f2ede4] overflow-hidden shadow-2xl"
        style={{ backgroundColor: 'rgba(18, 23, 29, 0.98)' }}
      >
        <div className="flex items-start justify-between px-5 py-4 border-b border-white/10">
          <div>
            <h2 className="font-display text-xl text-[#f5efe4] tracking-wide flex items-center gap-2">
              {npc.name}
              {npc.isTraveling && <Store className="w-4 h-4 text-teal-300" />}
            </h2>
            <p className="text-xs text-stone-400 mt-0.5">{npc.role}</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded hover:bg-white/10 text-stone-300 cursor-pointer"
            aria-label="Close conversation"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4 max-h-[75vh] overflow-y-auto viking-scroll">
          <p className="text-sm text-stone-200 leading-relaxed">&ldquo;{npc.greeting}&rdquo;</p>

          {req && (
            <div className="pt-3 border-t border-white/10 space-y-2.5">
              <div className="flex items-center justify-between text-xs tabular-nums">
                <span className="font-semibold text-amber-300">Special Request</span>
                <span className="text-stone-400">
                  {Math.min(reqCount, req.target)}/{req.target} · {req.rewardGold}g · +{req.rewardRenown} Renown
                </span>
              </div>
              <p className="text-xs text-stone-200">{req.title}</p>
              <button
                onClick={onFulfillRequest}
                disabled={!reqReady}
                className={`w-full py-2.5 rounded text-xs font-semibold cursor-pointer ${
                  reqReady
                    ? 'bg-amber-400 text-stone-950 hover:bg-amber-300'
                    : 'bg-white/5 text-stone-500 cursor-not-allowed'
                }`}
              >
                {reqReady ? 'Turn In Request' : 'In Progress'}
              </button>
            </div>
          )}

          {npc.isTraveling && (
            <div className="space-y-3 pt-3 border-t border-white/10">
              <div className="flex items-center justify-between text-xs text-stone-300 tabular-nums">
                <span>Leaves in ~{Math.ceil(hud.merchantTimeLeft / 60)} min</span>
                <span className="flex items-center gap-1 text-amber-300 font-semibold">
                  <Coins className="w-3.5 h-3.5" /> {hud.gold.toLocaleString()}g
                </span>
              </div>

              <div className="divide-y divide-white/8 border-t border-b border-white/10">
                {([
                  ['ore', 'Iron Ore ×2', 28],
                  ['wood', 'Timber ×2', 18],
                  ['feed', 'Animal Feed ×3', 10],
                  ['fingerlings', 'Salmon Smolts ×3', 18],
                ] as const).map(([id, label, base]) => {
                  const cost = mBuyPrice(base);
                  const can = hud.gold >= cost;
                  return (
                    <div key={id} className="flex items-center justify-between py-2.5">
                      <span className="text-xs font-medium text-stone-100">{label}</span>
                      <button
                        onClick={() => onBuyMerchant(id)}
                        disabled={!can}
                        className={`px-3 py-1.5 rounded text-xs font-semibold tabular-nums cursor-pointer ${
                          can ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                        }`}
                      >
                        Buy · {cost}g
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="divide-y divide-white/8">
                {([
                  ['fish', 'All Fresh Fish', totalFishCount, avgFishBase],
                  ['hides', 'Animal Hides', hud.inventory.hides, MARKET_PRICES.hideSell],
                  ['plunder', 'Raid Plunder', hud.inventory.plunder, MARKET_PRICES.plunderSell],
                ] as const).map(([id, label, qty, base]) => {
                  const unit = mSellPrice(base);
                  return (
                    <div key={id} className="flex items-center justify-between py-2.5">
                      <div className="text-xs">
                        <span className="font-medium text-stone-100">{label}</span>
                        <span className="text-stone-400 ml-2 tabular-nums">({qty})</span>
                      </div>
                      <button
                        onClick={() => onSellMerchant(id)}
                        disabled={qty <= 0}
                        className={`px-3 py-1.5 rounded text-xs font-semibold tabular-nums cursor-pointer ${
                          qty > 0 ? 'bg-white/15 text-stone-100 hover:bg-white/25' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                        }`}
                      >
                        Sell · {unit}g ea
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 px-5 py-3.5 border-t border-white/10">
          {quickStore ? (
            <button
              onClick={() => {
                onClose();
                onOpenVillageTab(quickStore.tab);
              }}
              className="px-4 py-2 rounded bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-bold cursor-pointer whitespace-nowrap"
            >
              {quickStore.label}
            </button>
          ) : (
            <span />
          )}
          <button
            onClick={onClose}
            className="px-4 py-2 rounded bg-white/10 hover:bg-white/20 text-xs font-semibold text-stone-100 cursor-pointer whitespace-nowrap"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
