import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Box,
  Fish,
  Gem,
  Sprout,
  Sword,
  Truck,
  Utensils,
  Wrench,
  X,
} from 'lucide-react';
import {
  BAKERY_ITEMS,
  BAKERY_ITEM_STASH_WEIGHT,
  BakeryItemId,
  CARGO_WEIGHTS,
  COOKED_FOOD_STASH_WEIGHT,
  COOKING_RECIPES,
  CROP_DEFS,
  CROP_TYPES_LIST,
  CookedFoodId,
  CropType,
  FISH_DEFS,
  FISH_SPECIES_LIST,
  FishSpecies,
  HudSnapshot,
  MISC_STASH_ITEMS,
  MiscStashKey,
  SEED_WEIGHT,
  STANDARD_WEAPON_STASH_WEIGHT,
  STASH_SUPPLY_ITEMS,
  StashItemKey,
  StashSupplyKey,
  WEAPONS,
  WeaponId,
} from '../game/types';

type TransferCategory = 'all' | 'goods' | 'seeds' | 'weapons' | 'food_supplies';

interface TransferModalProps {
  hud: HudSnapshot;
  target: 'chest' | 'wagon';
  onChangeTarget: (t: 'chest' | 'wagon') => void;
  onDepositChest: (item: StashItemKey, qty: number) => void;
  onWithdrawChest: (item: StashItemKey, qty: number) => void;
  onDepositAllChest: () => void;
  onDepositWagon: (item: StashItemKey, qty: number) => void;
  onWithdrawWagon: (item: StashItemKey, qty: number) => void;
  onDepositAllWagon: () => void;
  onDepositSeedChest?: (crop: CropType, qty: number) => void;
  onWithdrawSeedChest?: (crop: CropType, qty: number) => void;
  onDepositSeedWagon?: (crop: CropType, qty: number) => void;
  onWithdrawSeedWagon?: (crop: CropType, qty: number) => void;
  onDepositFryChest?: (species: FishSpecies, qty: number) => void;
  onWithdrawFryChest?: (species: FishSpecies, qty: number) => void;
  onDepositFryWagon?: (species: FishSpecies, qty: number) => void;
  onWithdrawFryWagon?: (species: FishSpecies, qty: number) => void;
  onDepositMiscChest?: (key: MiscStashKey, qty: number) => void;
  onWithdrawMiscChest?: (key: MiscStashKey, qty: number) => void;
  onDepositMiscWagon?: (key: MiscStashKey, qty: number) => void;
  onWithdrawMiscWagon?: (key: MiscStashKey, qty: number) => void;
  onDepositCraftedWeapon?: (target: 'chest' | 'wagon', weaponId: string) => void;
  onWithdrawCraftedWeapon?: (target: 'chest' | 'wagon', weaponId: string) => void;
  onDepositStandardWeapon?: (target: 'chest' | 'wagon', wId: WeaponId) => void;
  onWithdrawStandardWeapon?: (target: 'chest' | 'wagon', wId: WeaponId) => void;
  onDepositSupply?: (target: 'chest' | 'wagon', key: StashSupplyKey, qty: number) => void;
  onWithdrawSupply?: (target: 'chest' | 'wagon', key: StashSupplyKey, qty: number) => void;
  onDepositCookedFood?: (target: 'chest' | 'wagon', foodId: CookedFoodId, qty: number) => void;
  onWithdrawCookedFood?: (target: 'chest' | 'wagon', foodId: CookedFoodId, qty: number) => void;
  onDepositBakeryItem?: (target: 'chest' | 'wagon', itemId: BakeryItemId, qty: number) => void;
  onWithdrawBakeryItem?: (target: 'chest' | 'wagon', itemId: BakeryItemId, qty: number) => void;
  onClose: () => void;
}

const TRANSFER_ITEMS: { id: StashItemKey; label: string }[] = [
  { id: 'wood', label: 'Timber Wood' },
  { id: 'ore', label: 'Iron Ore' },
  { id: 'crops', label: 'Crops' },
  { id: 'meat', label: 'Raw Meat' },
  { id: 'hides', label: 'Animal Hides' },
  { id: 'fish', label: 'Fresh Fish' },
  { id: 'eggs', label: 'Eggs' },
  { id: 'feed', label: 'Animal Feed' },
  { id: 'plunder', label: 'Plunder Goods' },
];

const RARITY_COLOR: Record<string, string> = {
  common: 'text-stone-300',
  uncommon: 'text-emerald-300',
  rare: 'text-sky-300',
  epic: 'text-purple-300',
  legendary: 'text-amber-300',
  mythic: 'text-rose-300',
};

const TABS: { id: TransferCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'goods', label: 'Goods' },
  { id: 'seeds', label: 'Seeds & Fry' },
  { id: 'weapons', label: 'Weapons' },
  { id: 'food_supplies', label: 'Food & Supplies' },
];

function getBagSupplyQty(hud: HudSnapshot, key: StashSupplyKey): number {
  if (key === 'arrows') return hud.arrows ?? 0;
  if (key === 'fireArrows') return hud.fireArrows ?? 0;
  if (key === 'unlitTorches') return hud.torchState?.unlit ?? 0;
  if (key === 'oilCount') return hud.oilCount ?? 0;
  if (key === 'clothCount') return hud.clothCount ?? 0;
  if (key === 'runicKeys') return hud.runicKeys ?? 0;
  return 0;
}

export function TransferModal({
  hud,
  target,
  onChangeTarget,
  onDepositChest,
  onWithdrawChest,
  onDepositAllChest,
  onDepositWagon,
  onWithdrawWagon,
  onDepositAllWagon,
  onDepositSeedChest,
  onWithdrawSeedChest,
  onDepositSeedWagon,
  onWithdrawSeedWagon,
  onDepositFryChest,
  onWithdrawFryChest,
  onDepositFryWagon,
  onWithdrawFryWagon,
  onDepositMiscChest,
  onWithdrawMiscChest,
  onDepositMiscWagon,
  onWithdrawMiscWagon,
  onDepositCraftedWeapon,
  onWithdrawCraftedWeapon,
  onDepositStandardWeapon,
  onWithdrawStandardWeapon,
  onDepositSupply,
  onWithdrawSupply,
  onDepositCookedFood,
  onWithdrawCookedFood,
  onDepositBakeryItem,
  onWithdrawBakeryItem,
  onClose,
}: TransferModalProps) {
  const [category, setCategory] = useState<TransferCategory>('all');
  const isWagon = target === 'wagon';
  const targetStore = isWagon ? hud.wagonStorage : hud.safeHouse;
  const targetUsed = isWagon ? hud.wagonStorageUsed : hud.safeHouseUsed;
  const targetMax = isWagon ? hud.wagonStorageMax : hud.safeHouseMax;
  const targetLabel = isWagon ? 'Wagon' : 'Chest';
  const bagPct = Math.min(100, (hud.cargoUsed / Math.max(1, hud.cargoMax)) * 100);
  const tgtPct = Math.min(100, (targetUsed / Math.max(1, targetMax)) * 100);

  const onMoveToTarget = isWagon ? onDepositWagon : onDepositChest;
  const onMoveToBag = isWagon ? onWithdrawWagon : onWithdrawChest;
  const onMoveAll = isWagon ? onDepositAllWagon : onDepositAllChest;

  const hasAnyBagGoods = TRANSFER_ITEMS.some(({ id }) => (hud.inventory[id] ?? 0) > 0);
  const hasAnyBagSeeds = CROP_TYPES_LIST.some((ct) => (hud.inventory.seedsByCrop?.[ct] ?? 0) > 0);
  const hasAnyBulk = hasAnyBagGoods || hasAnyBagSeeds;

  const showGoods = category === 'all' || category === 'goods';
  const showSeeds = category === 'all' || category === 'seeds';
  const showWeapons = category === 'all' || category === 'weapons';
  const showFoodSupplies = category === 'all' || category === 'food_supplies';

  const bagStandardWeapons = (hud.unlockedWeapons ?? []).filter((w) => w !== 'unarmed');
  const storedStandardWeapons = targetStore.standardWeapons ?? [];
  const bagCraftedWeapons = hud.craftedWeapons ?? [];
  const storedCraftedWeapons = targetStore.weapons ?? [];
  const hasAnyWeapons =
    bagCraftedWeapons.length > 0 ||
    storedCraftedWeapons.length > 0 ||
    bagStandardWeapons.length > 0 ||
    storedStandardWeapons.length > 0;

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center p-2.5 sm:p-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))]"
      style={{ backgroundColor: 'rgba(8, 12, 16, 0.82)' }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[88vh] flex flex-col rounded-xl border border-white/15 text-[#f2ede4] overflow-hidden shadow-2xl"
        style={{ backgroundColor: 'rgba(15, 20, 27, 0.98)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-white/10 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            {isWagon ? (
              <Truck className="w-5 h-5 text-amber-300 shrink-0" />
            ) : (
              <Box className="w-5 h-5 text-emerald-300 shrink-0" />
            )}
            <h2 className="font-display text-lg text-amber-200 tracking-wide truncate">
              Bag ↔ {isWagon ? 'Wagon Cargo' : 'House Chest'}
            </h2>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            {hud.wagonTier > 0 && (
              <div className="flex rounded-lg overflow-hidden border border-white/15 text-[11px] font-semibold">
                <button
                  type="button"
                  onClick={() => onChangeTarget('chest')}
                  className={`px-2.5 py-1 cursor-pointer ${!isWagon ? 'bg-emerald-400 text-stone-950' : 'bg-white/5 text-stone-300'}`}
                >
                  Chest
                </button>
                <button
                  type="button"
                  onClick={() => onChangeTarget('wagon')}
                  className={`px-2.5 py-1 cursor-pointer ${isWagon ? 'bg-amber-400 text-stone-950' : 'bg-white/5 text-stone-300'}`}
                >
                  Wagon
                </button>
              </div>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded hover:bg-white/10 text-stone-300 cursor-pointer"
              aria-label="Close transfer view"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Two-panel capacity bars */}
        <div className="px-4 py-2.5 grid grid-cols-2 gap-3 border-b border-white/10 bg-black/20 shrink-0">
          <div>
            <div className="flex justify-between text-[11px] mb-1 tabular-nums">
              <span className="font-semibold text-amber-200">Player Bag</span>
              <span className={hud.overEncumbered ? 'text-red-300 font-bold' : 'text-stone-200'}>
                {hud.cargoUsed}/{hud.cargoMax} kg
              </span>
            </div>
            <div className="h-1.5 rounded bg-black/60 overflow-hidden">
              <div
                className="h-full transition-all duration-150"
                style={{ width: `${bagPct}%`, backgroundColor: hud.overEncumbered ? '#ef4444' : '#f59e0b' }}
              />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-[11px] mb-1 tabular-nums">
              <span className={`font-semibold ${isWagon ? 'text-amber-300' : 'text-emerald-300'}`}>
                {isWagon ? 'Wagon Cargo' : 'House Chest'}
              </span>
              <span className="text-stone-200">
                {targetUsed}/{targetMax} kg
              </span>
            </div>
            <div className="h-1.5 rounded bg-black/60 overflow-hidden">
              <div
                className="h-full transition-all duration-150"
                style={{ width: `${tgtPct}%`, backgroundColor: isWagon ? '#fbbf24' : '#34d399' }}
              />
            </div>
          </div>
        </div>

        {/* Category Filter Tabs + Bulk action strip */}
        <div className="px-4 py-2 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 shrink-0">
          <div className="flex flex-wrap gap-1">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setCategory(t.id)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer transition-colors ${
                  category === t.id
                    ? isWagon
                      ? 'bg-amber-400 text-stone-950'
                      : 'bg-emerald-400 text-stone-950'
                    : 'bg-white/6 text-stone-300 hover:bg-white/12'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            disabled={!hasAnyBulk || targetUsed >= targetMax}
            onClick={onMoveAll}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-bold whitespace-nowrap cursor-pointer ${
              hasAnyBulk && targetUsed < targetMax
                ? isWagon
                  ? 'bg-amber-400 hover:bg-amber-300 text-stone-950'
                  : 'bg-emerald-400 hover:bg-emerald-300 text-stone-950'
                : 'bg-white/5 text-stone-500 cursor-not-allowed'
            }`}
          >
            {isWagon ? 'Load All Goods & Seeds' : 'Store All Goods & Seeds'}
          </button>
        </div>

        {/* Two-column rows */}
        <div className="flex-1 min-h-0 overflow-y-auto viking-scroll divide-y divide-white/8 px-4 pb-3">
          {/* Base Goods & Misc */}
          {showGoods && (
            <>
              {TRANSFER_ITEMS.map(({ id, label }) => {
                const wt = CARGO_WEIGHTS[id];
                const inBag = hud.inventory[id] ?? 0;
                const inTgt = targetStore[id] ?? 0;
                const canStore = inBag > 0 && targetUsed + wt <= targetMax + 0.001;
                const canTake = inTgt > 0 && hud.cargoUsed + wt <= hud.cargoMax + 0.001;
                return (
                  <div key={id} className="py-2.5 grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-2">
                    <div className="flex items-center justify-between gap-2 bg-white/[0.03] px-2.5 py-2 rounded-lg border border-white/8">
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-stone-100 truncate">{label}</div>
                        <div className="text-[10px] text-stone-400 tabular-nums">
                          Bag: <strong className="text-amber-200">{inBag}</strong> · {wt} kg ea
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          disabled={!canStore}
                          onClick={() => onMoveToTarget(id, 1)}
                          className={`px-2 py-1 rounded text-[10.5px] font-semibold cursor-pointer ${
                            canStore ? 'bg-emerald-500/85 hover:bg-emerald-400 text-stone-950' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          +1
                        </button>
                        <button
                          type="button"
                          disabled={!canStore}
                          onClick={() => onMoveToTarget(id, inBag)}
                          className={`px-2 py-1 rounded text-[10.5px] font-bold cursor-pointer ${
                            canStore ? 'bg-emerald-400 hover:bg-emerald-300 text-stone-950' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          All
                        </button>
                      </div>
                    </div>

                    <div className="hidden sm:flex items-center gap-0.5 text-stone-500">
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>

                    <div className="flex items-center justify-between gap-2 bg-white/[0.03] px-2.5 py-2 rounded-lg border border-white/8">
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-stone-100 truncate">
                          {targetLabel} · {label}
                        </div>
                        <div className="text-[10px] text-stone-400 tabular-nums">
                          Stored: <strong className={isWagon ? 'text-amber-300' : 'text-emerald-300'}>{inTgt}</strong>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          disabled={!canTake}
                          onClick={() => onMoveToBag(id, 1)}
                          className={`px-2 py-1 rounded text-[10.5px] font-semibold cursor-pointer ${
                            canTake ? 'bg-amber-500/85 hover:bg-amber-400 text-stone-950' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          +1
                        </button>
                        <button
                          type="button"
                          disabled={!canTake}
                          onClick={() => onMoveToBag(id, inTgt)}
                          className={`px-2 py-1 rounded text-[10.5px] font-bold cursor-pointer ${
                            canTake ? 'bg-amber-400 hover:bg-amber-300 text-stone-950' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          All
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              <div className="pt-3 pb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-amber-300">
                <Gem className="w-3.5 h-3.5" />
                <span>Misc &amp; Exotics</span>
              </div>
              {MISC_STASH_ITEMS.map(({ key, label, weight }) => {
                const inBag = hud[key] ?? 0;
                const inTgt = targetStore[key] ?? 0;
                const canStore = inBag > 0 && targetUsed + weight <= targetMax + 0.001;
                const canTake = inTgt > 0 && hud.cargoUsed + weight <= hud.cargoMax + 0.001;
                const moveMiscToTarget = isWagon ? onDepositMiscWagon : onDepositMiscChest;
                const moveMiscToBag = isWagon ? onWithdrawMiscWagon : onWithdrawMiscChest;
                return (
                  <div key={`misc_${key}`} className="py-2.5 grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-2">
                    <div className="flex items-center justify-between gap-2 bg-amber-500/[0.04] px-2.5 py-2 rounded-lg border border-amber-400/15">
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-stone-100 truncate">{label}</div>
                        <div className="text-[10px] text-stone-400 tabular-nums">
                          Bag: <strong className="text-amber-200">{inBag}</strong> · {weight} kg ea
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          disabled={!canStore || !moveMiscToTarget}
                          onClick={() => moveMiscToTarget?.(key, 1)}
                          className={`px-2 py-1 rounded text-[10.5px] font-semibold cursor-pointer ${
                            canStore && moveMiscToTarget ? 'bg-emerald-500/85 hover:bg-emerald-400 text-stone-950' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          +1
                        </button>
                        <button
                          type="button"
                          disabled={!canStore || !moveMiscToTarget}
                          onClick={() => moveMiscToTarget?.(key, inBag)}
                          className={`px-2 py-1 rounded text-[10.5px] font-bold cursor-pointer ${
                            canStore && moveMiscToTarget ? 'bg-emerald-400 hover:bg-emerald-300 text-stone-950' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          All
                        </button>
                      </div>
                    </div>
                    <div className="hidden sm:flex items-center gap-0.5 text-stone-500">
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                    <div className="flex items-center justify-between gap-2 bg-amber-500/[0.04] px-2.5 py-2 rounded-lg border border-amber-400/15">
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-stone-100 truncate">
                          {targetLabel} · {label}
                        </div>
                        <div className="text-[10px] text-stone-400 tabular-nums">
                          Stored: <strong className={isWagon ? 'text-amber-300' : 'text-emerald-300'}>{inTgt}</strong>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          disabled={!canTake || !moveMiscToBag}
                          onClick={() => moveMiscToBag?.(key, 1)}
                          className={`px-2 py-1 rounded text-[10.5px] font-semibold cursor-pointer ${
                            canTake && moveMiscToBag ? 'bg-amber-500/85 hover:bg-amber-400 text-stone-950' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          +1
                        </button>
                        <button
                          type="button"
                          disabled={!canTake || !moveMiscToBag}
                          onClick={() => moveMiscToBag?.(key, inTgt)}
                          className={`px-2 py-1 rounded text-[10.5px] font-bold cursor-pointer ${
                            canTake && moveMiscToBag ? 'bg-amber-400 hover:bg-amber-300 text-stone-950' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          All
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </>
          )}

          {/* Seeds & Pond Fry */}
          {showSeeds && (
            <>
              <div className="pt-3 pb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-emerald-300">
                <Sprout className="w-3.5 h-3.5" />
                <span>Crop Seeds ({SEED_WEIGHT} kg each)</span>
              </div>
              {CROP_TYPES_LIST.map((ct) => {
                const label = CROP_DEFS[ct].seedName;
                const inBag = hud.inventory.seedsByCrop?.[ct] ?? 0;
                const inTgt = targetStore.seedsByCrop?.[ct] ?? 0;
                const canStore = inBag > 0 && targetUsed + SEED_WEIGHT <= targetMax + 0.001;
                const canTake = inTgt > 0 && hud.cargoUsed + SEED_WEIGHT <= hud.cargoMax + 0.001;
                const moveSeedToTarget = isWagon ? onDepositSeedWagon : onDepositSeedChest;
                const moveSeedToBag = isWagon ? onWithdrawSeedWagon : onWithdrawSeedChest;
                return (
                  <div key={`seed_${ct}`} className="py-2.5 grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-2">
                    <div className="flex items-center justify-between gap-2 bg-emerald-500/[0.04] px-2.5 py-2 rounded-lg border border-emerald-400/15">
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-stone-100 truncate">{label}</div>
                        <div className="text-[10px] text-stone-400 tabular-nums">
                          Bag: <strong className="text-amber-200">{inBag}</strong> · {SEED_WEIGHT} kg ea
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          disabled={!canStore || !moveSeedToTarget}
                          onClick={() => moveSeedToTarget?.(ct, 1)}
                          className={`px-2 py-1 rounded text-[10.5px] font-semibold cursor-pointer ${
                            canStore && moveSeedToTarget ? 'bg-emerald-500/85 hover:bg-emerald-400 text-stone-950' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          +1
                        </button>
                        <button
                          type="button"
                          disabled={!canStore || !moveSeedToTarget}
                          onClick={() => moveSeedToTarget?.(ct, inBag)}
                          className={`px-2 py-1 rounded text-[10.5px] font-bold cursor-pointer ${
                            canStore && moveSeedToTarget ? 'bg-emerald-400 hover:bg-emerald-300 text-stone-950' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          All
                        </button>
                      </div>
                    </div>
                    <div className="hidden sm:flex items-center gap-0.5 text-stone-500">
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                    <div className="flex items-center justify-between gap-2 bg-emerald-500/[0.04] px-2.5 py-2 rounded-lg border border-emerald-400/15">
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-stone-100 truncate">
                          {targetLabel} · {label}
                        </div>
                        <div className="text-[10px] text-stone-400 tabular-nums">
                          Stored: <strong className={isWagon ? 'text-amber-300' : 'text-emerald-300'}>{inTgt}</strong>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          disabled={!canTake || !moveSeedToBag}
                          onClick={() => moveSeedToBag?.(ct, 1)}
                          className={`px-2 py-1 rounded text-[10.5px] font-semibold cursor-pointer ${
                            canTake && moveSeedToBag ? 'bg-amber-500/85 hover:bg-amber-400 text-stone-950' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          +1
                        </button>
                        <button
                          type="button"
                          disabled={!canTake || !moveSeedToBag}
                          onClick={() => moveSeedToBag?.(ct, inTgt)}
                          className={`px-2 py-1 rounded text-[10.5px] font-bold cursor-pointer ${
                            canTake && moveSeedToBag ? 'bg-amber-400 hover:bg-amber-300 text-stone-950' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          All
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              <div className="pt-3 pb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-sky-300">
                <Fish className="w-3.5 h-3.5" />
                <span>Pond Fry / Fingerlings (0 kg · frees bag slots)</span>
              </div>
              {FISH_SPECIES_LIST.map((sp) => {
                const label = FISH_DEFS[sp].fingerlingName;
                const inBag = hud.inventory.fingerlingsBySpecies?.[sp] ?? 0;
                const inTgt = targetStore.fingerlingsBySpecies?.[sp] ?? 0;
                const canStore = inBag > 0;
                const canTake = inTgt > 0 && hud.inventorySlotsUsed < hud.inventorySlotsMax;
                const moveFryToTarget = isWagon ? onDepositFryWagon : onDepositFryChest;
                const moveFryToBag = isWagon ? onWithdrawFryWagon : onWithdrawFryChest;
                return (
                  <div key={`fry_${sp}`} className="py-2.5 grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-2">
                    <div className="flex items-center justify-between gap-2 bg-sky-500/[0.04] px-2.5 py-2 rounded-lg border border-sky-400/15">
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-stone-100 truncate">{label}</div>
                        <div className="text-[10px] text-stone-400 tabular-nums">
                          Bag: <strong className="text-amber-200">{inBag}</strong> · 0 kg ea
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          disabled={!canStore || !moveFryToTarget}
                          onClick={() => moveFryToTarget?.(sp, 1)}
                          className={`px-2 py-1 rounded text-[10.5px] font-semibold cursor-pointer ${
                            canStore && moveFryToTarget ? 'bg-emerald-500/85 hover:bg-emerald-400 text-stone-950' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          +1
                        </button>
                        <button
                          type="button"
                          disabled={!canStore || !moveFryToTarget}
                          onClick={() => moveFryToTarget?.(sp, inBag)}
                          className={`px-2 py-1 rounded text-[10.5px] font-bold cursor-pointer ${
                            canStore && moveFryToTarget ? 'bg-emerald-400 hover:bg-emerald-300 text-stone-950' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          All
                        </button>
                      </div>
                    </div>
                    <div className="hidden sm:flex items-center gap-0.5 text-stone-500">
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                    <div className="flex items-center justify-between gap-2 bg-sky-500/[0.04] px-2.5 py-2 rounded-lg border border-sky-400/15">
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-stone-100 truncate">
                          {targetLabel} · {label}
                        </div>
                        <div className="text-[10px] text-stone-400 tabular-nums">
                          Stored: <strong className={isWagon ? 'text-amber-300' : 'text-emerald-300'}>{inTgt}</strong>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          disabled={!canTake || !moveFryToBag}
                          onClick={() => moveFryToBag?.(sp, 1)}
                          className={`px-2 py-1 rounded text-[10.5px] font-semibold cursor-pointer ${
                            canTake && moveFryToBag ? 'bg-amber-500/85 hover:bg-amber-400 text-stone-950' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          +1
                        </button>
                        <button
                          type="button"
                          disabled={!canTake || !moveFryToBag}
                          onClick={() => moveFryToBag?.(sp, inTgt)}
                          className={`px-2 py-1 rounded text-[10.5px] font-bold cursor-pointer ${
                            canTake && moveFryToBag ? 'bg-amber-400 hover:bg-amber-300 text-stone-950' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          All
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </>
          )}

          {/* Unequipped Weapons & Relics */}
          {showWeapons && (
            <>
              <div className="pt-3 pb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-rose-300">
                <Sword className="w-3.5 h-3.5" />
                <span>Weapons &amp; Forged Arms (unequip first to store)</span>
              </div>
              {!hasAnyWeapons ? (
                <div className="py-3 text-xs text-stone-400">
                  No weapons in your bag or {targetLabel.toLowerCase()} yet.
                </div>
              ) : (
                <div className="py-2.5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Bag Weapons */}
                  <div className="space-y-1.5">
                    <div className="text-[10.5px] font-semibold text-amber-200 uppercase tracking-wide">
                      In Player Bag
                    </div>
                    {bagCraftedWeapons.map((cw) => {
                      const isEquipped = hud.equippedCraftedId === cw.id;
                      const wt = Number.isFinite(cw.weight) ? cw.weight : STANDARD_WEAPON_STASH_WEIGHT;
                      const canStore = !isEquipped && targetUsed + wt <= targetMax + 0.001 && Boolean(onDepositCraftedWeapon);
                      return (
                        <div
                          key={`bag_cw_${cw.id}`}
                          className="flex items-center justify-between gap-2 bg-rose-500/[0.04] px-2.5 py-2 rounded-lg border border-rose-400/20"
                        >
                          <div className="min-w-0">
                            <div className={`text-xs font-semibold truncate ${RARITY_COLOR[(cw.rarity ?? '').toLowerCase()] ?? 'text-stone-100'}`}>
                              {cw.name}
                            </div>
                            <div className="text-[10px] text-stone-400 tabular-nums">
                              {wt} kg{cw.maxDurability ? ` · ${Math.round(cw.durability ?? cw.maxDurability)}/${cw.maxDurability} dur` : ''}
                              {cw.sealed ? ' · Sealed' : ''}
                            </div>
                          </div>
                          {isEquipped ? (
                            <span className="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-400/40 text-[10px] font-semibold text-amber-200 shrink-0">
                              Equipped
                            </span>
                          ) : (
                            <button
                              type="button"
                              disabled={!canStore}
                              onClick={() => onDepositCraftedWeapon?.(target, cw.id)}
                              className={`px-2.5 py-1 rounded text-[10.5px] font-bold shrink-0 cursor-pointer ${
                                canStore ? 'bg-emerald-400 hover:bg-emerald-300 text-stone-950' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                              }`}
                            >
                              Store
                            </button>
                          )}
                        </div>
                      );
                    })}
                    {bagStandardWeapons.map((wId) => {
                      const isEquipped = hud.weapon === wId && !hud.equippedCraftedId;
                      const def = WEAPONS[wId];
                      const canStore =
                        !isEquipped &&
                        targetUsed + STANDARD_WEAPON_STASH_WEIGHT <= targetMax + 0.001 &&
                        Boolean(onDepositStandardWeapon);
                      return (
                        <div
                          key={`bag_sw_${wId}`}
                          className="flex items-center justify-between gap-2 bg-white/[0.03] px-2.5 py-2 rounded-lg border border-white/10"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-semibold text-stone-100 truncate">{def.name}</div>
                            <div className="text-[10px] text-stone-400 tabular-nums">
                              {STANDARD_WEAPON_STASH_WEIGHT} kg · Standard weapon
                            </div>
                          </div>
                          {isEquipped ? (
                            <span className="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-400/40 text-[10px] font-semibold text-amber-200 shrink-0">
                              Equipped
                            </span>
                          ) : (
                            <button
                              type="button"
                              disabled={!canStore}
                              onClick={() => onDepositStandardWeapon?.(target, wId)}
                              className={`px-2.5 py-1 rounded text-[10.5px] font-bold shrink-0 cursor-pointer ${
                                canStore ? 'bg-emerald-400 hover:bg-emerald-300 text-stone-950' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                              }`}
                            >
                              Store
                            </button>
                          )}
                        </div>
                      );
                    })}
                    {bagCraftedWeapons.length === 0 && bagStandardWeapons.length === 0 && (
                      <div className="text-[11px] text-stone-500 py-2">None in bag.</div>
                    )}
                  </div>

                  {/* Stored Weapons */}
                  <div className="space-y-1.5">
                    <div className={`text-[10.5px] font-semibold uppercase tracking-wide ${isWagon ? 'text-amber-300' : 'text-emerald-300'}`}>
                      In {targetLabel}
                    </div>
                    {storedCraftedWeapons.map((cw) => {
                      const wt = Number.isFinite(cw.weight) ? cw.weight : STANDARD_WEAPON_STASH_WEIGHT;
                      const canTake = hud.cargoUsed + wt <= hud.cargoMax + 0.001 && Boolean(onWithdrawCraftedWeapon);
                      return (
                        <div
                          key={`tgt_cw_${cw.id}`}
                          className="flex items-center justify-between gap-2 bg-rose-500/[0.04] px-2.5 py-2 rounded-lg border border-rose-400/20"
                        >
                          <div className="min-w-0">
                            <div className={`text-xs font-semibold truncate ${RARITY_COLOR[(cw.rarity ?? '').toLowerCase()] ?? 'text-stone-100'}`}>
                              {cw.name}
                            </div>
                            <div className="text-[10px] text-stone-400 tabular-nums">
                              {wt} kg{cw.maxDurability ? ` · ${Math.round(cw.durability ?? cw.maxDurability)}/${cw.maxDurability} dur` : ''}
                              {cw.sealed ? ' · Sealed' : ''}
                            </div>
                          </div>
                          <button
                            type="button"
                            disabled={!canTake}
                            onClick={() => onWithdrawCraftedWeapon?.(target, cw.id)}
                            className={`px-2.5 py-1 rounded text-[10.5px] font-bold shrink-0 cursor-pointer ${
                              canTake ? 'bg-amber-400 hover:bg-amber-300 text-stone-950' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                            }`}
                          >
                            Take
                          </button>
                        </div>
                      );
                    })}
                    {storedStandardWeapons.map((wId) => {
                      const def = WEAPONS[wId];
                      const canTake =
                        hud.cargoUsed + STANDARD_WEAPON_STASH_WEIGHT <= hud.cargoMax + 0.001 &&
                        Boolean(onWithdrawStandardWeapon);
                      return (
                        <div
                          key={`tgt_sw_${wId}`}
                          className="flex items-center justify-between gap-2 bg-white/[0.03] px-2.5 py-2 rounded-lg border border-white/10"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-semibold text-stone-100 truncate">{def.name}</div>
                            <div className="text-[10px] text-stone-400 tabular-nums">
                              {STANDARD_WEAPON_STASH_WEIGHT} kg · Standard weapon
                            </div>
                          </div>
                          <button
                            type="button"
                            disabled={!canTake}
                            onClick={() => onWithdrawStandardWeapon?.(target, wId)}
                            className={`px-2.5 py-1 rounded text-[10.5px] font-bold shrink-0 cursor-pointer ${
                              canTake ? 'bg-amber-400 hover:bg-amber-300 text-stone-950' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                            }`}
                          >
                            Take
                          </button>
                        </div>
                      );
                    })}
                    {storedCraftedWeapons.length === 0 && storedStandardWeapons.length === 0 && (
                      <div className="text-[11px] text-stone-500 py-2">None stored.</div>
                    )}
                  </div>
                </div>
              )}
            </>
          )}

          {/* Cooked Food, Bakery & Supplies */}
          {showFoodSupplies && (
            <>
              <div className="pt-3 pb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-orange-300">
                <Utensils className="w-3.5 h-3.5" />
                <span>Cooked Foods &amp; Bakery</span>
              </div>
              {COOKING_RECIPES.map((rec) => {
                const inBag = hud.cookedFoods?.[rec.id] ?? 0;
                const inTgt = targetStore.cookedFoods?.[rec.id] ?? 0;
                const canStore =
                  inBag > 0 &&
                  targetUsed + COOKED_FOOD_STASH_WEIGHT <= targetMax + 0.001 &&
                  Boolean(onDepositCookedFood);
                const canTake =
                  inTgt > 0 &&
                  hud.cargoUsed + COOKED_FOOD_STASH_WEIGHT <= hud.cargoMax + 0.001 &&
                  Boolean(onWithdrawCookedFood);
                return (
                  <div key={`cook_${rec.id}`} className="py-2 grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-2">
                    <div className="flex items-center justify-between gap-2 bg-orange-500/[0.04] px-2.5 py-2 rounded-lg border border-orange-400/15">
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-stone-100 truncate">{rec.name}</div>
                        <div className="text-[10px] text-stone-400 tabular-nums">
                          Bag: <strong className="text-amber-200">{inBag}</strong> · {COOKED_FOOD_STASH_WEIGHT} kg ea
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          disabled={!canStore}
                          onClick={() => onDepositCookedFood?.(target, rec.id, 1)}
                          className={`px-2 py-1 rounded text-[10.5px] font-semibold cursor-pointer ${
                            canStore ? 'bg-emerald-500/85 hover:bg-emerald-400 text-stone-950' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          +1
                        </button>
                        <button
                          type="button"
                          disabled={!canStore}
                          onClick={() => onDepositCookedFood?.(target, rec.id, inBag)}
                          className={`px-2 py-1 rounded text-[10.5px] font-bold cursor-pointer ${
                            canStore ? 'bg-emerald-400 hover:bg-emerald-300 text-stone-950' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          All
                        </button>
                      </div>
                    </div>
                    <div className="hidden sm:flex items-center gap-0.5 text-stone-500">
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                    <div className="flex items-center justify-between gap-2 bg-orange-500/[0.04] px-2.5 py-2 rounded-lg border border-orange-400/15">
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-stone-100 truncate">
                          {targetLabel} · {rec.name}
                        </div>
                        <div className="text-[10px] text-stone-400 tabular-nums">
                          Stored: <strong className={isWagon ? 'text-amber-300' : 'text-emerald-300'}>{inTgt}</strong>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          disabled={!canTake}
                          onClick={() => onWithdrawCookedFood?.(target, rec.id, 1)}
                          className={`px-2 py-1 rounded text-[10.5px] font-semibold cursor-pointer ${
                            canTake ? 'bg-amber-500/85 hover:bg-amber-400 text-stone-950' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          +1
                        </button>
                        <button
                          type="button"
                          disabled={!canTake}
                          onClick={() => onWithdrawCookedFood?.(target, rec.id, inTgt)}
                          className={`px-2 py-1 rounded text-[10.5px] font-bold cursor-pointer ${
                            canTake ? 'bg-amber-400 hover:bg-amber-300 text-stone-950' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          All
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              {BAKERY_ITEMS.map((item) => {
                const inBag = hud.bakeryItems?.[item.id] ?? 0;
                const inTgt = targetStore.bakeryItems?.[item.id] ?? 0;
                const canStore =
                  inBag > 0 &&
                  targetUsed + BAKERY_ITEM_STASH_WEIGHT <= targetMax + 0.001 &&
                  Boolean(onDepositBakeryItem);
                const canTake =
                  inTgt > 0 &&
                  hud.cargoUsed + BAKERY_ITEM_STASH_WEIGHT <= hud.cargoMax + 0.001 &&
                  Boolean(onWithdrawBakeryItem);
                return (
                  <div key={`bake_${item.id}`} className="py-2 grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-2">
                    <div className="flex items-center justify-between gap-2 bg-amber-500/[0.03] px-2.5 py-2 rounded-lg border border-amber-400/15">
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-stone-100 truncate">{item.name}</div>
                        <div className="text-[10px] text-stone-400 tabular-nums">
                          Bag: <strong className="text-amber-200">{inBag}</strong> · {BAKERY_ITEM_STASH_WEIGHT} kg ea
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          disabled={!canStore}
                          onClick={() => onDepositBakeryItem?.(target, item.id, 1)}
                          className={`px-2 py-1 rounded text-[10.5px] font-semibold cursor-pointer ${
                            canStore ? 'bg-emerald-500/85 hover:bg-emerald-400 text-stone-950' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          +1
                        </button>
                        <button
                          type="button"
                          disabled={!canStore}
                          onClick={() => onDepositBakeryItem?.(target, item.id, inBag)}
                          className={`px-2 py-1 rounded text-[10.5px] font-bold cursor-pointer ${
                            canStore ? 'bg-emerald-400 hover:bg-emerald-300 text-stone-950' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          All
                        </button>
                      </div>
                    </div>
                    <div className="hidden sm:flex items-center gap-0.5 text-stone-500">
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                    <div className="flex items-center justify-between gap-2 bg-amber-500/[0.03] px-2.5 py-2 rounded-lg border border-amber-400/15">
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-stone-100 truncate">
                          {targetLabel} · {item.name}
                        </div>
                        <div className="text-[10px] text-stone-400 tabular-nums">
                          Stored: <strong className={isWagon ? 'text-amber-300' : 'text-emerald-300'}>{inTgt}</strong>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          disabled={!canTake}
                          onClick={() => onWithdrawBakeryItem?.(target, item.id, 1)}
                          className={`px-2 py-1 rounded text-[10.5px] font-semibold cursor-pointer ${
                            canTake ? 'bg-amber-500/85 hover:bg-amber-400 text-stone-950' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          +1
                        </button>
                        <button
                          type="button"
                          disabled={!canTake}
                          onClick={() => onWithdrawBakeryItem?.(target, item.id, inTgt)}
                          className={`px-2 py-1 rounded text-[10.5px] font-bold cursor-pointer ${
                            canTake ? 'bg-amber-400 hover:bg-amber-300 text-stone-950' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          All
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              <div className="pt-3 pb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-stone-300">
                <Wrench className="w-3.5 h-3.5" />
                <span>Supplies &amp; Expedition Gear</span>
              </div>
              {STASH_SUPPLY_ITEMS.map(({ key, label, weight }) => {
                const inBag = getBagSupplyQty(hud, key);
                const inTgt = targetStore[key] ?? 0;
                const canStore = inBag > 0 && targetUsed + weight <= targetMax + 0.001 && Boolean(onDepositSupply);
                const canTake = inTgt > 0 && hud.cargoUsed + weight <= hud.cargoMax + 0.001 && Boolean(onWithdrawSupply);
                return (
                  <div key={`sup_${key}`} className="py-2 grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-2">
                    <div className="flex items-center justify-between gap-2 bg-white/[0.03] px-2.5 py-2 rounded-lg border border-white/10">
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-stone-100 truncate">{label}</div>
                        <div className="text-[10px] text-stone-400 tabular-nums">
                          Bag: <strong className="text-amber-200">{inBag}</strong> · {weight} kg ea
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          disabled={!canStore}
                          onClick={() => onDepositSupply?.(target, key, 1)}
                          className={`px-2 py-1 rounded text-[10.5px] font-semibold cursor-pointer ${
                            canStore ? 'bg-emerald-500/85 hover:bg-emerald-400 text-stone-950' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          +1
                        </button>
                        <button
                          type="button"
                          disabled={!canStore}
                          onClick={() => onDepositSupply?.(target, key, inBag)}
                          className={`px-2 py-1 rounded text-[10.5px] font-bold cursor-pointer ${
                            canStore ? 'bg-emerald-400 hover:bg-emerald-300 text-stone-950' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          All
                        </button>
                      </div>
                    </div>
                    <div className="hidden sm:flex items-center gap-0.5 text-stone-500">
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                    <div className="flex items-center justify-between gap-2 bg-white/[0.03] px-2.5 py-2 rounded-lg border border-white/10">
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-stone-100 truncate">
                          {targetLabel} · {label}
                        </div>
                        <div className="text-[10px] text-stone-400 tabular-nums">
                          Stored: <strong className={isWagon ? 'text-amber-300' : 'text-emerald-300'}>{inTgt}</strong>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          disabled={!canTake}
                          onClick={() => onWithdrawSupply?.(target, key, 1)}
                          className={`px-2 py-1 rounded text-[10.5px] font-semibold cursor-pointer ${
                            canTake ? 'bg-amber-500/85 hover:bg-amber-400 text-stone-950' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          +1
                        </button>
                        <button
                          type="button"
                          disabled={!canTake}
                          onClick={() => onWithdrawSupply?.(target, key, inTgt)}
                          className={`px-2 py-1 rounded text-[10.5px] font-bold cursor-pointer ${
                            canTake ? 'bg-amber-400 hover:bg-amber-300 text-stone-950' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          All
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
