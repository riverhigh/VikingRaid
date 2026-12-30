import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Box,
  Droplets,
  Egg,
  Fish,
  Gem,
  Hammer,
  Package,
  Sparkles,
  Sprout,
  Swords,
  Truck,
  Utensils,
  X,
} from 'lucide-react';
import {
  BAKERY_ITEMS,
  BakeryItemId,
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
  STASH_SUPPLY_ITEMS,
  StashItemKey,
  StashSupplyKey,
  WEAPONS,
  WeaponId,
} from '../game/types';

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

const TRANSFER_ITEMS: { id: StashItemKey; label: string; icon: SlotIcon }[] = [
  { id: 'wood', label: 'Timber Wood', icon: 'wood' },
  { id: 'ore', label: 'Iron Ore', icon: 'ore' },
  { id: 'crops', label: 'Crops', icon: 'crop' },
  { id: 'meat', label: 'Raw Meat', icon: 'food' },
  { id: 'pluckedChickens', label: 'Plucked Chicken', icon: 'food' },
  { id: 'hides', label: 'Animal Hides', icon: 'hide' },
  { id: 'fish', label: 'Fresh Fish', icon: 'fish' },
  { id: 'eggs', label: 'Eggs', icon: 'egg' },
  { id: 'feed', label: 'Animal Feed', icon: 'box' },
  { id: 'plunder', label: 'Plunder Goods', icon: 'gem' },
];

type SlotIcon = 'sword' | 'food' | 'water' | 'seed' | 'crop' | 'wood' | 'ore' | 'hide' | 'fish' | 'egg' | 'gem' | 'box';

interface StorageSlotItem {
  key: string;
  label: string;
  qty: number;
  icon: SlotIcon;
  rarityBorder?: string;
  disabled?: boolean;
  note?: string;
  onMoveOne: () => void;
  onMoveAll?: () => void;
}

function renderSlotIcon(icon: SlotIcon) {
  const cls = 'w-5 h-5 shrink-0';
  switch (icon) {
    case 'sword': return <Swords className={`${cls} text-amber-300`} />;
    case 'food': return <Utensils className={`${cls} text-orange-300`} />;
    case 'water': return <Droplets className={`${cls} text-sky-400`} />;
    case 'seed': return <Sprout className={`${cls} text-emerald-400`} />;
    case 'crop': return <Sprout className={`${cls} text-amber-300`} />;
    case 'wood': return <Hammer className={`${cls} text-amber-500`} />;
    case 'ore': return <Gem className={`${cls} text-sky-300`} />;
    case 'hide': return <Package className={`${cls} text-amber-600`} />;
    case 'fish': return <Fish className={`${cls} text-teal-300`} />;
    case 'egg': return <Egg className={`${cls} text-amber-100`} />;
    case 'gem': return <Sparkles className={`${cls} text-fuchsia-300`} />;
    default: return <Package className={`${cls} text-stone-300`} />;
  }
}

function getBagSupplyQty(hud: HudSnapshot, key: StashSupplyKey): number {
  if (key === 'arrows') return hud.arrows ?? 0;
  if (key === 'fireArrows') return hud.fireArrows ?? 0;
  if (key === 'unlitTorches') return hud.torchState?.unlit ?? 0;
  if (key === 'oilCount') return hud.oilCount ?? 0;
  if (key === 'clothCount') return hud.clothCount ?? 0;
  if (key === 'runicKeys') return hud.runicKeys ?? 0;
  return 0;
}

function getRarityBorder(rarity?: string): string {
  const r = (rarity ?? '').toLowerCase();
  if (r === 'mythical' || r === 'mythic') return 'border-fuchsia-400/65';
  if (r === 'legendary') return 'border-amber-400/65';
  if (r === 'unique') return 'border-orange-400/65';
  if (r === 'rare') return 'border-sky-400/60';
  if (r === 'uncommon') return 'border-emerald-400/55';
  return 'border-white/20';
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
  const [selected, setSelected] = useState<{ side: 'bag' | 'target'; key: string } | null>(null);

  const isWagon = target === 'wagon';
  const targetStore = isWagon ? hud.wagonStorage : hud.safeHouse;
  const targetUsed = isWagon ? hud.wagonStorageUsed : hud.safeHouseUsed;
  const targetMax = isWagon ? hud.wagonStorageMax : hud.safeHouseMax;
  const targetLabel = isWagon ? 'Wagon' : 'Chest';
  const bagPct = Math.min(100, (hud.inventorySlotsUsed / Math.max(1, hud.inventorySlotsMax)) * 100);
  const tgtPct = Math.min(100, (targetUsed / Math.max(1, targetMax)) * 100);

  const onMoveToTarget = isWagon ? onDepositWagon : onDepositChest;
  const onMoveToBag = isWagon ? onWithdrawWagon : onWithdrawChest;
  const onMoveAll = isWagon ? onDepositAllWagon : onDepositAllChest;

  const { bagSlots, targetSlots } = useMemo(() => {
    const bList: StorageSlotItem[] = [];
    const tList: StorageSlotItem[] = [];

    // 1. Base Goods
    for (const { id, label, icon } of TRANSFER_ITEMS) {
      const inBag = hud.inventory[id] ?? 0;
      const inTgt = targetStore[id] ?? 0;
      if (inBag > 0) {
        bList.push({
          key: `g_${id}`,
          label,
          qty: inBag,
          icon,
          disabled: inTgt <= 0 && targetUsed >= targetMax,
          onMoveOne: () => onMoveToTarget(id, 1),
          onMoveAll: inBag > 1 ? () => onMoveToTarget(id, inBag) : undefined,
        });
      }
      if (inTgt > 0) {
        tList.push({
          key: `g_${id}`,
          label,
          qty: inTgt,
          icon,
          disabled: inBag <= 0 && hud.inventorySlotsUsed >= hud.inventorySlotsMax,
          onMoveOne: () => onMoveToBag(id, 1),
          onMoveAll: inTgt > 1 ? () => onMoveToBag(id, inTgt) : undefined,
        });
      }
    }

    // 2. Misc rare ores, alloys & relics
    const moveMiscToTarget = isWagon ? onDepositMiscWagon : onDepositMiscChest;
    const moveMiscToBag = isWagon ? onWithdrawMiscWagon : onWithdrawMiscChest;
    for (const { key, label } of MISC_STASH_ITEMS) {
      const inBag = hud[key] ?? 0;
      const inTgt = targetStore[key] ?? 0;
      const icon: SlotIcon = key.toLowerCase().includes('ore') || key.toLowerCase().includes('iron') || key.toLowerCase().includes('steel')
        ? 'ore'
        : 'gem';
      if (inBag > 0) {
        bList.push({
          key: `m_${key}`,
          label,
          qty: inBag,
          icon,
          rarityBorder: key.includes('moon') || key.includes('lunar') ? 'border-fuchsia-400/65' : 'border-sky-400/45',
          disabled: !moveMiscToTarget || (inTgt <= 0 && targetUsed >= targetMax),
          onMoveOne: () => moveMiscToTarget?.(key, 1),
          onMoveAll: inBag > 1 ? () => moveMiscToTarget?.(key, inBag) : undefined,
        });
      }
      if (inTgt > 0) {
        tList.push({
          key: `m_${key}`,
          label,
          qty: inTgt,
          icon,
          rarityBorder: key.includes('moon') || key.includes('lunar') ? 'border-fuchsia-400/65' : 'border-sky-400/45',
          disabled: !moveMiscToBag || (inBag <= 0 && hud.inventorySlotsUsed >= hud.inventorySlotsMax),
          onMoveOne: () => moveMiscToBag?.(key, 1),
          onMoveAll: inTgt > 1 ? () => moveMiscToBag?.(key, inTgt) : undefined,
        });
      }
    }

    // 3. Seeds
    const moveSeedToTarget = isWagon ? onDepositSeedWagon : onDepositSeedChest;
    const moveSeedToBag = isWagon ? onWithdrawSeedWagon : onWithdrawSeedChest;
    for (const ct of CROP_TYPES_LIST) {
      const inBag = hud.inventory.seedsByCrop?.[ct] ?? 0;
      const inTgt = targetStore.seedsByCrop?.[ct] ?? 0;
      const label = CROP_DEFS[ct].seedName;
      if (inBag > 0) {
        bList.push({
          key: `s_${ct}`,
          label,
          qty: inBag,
          icon: 'seed',
          disabled: !moveSeedToTarget || (inTgt <= 0 && targetUsed >= targetMax),
          onMoveOne: () => moveSeedToTarget?.(ct, 1),
          onMoveAll: inBag > 1 ? () => moveSeedToTarget?.(ct, inBag) : undefined,
        });
      }
      if (inTgt > 0) {
        tList.push({
          key: `s_${ct}`,
          label,
          qty: inTgt,
          icon: 'seed',
          disabled: !moveSeedToBag || (inBag <= 0 && hud.inventorySlotsUsed >= hud.inventorySlotsMax),
          onMoveOne: () => moveSeedToBag?.(ct, 1),
          onMoveAll: inTgt > 1 ? () => moveSeedToBag?.(ct, inTgt) : undefined,
        });
      }
    }

    // 4. Fish Fry / Fingerlings
    const moveFryToTarget = isWagon ? onDepositFryWagon : onDepositFryChest;
    const moveFryToBag = isWagon ? onWithdrawFryWagon : onWithdrawFryChest;
    for (const sp of FISH_SPECIES_LIST) {
      const inBag = hud.inventory.fingerlingsBySpecies?.[sp] ?? 0;
      const inTgt = targetStore.fingerlingsBySpecies?.[sp] ?? 0;
      const label = FISH_DEFS[sp].fingerlingName;
      if (inBag > 0) {
        bList.push({
          key: `f_${sp}`,
          label,
          qty: inBag,
          icon: 'fish',
          disabled: !moveFryToTarget || (inTgt <= 0 && targetUsed >= targetMax),
          onMoveOne: () => moveFryToTarget?.(sp, 1),
          onMoveAll: inBag > 1 ? () => moveFryToTarget?.(sp, inBag) : undefined,
        });
      }
      if (inTgt > 0) {
        tList.push({
          key: `f_${sp}`,
          label,
          qty: inTgt,
          icon: 'fish',
          disabled: !moveFryToBag || (inBag <= 0 && hud.inventorySlotsUsed >= hud.inventorySlotsMax),
          onMoveOne: () => moveFryToBag?.(sp, 1),
          onMoveAll: inTgt > 1 ? () => moveFryToBag?.(sp, inTgt) : undefined,
        });
      }
    }

    // 5. Supplies (arrows, torches, oil, cloth, keys)
    for (const { key, label } of STASH_SUPPLY_ITEMS) {
      const inBag = getBagSupplyQty(hud, key);
      const inTgt = targetStore[key] ?? 0;
      const icon: SlotIcon = key === 'oilCount' ? 'water' : key === 'arrows' || key === 'fireArrows' ? 'sword' : 'box';
      if (inBag > 0) {
        bList.push({
          key: `sup_${key}`,
          label,
          qty: inBag,
          icon,
          disabled: !onDepositSupply || (inTgt <= 0 && targetUsed >= targetMax),
          onMoveOne: () => onDepositSupply?.(target, key, 1),
          onMoveAll: inBag > 1 ? () => onDepositSupply?.(target, key, inBag) : undefined,
        });
      }
      if (inTgt > 0) {
        tList.push({
          key: `sup_${key}`,
          label,
          qty: inTgt,
          icon,
          disabled: !onWithdrawSupply || (inBag <= 0 && hud.inventorySlotsUsed >= hud.inventorySlotsMax),
          onMoveOne: () => onWithdrawSupply?.(target, key, 1),
          onMoveAll: inTgt > 1 ? () => onWithdrawSupply?.(target, key, inTgt) : undefined,
        });
      }
    }

    // 6. Cooked Food
    for (const rec of COOKING_RECIPES) {
      const inBag = hud.cookedFoods?.[rec.id] ?? 0;
      const inTgt = targetStore.cookedFoods?.[rec.id] ?? 0;
      if (inBag > 0) {
        bList.push({
          key: `ck_${rec.id}`,
          label: rec.name,
          qty: inBag,
          icon: 'food',
          disabled: !onDepositCookedFood || (inTgt <= 0 && targetUsed >= targetMax),
          onMoveOne: () => onDepositCookedFood?.(target, rec.id, 1),
          onMoveAll: inBag > 1 ? () => onDepositCookedFood?.(target, rec.id, inBag) : undefined,
        });
      }
      if (inTgt > 0) {
        tList.push({
          key: `ck_${rec.id}`,
          label: rec.name,
          qty: inTgt,
          icon: 'food',
          disabled: !onWithdrawCookedFood || (inBag <= 0 && hud.inventorySlotsUsed >= hud.inventorySlotsMax),
          onMoveOne: () => onWithdrawCookedFood?.(target, rec.id, 1),
          onMoveAll: inTgt > 1 ? () => onWithdrawCookedFood?.(target, rec.id, inTgt) : undefined,
        });
      }
    }

    // 7. Bakery Items
    for (const item of BAKERY_ITEMS) {
      const inBag = hud.bakeryItems?.[item.id] ?? 0;
      const inTgt = targetStore.bakeryItems?.[item.id] ?? 0;
      if (inBag > 0) {
        bList.push({
          key: `bk_${item.id}`,
          label: item.name,
          qty: inBag,
          icon: 'food',
          disabled: !onDepositBakeryItem || (inTgt <= 0 && targetUsed >= targetMax),
          onMoveOne: () => onDepositBakeryItem?.(target, item.id, 1),
          onMoveAll: inBag > 1 ? () => onDepositBakeryItem?.(target, item.id, inBag) : undefined,
        });
      }
      if (inTgt > 0) {
        tList.push({
          key: `bk_${item.id}`,
          label: item.name,
          qty: inTgt,
          icon: 'food',
          disabled: !onWithdrawBakeryItem || (inBag <= 0 && hud.inventorySlotsUsed >= hud.inventorySlotsMax),
          onMoveOne: () => onWithdrawBakeryItem?.(target, item.id, 1),
          onMoveAll: inTgt > 1 ? () => onWithdrawBakeryItem?.(target, item.id, inTgt) : undefined,
        });
      }
    }

    // 8. Crafted Weapons
    for (const cw of hud.craftedWeapons ?? []) {
      const isEquipped = hud.equippedCraftedId === cw.id;
      bList.push({
        key: `cw_${cw.id}`,
        label: cw.name,
        qty: 1,
        icon: 'sword',
        rarityBorder: getRarityBorder(cw.rarity),
        disabled: isEquipped || !onDepositCraftedWeapon || targetUsed >= targetMax,
        note: isEquipped ? 'Unequip first to store' : cw.rarity,
        onMoveOne: () => onDepositCraftedWeapon?.(target, cw.id),
      });
    }
    for (const cw of targetStore.weapons ?? []) {
      tList.push({
        key: `cw_${cw.id}`,
        label: cw.name,
        qty: 1,
        icon: 'sword',
        rarityBorder: getRarityBorder(cw.rarity),
        disabled: !onWithdrawCraftedWeapon || hud.inventorySlotsUsed >= hud.inventorySlotsMax,
        note: cw.rarity,
        onMoveOne: () => onWithdrawCraftedWeapon?.(target, cw.id),
      });
    }

    // 9. Standard Weapons
    for (const wId of (hud.unlockedWeapons ?? []).filter((w) => w !== 'unarmed')) {
      const isEquipped = hud.weapon === wId && !hud.equippedCraftedId;
      bList.push({
        key: `sw_${wId}`,
        label: WEAPONS[wId].name,
        qty: 1,
        icon: 'sword',
        disabled: isEquipped || !onDepositStandardWeapon || targetUsed >= targetMax,
        note: isEquipped ? 'Unequip first to store' : 'Standard weapon',
        onMoveOne: () => onDepositStandardWeapon?.(target, wId),
      });
    }
    for (const wId of targetStore.standardWeapons ?? []) {
      tList.push({
        key: `sw_${wId}`,
        label: WEAPONS[wId].name,
        qty: 1,
        icon: 'sword',
        disabled: !onWithdrawStandardWeapon || hud.inventorySlotsUsed >= hud.inventorySlotsMax,
        note: 'Standard weapon',
        onMoveOne: () => onWithdrawStandardWeapon?.(target, wId),
      });
    }

    return { bagSlots: bList, targetSlots: tList };
  }, [
    hud,
    targetStore,
    targetUsed,
    targetMax,
    target,
    isWagon,
    onMoveToTarget,
    onMoveToBag,
    onDepositMiscWagon,
    onDepositMiscChest,
    onWithdrawMiscWagon,
    onWithdrawMiscChest,
    onDepositSeedWagon,
    onDepositSeedChest,
    onWithdrawSeedWagon,
    onWithdrawSeedChest,
    onDepositFryWagon,
    onDepositFryChest,
    onWithdrawFryWagon,
    onWithdrawFryChest,
    onDepositSupply,
    onWithdrawSupply,
    onDepositCookedFood,
    onWithdrawCookedFood,
    onDepositBakeryItem,
    onWithdrawBakeryItem,
    onDepositCraftedWeapon,
    onWithdrawCraftedWeapon,
    onDepositStandardWeapon,
    onWithdrawStandardWeapon,
  ]);

  const activeItem =
    selected?.side === 'bag'
      ? bagSlots.find((s) => s.key === selected.key) ?? null
      : selected?.side === 'target'
        ? targetSlots.find((s) => s.key === selected.key) ?? null
        : null;

  const hasAnyBulk =
    TRANSFER_ITEMS.some(({ id }) => (hud.inventory[id] ?? 0) > 0) ||
    CROP_TYPES_LIST.some((ct) => (hud.inventory.seedsByCrop?.[ct] ?? 0) > 0);

  // Render the exact row×column dimensions matching each container's true slot capacity
  const bagEmptyCount = Math.max(0, hud.inventorySlotsMax - bagSlots.length);
  const targetEmptyCount = Math.max(0, targetMax - targetSlots.length);

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center p-2 sm:p-3.5 pt-[max(0.5rem,env(safe-area-inset-top))] pb-[max(0.5rem,env(safe-area-inset-bottom))] pl-[max(0.5rem,env(safe-area-inset-left))] pr-[max(0.5rem,env(safe-area-inset-right))]"
      style={{ backgroundColor: 'rgba(8, 12, 16, 0.84)' }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl max-h-[92dvh] flex flex-col rounded-xl border border-white/15 text-[#f2ede4] overflow-hidden shadow-2xl"
        style={{ backgroundColor: 'rgba(15, 20, 27, 0.98)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-white/10 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            {isWagon ? (
              <Truck className="w-5 h-5 text-amber-300 shrink-0" />
            ) : (
              <Box className="w-5 h-5 text-emerald-300 shrink-0" />
            )}
            <h2 className="font-display text-base sm:text-lg text-amber-200 tracking-wide whitespace-normal">
              Bag ↔ {isWagon ? 'Wagon Storage' : 'House Chest'}
            </h2>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            {hud.wagonTier > 0 && hud.nearHomeHouse && (
              <div className="flex rounded-lg overflow-hidden border border-white/15 text-[11px] font-semibold">
                <button
                  type="button"
                  onClick={() => {
                    setSelected(null);
                    onChangeTarget('chest');
                  }}
                  className={`px-2.5 py-1 cursor-pointer ${!isWagon ? 'bg-emerald-400 text-stone-950' : 'bg-white/5 text-stone-300'}`}
                >
                  Chest
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelected(null);
                    onChangeTarget('wagon');
                  }}
                  className={`px-2.5 py-1 cursor-pointer ${isWagon ? 'bg-amber-400 text-stone-950' : 'bg-white/5 text-stone-300'}`}
                >
                  Wagon
                </button>
              </div>
            )}
            <button
              type="button"
              disabled={!hasAnyBulk || targetUsed >= targetMax}
              onClick={onMoveAll}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap cursor-pointer ${
                hasAnyBulk && targetUsed < targetMax
                  ? isWagon
                    ? 'bg-amber-400 hover:bg-amber-300 text-stone-950'
                    : 'bg-emerald-400 hover:bg-emerald-300 text-stone-950'
                  : 'bg-white/5 text-stone-500 cursor-not-allowed'
              }`}
            >
              {isWagon ? 'Load All' : 'Store All'}
            </button>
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

        {/* Side-by-side Landscape 5-Column Grids */}
        <div className="flex-1 min-h-0 grid grid-cols-1 min-[500px]:grid-cols-2 gap-3 p-3 sm:p-3.5 overflow-y-auto min-[500px]:overflow-hidden">
          {/* Player Bag Grid */}
          <div className="flex flex-col min-h-0 gap-2">
            <div className="shrink-0">
              <div className="flex justify-between text-[11px] mb-1 tabular-nums">
                <span className="font-semibold text-amber-200">Player Bag</span>
                <span className={hud.inventorySlotsUsed >= hud.inventorySlotsMax ? 'text-red-300 font-bold' : 'text-stone-200'}>
                  {hud.inventorySlotsUsed}/{hud.inventorySlotsMax} slots
                </span>
              </div>
              <div className="h-1.5 rounded bg-black/60 overflow-hidden">
                <div
                  className="h-full transition-all duration-150"
                  style={{ width: `${bagPct}%`, backgroundColor: hud.inventorySlotsUsed >= hud.inventorySlotsMax ? '#ef4444' : '#f59e0b' }}
                />
              </div>
            </div>
            <div className="flex-1 min-h-[110px] overflow-y-auto viking-scroll pr-0.5">
              <div className="grid grid-cols-5 gap-1.5">
                {bagSlots.map((item) => {
                  const isSel = selected?.side === 'bag' && selected.key === item.key;
                  return (
                    <button
                      key={`bag_${item.key}`}
                      type="button"
                      onClick={() => setSelected(isSel ? null : { side: 'bag', key: item.key })}
                      title={`${item.label} (×${item.qty})`}
                      className={`relative aspect-square p-1 rounded border flex flex-col items-center justify-center transition-all cursor-pointer ${
                        isSel
                          ? 'border-amber-300 ring-2 ring-amber-400/75 bg-amber-500/15'
                          : `${item.rarityBorder ?? 'border-white/20'} bg-[#1b222c] hover:bg-[#232c38]`
                      } ${item.disabled ? 'opacity-65' : ''}`}
                    >
                      {renderSlotIcon(item.icon)}
                      <span className="mt-0.5 text-[8px] font-medium text-stone-300 leading-none truncate w-full text-center px-0.5">
                        {item.label}
                      </span>
                      <span className="absolute bottom-0.5 right-1 text-[10px] font-bold text-stone-100 tabular-nums leading-none">
                        {item.qty}
                      </span>
                    </button>
                  );
                })}
                {Array.from({ length: bagEmptyCount }).map((_, idx) => (
                  <div
                    key={`be_${idx}`}
                    className="aspect-square rounded border border-white/10 bg-black/30"
                    aria-hidden="true"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Chest / Wagon Storage Grid */}
          <div className="flex flex-col min-h-0 gap-2">
            <div className="shrink-0">
              <div className="flex justify-between text-[11px] mb-1 tabular-nums">
                <span className={`font-semibold ${isWagon ? 'text-amber-300' : 'text-emerald-300'}`}>
                  {isWagon ? 'Wagon Storage' : 'House Chest'}
                </span>
                <span className="text-stone-200">
                  {targetUsed}/{targetMax} slots
                </span>
              </div>
              <div className="h-1.5 rounded bg-black/60 overflow-hidden">
                <div
                  className="h-full transition-all duration-150"
                  style={{ width: `${tgtPct}%`, backgroundColor: isWagon ? '#fbbf24' : '#34d399' }}
                />
              </div>
            </div>
            <div className="flex-1 min-h-[110px] overflow-y-auto viking-scroll pr-0.5">
              <div className="grid grid-cols-5 gap-1.5">
                {targetSlots.map((item) => {
                  const isSel = selected?.side === 'target' && selected.key === item.key;
                  return (
                    <button
                      key={`tgt_${item.key}`}
                      type="button"
                      onClick={() => setSelected(isSel ? null : { side: 'target', key: item.key })}
                      title={`${item.label} (×${item.qty})`}
                      className={`relative aspect-square p-1 rounded border flex flex-col items-center justify-center transition-all cursor-pointer ${
                        isSel
                          ? isWagon
                            ? 'border-amber-300 ring-2 ring-amber-400/75 bg-amber-500/15'
                            : 'border-emerald-300 ring-2 ring-emerald-400/75 bg-emerald-500/15'
                          : `${item.rarityBorder ?? 'border-white/20'} bg-[#1b222c] hover:bg-[#232c38]`
                      } ${item.disabled ? 'opacity-65' : ''}`}
                    >
                      {renderSlotIcon(item.icon)}
                      <span className="mt-0.5 text-[8px] font-medium text-stone-300 leading-none truncate w-full text-center px-0.5">
                        {item.label}
                      </span>
                      <span className="absolute bottom-0.5 right-1 text-[10px] font-bold text-stone-100 tabular-nums leading-none">
                        {item.qty}
                      </span>
                    </button>
                  );
                })}
                {Array.from({ length: targetEmptyCount }).map((_, idx) => (
                  <div
                    key={`te_${idx}`}
                    className="aspect-square rounded border border-white/10 bg-black/30"
                    aria-hidden="true"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Selected Slot Action Bar */}
        <div className="px-4 py-2.5 border-t border-white/10 bg-black/35 flex flex-wrap items-center justify-between gap-2 shrink-0">
          {!activeItem || !selected ? (
            <div className="text-xs text-stone-400">
              Tap any slot in your Bag or {targetLabel} to transfer items.
            </div>
          ) : (
            <>
              <div className="min-w-0">
                <div className="text-xs font-bold text-stone-100 truncate">
                  {activeItem.label} <span className="text-amber-300 tabular-nums">×{activeItem.qty}</span>
                  <span className="ml-1.5 text-[10px] font-normal text-stone-400">
                    ({selected.side === 'bag' ? 'In Bag' : `In ${targetLabel}`})
                  </span>
                </div>
                {activeItem.note && <div className="text-[10px] text-amber-300/90">{activeItem.note}</div>}
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  disabled={activeItem.disabled}
                  onClick={() => {
                    activeItem.onMoveOne();
                    if (activeItem.qty <= 1) setSelected(null);
                  }}
                  className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                    !activeItem.disabled
                      ? selected.side === 'bag'
                        ? isWagon
                          ? 'bg-amber-400 hover:bg-amber-300 text-stone-950'
                          : 'bg-emerald-400 hover:bg-emerald-300 text-stone-950'
                        : 'bg-amber-400 hover:bg-amber-300 text-stone-950'
                      : 'bg-white/10 text-stone-500 cursor-not-allowed'
                  }`}
                >
                  {selected.side === 'bag' ? (
                    <>
                      <span>Store 1</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  ) : (
                    <>
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Take 1</span>
                    </>
                  )}
                </button>
                {activeItem.onMoveAll && (
                  <button
                    type="button"
                    disabled={activeItem.disabled}
                    onClick={() => {
                      activeItem.onMoveAll?.();
                      setSelected(null);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                      !activeItem.disabled
                        ? 'bg-white/15 hover:bg-white/25 text-stone-100'
                        : 'bg-white/5 text-stone-500 cursor-not-allowed'
                    }`}
                  >
                    {selected.side === 'bag' ? 'Store All' : 'Take All'}
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
