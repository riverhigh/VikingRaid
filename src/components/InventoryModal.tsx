import { useMemo, useState } from 'react';
import { CoinDisplay } from './CoinDisplay';
import {
  AlertTriangle,
  ArrowDown,
  Axe,
  Backpack,
  Coins,
  Droplets,
  Egg,
  Fish,
  Flame,
  Footprints,
  Gem,
  Hand,
  Hammer,
  Package,
  Shield,
  Sparkles,
  Sprout,
  Swords,
  Trash2,
  Utensils,
  X,
} from 'lucide-react';
import {
  ALLOY_DEFS,
  AlloyKey,
  ARMOR_DEFS,
  ARMOR_STAT_BONUSES,
  ArmorId,
  ARROW_TYPE_DEFS,
  ARROW_TYPE_LIST,
  BAKERY_ITEMS,
  BakeryItemId,
  BOOTS_DEFS,
  BootsId,
  CARGO_WEIGHTS,
  COOKING_RECIPES,
  CookedFoodId,
  CROP_DEFS,
  CROP_TYPES_LIST,
  DroppableItemKey,
  FISH_DEFS,
  FISH_SPECIES_LIST,
  FISHING_ROD_MAX_USES,
  formatStatBonusSummary,
  GAUNTLETS_DEFS,
  GauntletsId,
  HELMET_DEFS,
  HelmetId,
  HotbarSlotConfig,
  HudSnapshot,
  InventoryCategory,
  isMythicRelicItem,
  isRarityRepairable,
  checkWieldCondition,
  MEAT_DEFS,
  MEAT_SPECIES_LIST,
  MERGE_RECIPES,
  MergeRecipeId,
  MYTHIC_RELIC_DEFS,
  migrateWeaponRarity,
  OffHandItemId,
  SEED_WEIGHT,
  SpecialArrowType,
  StashItemKey,
  UNIQUE_PERK_DEFS,
  UniquePerkId,
  WEAPON_RARITY_DEFS,
  WEAPON_STAT_BONUSES,
  WeaponId,
  WeaponRarity,
  WEAPONS,
} from '../game/types';

interface InventoryModalProps {
  hud: HudSnapshot;
  onClose: () => void;
  onSelectWeapon: (w: WeaponId) => void;
  onEquipCrafted: (id: string) => void;
  onBuyOrEquipArmor: (a: ArmorId) => void;
  onBuyOrEquipGear: (slot: 'helmet' | 'boots' | 'gauntlets', id: string) => void;
  onEquipOffHand: (id: OffHandItemId) => void;
  onUnequip: (slot: 'weapon' | 'armor' | 'helmet' | 'boots' | 'gauntlets' | 'offHand') => void;
  onEatCooked: (id: CookedFoodId) => void;
  onEatBakery?: (id: BakeryItemId) => void;
  onDrinkWaterskin: () => void;
  onDropItem: (itemKey: DroppableItemKey, qty: number) => void;
  onSetHotbarSlot: (index: number, slot: HotbarSlotConfig) => void;
  onOpenTransfer?: (target: 'chest' | 'wagon') => void;
  onMergeItem?: (recipeId: MergeRecipeId) => void;
  onToggleHoldTorch?: () => void;
  onUnsealRelic?: (id: string) => void;
  initialCategory?: Exclude<InventoryCategory, 'all'>;
}

interface UnifiedBagItem {
  key: string;
  category: Exclude<InventoryCategory, 'all'>;
  name: string;
  qty: number;
  weightEach: number;
  slotsEach?: number;
  rarity: WeaponRarity;
  subtitle: string;
  statsText?: string;
  scalingText?: string;
  perkId?: UniquePerkId;
  durabilityText?: string;
  origin?: string;
  sellValue?: number;
  equipped?: boolean;
  dropKey?: DroppableItemKey;
  hotbarConfig?: HotbarSlotConfig;
  icon: 'sword' | 'axe' | 'shield' | 'helm' | 'boots' | 'hand' | 'food' | 'water' | 'seed' | 'crop' | 'wood' | 'ore' | 'hide' | 'fish' | 'egg' | 'gem' | 'box';
  onPrimaryAction?: () => void;
  primaryLabel?: string;
  unequipSlot?: 'weapon' | 'armor' | 'helmet' | 'boots' | 'gauntlets' | 'offHand';
  wieldNote?: string;
  wieldLocked?: boolean;
  isMjolnir?: boolean;
  isRelic?: boolean;
  sealed?: boolean;
  awakened?: boolean;
  relicPassive?: string;
  canUnseal?: boolean;
  onUnseal?: () => void;
}

const CATEGORY_TABS: { id: Exclude<InventoryCategory, 'all'>; label: string }[] = [
  { id: 'gear', label: 'Gear' },
  { id: 'food', label: 'Food & Water' },
  { id: 'seeds', label: 'Seeds & Crops' },
  { id: 'materials', label: 'Materials' },
  { id: 'merge', label: 'Merge' },
  { id: 'misc', label: 'Misc & Fry' },
];

function renderItemIcon(icon: UnifiedBagItem['icon']) {
  const cls = 'w-4 h-4 shrink-0';
  switch (icon) {
    case 'sword': return <Swords className={`${cls} text-amber-300`} />;
    case 'axe': return <Axe className={`${cls} text-orange-300`} />;
    case 'shield': return <Shield className={`${cls} text-sky-300`} />;
    case 'helm': return <Shield className={`${cls} text-slate-200`} />;
    case 'boots': return <Footprints className={`${cls} text-emerald-300`} />;
    case 'hand': return <Hand className={`${cls} text-amber-200`} />;
    case 'food': return <Utensils className={`${cls} text-orange-300`} />;
    case 'water': return <Droplets className={`${cls} text-sky-400`} />;
    case 'seed': return <Sprout className={`${cls} text-emerald-400`} />;
    case 'crop': return <Sprout className={`${cls} text-amber-300`} />;
    case 'wood': return <Hammer className={`${cls} text-amber-500`} />;
    case 'ore': return <Gem className={`${cls} text-slate-300`} />;
    case 'hide': return <Package className={`${cls} text-amber-700`} />;
    case 'fish': return <Fish className={`${cls} text-teal-300`} />;
    case 'egg': return <Egg className={`${cls} text-amber-100`} />;
    case 'gem': return <Sparkles className={`${cls} text-teal-300`} />;
    default: return <Package className={`${cls} text-stone-300`} />;
  }
}

export function InventoryModal({
  hud,
  onClose,
  onSelectWeapon,
  onEquipCrafted,
  onBuyOrEquipArmor,
  onBuyOrEquipGear,
  onEquipOffHand,
  onUnequip,
  onEatCooked,
  onEatBakery,
  onDrinkWaterskin,
  onDropItem,
  onSetHotbarSlot,
  onOpenTransfer,
  onMergeItem,
  onToggleHoldTorch,
  onUnsealRelic,
  initialCategory,
}: InventoryModalProps) {
  const [category, setCategory] = useState<Exclude<InventoryCategory, 'all'>>(initialCategory ?? 'gear');
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [mobileView, setMobileView] = useState<'bag' | 'equip'>('bag');

  const items = useMemo<UnifiedBagItem[]>(() => {
    const list: UnifiedBagItem[] = [];

    // Crafted Weapons (leave the bag while equipped — shown on Equipment paper-doll)
    for (const cw of hud.craftedWeapons ?? []) {
      const isEq = hud.equippedCraftedId === cw.id;
      if (isEq) continue;
      const rarity = migrateWeaponRarity(cw.rarity);
      const rDef = WEAPON_RARITY_DEFS[rarity];
      const maxDur = cw.maxDurability ?? rDef.durability;
      const curDur = cw.durability ?? maxDur;
      const broken = curDur <= 0;
      const repairable = isRarityRepairable(rarity);
      const scalingParts: string[] = [];
      if (cw.weaponType === 'bow') {
        scalingParts.push(`Vel ×${rDef.bowSpeedMult.toFixed(2)}`);
        scalingParts.push(`Range ×${rDef.bowRangeMult.toFixed(2)}`);
        scalingParts.push(`Drop ${Math.round((1 - rDef.bowGravityMult) * 100)}% less`);
      } else {
        if (rDef.attackSpeedMult > 1) scalingParts.push(`Spd ×${rDef.attackSpeedMult.toFixed(2)}`);
        if (rDef.armorPenBonus > 0) scalingParts.push(`+${Math.round(rDef.armorPenBonus * 100)}% Pen`);
        if (rDef.critBonus > 0) scalingParts.push(`+${Math.round(rDef.critBonus * 100)}% Crit`);
      }
      const isRelic = isMythicRelicItem(cw);
      const relicDef = cw.relicId ? MYTHIC_RELIC_DEFS[cw.relicId] : cw.isMjolnir ? MYTHIC_RELIC_DEFS.mjolnir : undefined;
      const farmReady =
        (hud.penTier ?? 1) >= 2 ||
        (hud.coopTier ?? 1) >= 2 ||
        (hud.pondTier ?? 1) >= 2 ||
        Boolean(hud.penBuilt && hud.coopBuilt && hud.pondBuilt);
      const wieldCheck = checkWieldCondition(cw, {
        str: hud.stats.str + hud.statBonuses.str,
        def: hud.stats.def + hud.statBonuses.def,
        spd: hud.stats.spd + hud.statBonuses.spd,
        dex: hud.stats.dex + hud.statBonuses.dex,
        int: (hud.stats.int ?? 10) + (hud.statBonuses.int ?? 0),
        battleLevel: hud.playerLevel,
        reputation: hud.reputation,
        smithRank: hud.smithRank,
        archery: hud.mastery.archery ?? 1,
        shield: hud.mastery.shield ?? 1,
        sword: hud.mastery.sword ?? 1,
        huntsWon: hud.huntsWon ?? 0,
        raidsWon: (hud.raidsWon ?? 0) + (hud.earlRaidsCompleted ?? 0),
        soloCaveCleared: (hud.soloCaveClears ?? 0) > 0,
        farmReady,
      });
      const isSealed = Boolean(cw.sealed);
      const isAwakened = Boolean(isRelic && !cw.sealed && (cw.awakened || hud.awakenedRelicIds?.includes(cw.relicId ?? 'mjolnir')));
      list.push({
        key: `crafted:${cw.id}`,
        category: 'gear',
        name: cw.name,
        qty: 1,
        weightEach: cw.weight,
        rarity,
        subtitle: broken
          ? repairable
            ? 'Broken — Repair at Smith'
            : 'Shattered'
          : isSealed
            ? `SEALED 1/1 Relic · ${cw.damage} DMG`
            : `${cw.damage} DMG · ${cw.quality}${repairable ? '' : ' · Non-repairable'}`,
        statsText: formatStatBonusSummary(WEAPON_STAT_BONUSES[cw.weaponType]),
        scalingText: scalingParts.length > 0 ? scalingParts.join(' · ') : undefined,
        perkId: cw.uniquePerk,
        durabilityText: isRelic ? 'Indestructible' : `${curDur}/${maxDur}`,
        origin: isSealed ? '???' : (cw.origin ?? relicDef?.originKnown ?? (rarity === 'Mythical' ? '???' : undefined)),
        sellValue: isRelic ? 0 : cw.sellValue,
        equipped: isEq,
        unequipSlot: isEq ? 'weapon' : undefined,
        icon: cw.weaponType === 'axe' ? 'axe' : 'sword',
        wieldNote: wieldCheck.req
          ? wieldCheck.ok
            ? isSealed
              ? 'All Conditions Met — Ready to Unseal!'
              : 'Wield Req Met'
            : `Req: ${wieldCheck.missing.join(', ')}`
          : undefined,
        wieldLocked: !wieldCheck.ok,
        isMjolnir: Boolean(cw.isMjolnir),
        isRelic,
        sealed: isSealed,
        awakened: isAwakened,
        relicPassive: relicDef?.passiveSummary,
        canUnseal: isSealed && wieldCheck.ok,
        onUnseal: isSealed && wieldCheck.ok && onUnsealRelic ? () => onUnsealRelic(cw.id) : undefined,
        primaryLabel: isEq ? 'UNEQUIP' : isSealed ? (wieldCheck.ok ? 'SEALED' : 'Locked Req') : broken ? 'Broken' : !wieldCheck.ok ? 'Locked Req' : 'EQUIP',
        onPrimaryAction: isEq ? () => onUnequip('weapon') : broken || isSealed ? undefined : () => onEquipCrafted(cw.id),
      });
    }

    // Standard Unlocked Weapons (Common tier — low durability, non-repairable; leave bag when equipped)
    for (const wId of hud.unlockedWeapons) {
      if (wId === 'unarmed') continue;
      const isEq = hud.weapon === wId && !hud.equippedCraftedId;
      if (isEq) continue;
      const w = WEAPONS[wId];
      const maxDur = WEAPON_RARITY_DEFS.Common.durability;
      const curDur = hud.normalWeaponDurability?.[wId] ?? maxDur;
      list.push({
        key: `weapon:${wId}`,
        category: 'gear',
        name: w.name,
        qty: 1,
        weightEach: w.weight,
        rarity: 'Common',
        subtitle: `${w.damage} DMG · Non-repairable`,
        statsText: formatStatBonusSummary(WEAPON_STAT_BONUSES[wId]),
        durabilityText: `${curDur}/${maxDur}`,
        sellValue: w.sellValue,
        equipped: isEq,
        unequipSlot: isEq ? 'weapon' : undefined,
        icon: wId === 'axe' ? 'axe' : 'sword',
        primaryLabel: isEq ? 'UNEQUIP' : 'EQUIP',
        onPrimaryAction: isEq ? () => onUnequip('weapon') : () => onSelectWeapon(wId),
      });
    }

    // Armors (leave bag when equipped)
    for (const aId of hud.ownedArmors) {
      if (aId === 'none') continue;
      const isEq = hud.armor === aId;
      if (isEq) continue;
      const a = ARMOR_DEFS[aId];
      list.push({
        key: `armor:${aId}`,
        category: 'gear',
        name: a.name,
        qty: 1,
        weightEach: a.weight,
        rarity: aId === 'plate' ? 'Legendary' : aId === 'mail' ? 'Rare' : 'Common',
        subtitle: `-${Math.round(a.defensePct * 100)}% Damage`,
        statsText: formatStatBonusSummary(ARMOR_STAT_BONUSES[aId]),
        sellValue: a.sellValue,
        equipped: isEq,
        unequipSlot: isEq ? 'armor' : undefined,
        icon: 'shield',
        primaryLabel: isEq ? 'UNEQUIP' : 'EQUIP',
        onPrimaryAction: isEq ? () => onUnequip('armor') : () => onBuyOrEquipArmor(aId),
      });
    }

    // Helmets / Boots / Gauntlets (leave bag when equipped)
    for (const hId of hud.ownedHelmets) {
      if (hId === 'none') continue;
      const isEq = hud.helmet === hId;
      if (isEq) continue;
      const h = HELMET_DEFS[hId as HelmetId];
      list.push({
        key: `helm:${hId}`,
        category: 'gear',
        name: h.name,
        qty: 1,
        weightEach: 2,
        rarity: hId === 'gjermundbu' ? 'Rare' : hId === 'iron_helm' ? 'Uncommon' : 'Common',
        subtitle: 'Headgear',
        statsText: formatStatBonusSummary(h.bonuses),
        sellValue: Math.round(h.cost * 0.55),
        equipped: false,
        icon: 'helm',
        primaryLabel: 'EQUIP',
        onPrimaryAction: () => onBuyOrEquipGear('helmet', hId),
      });
    }
    for (const bId of hud.ownedBoots) {
      if (bId === 'none') continue;
      const isEq = hud.boots === bId;
      if (isEq) continue;
      const b = BOOTS_DEFS[bId as BootsId];
      list.push({
        key: `boots:${bId}`,
        category: 'gear',
        name: b.name,
        qty: 1,
        weightEach: 1.5,
        rarity: bId === 'iron_greaves' ? 'Rare' : 'Common',
        subtitle: 'Footwear',
        statsText: formatStatBonusSummary(b.bonuses),
        sellValue: Math.round(b.cost * 0.55),
        equipped: false,
        icon: 'boots',
        primaryLabel: 'EQUIP',
        onPrimaryAction: () => onBuyOrEquipGear('boots', bId),
      });
    }
    for (const gId of hud.ownedGauntlets) {
      if (gId === 'none') continue;
      const isEq = hud.gauntlets === gId;
      if (isEq) continue;
      const g = GAUNTLETS_DEFS[gId as GauntletsId];
      list.push({
        key: `gaunt:${gId}`,
        category: 'gear',
        name: g.name,
        qty: 1,
        weightEach: 1,
        rarity: gId === 'steel_gauntlets' ? 'Rare' : 'Common',
        subtitle: 'Hands',
        statsText: formatStatBonusSummary(g.bonuses),
        sellValue: Math.round(g.cost * 0.55),
        equipped: isEq,
        unequipSlot: isEq ? 'gauntlets' : undefined,
        icon: 'hand',
        primaryLabel: isEq ? 'UNEQUIP' : 'EQUIP',
        onPrimaryAction: isEq ? () => onUnequip('gauntlets') : () => onBuyOrEquipGear('gauntlets', gId),
      });
    }

    // Off-Hand tools (Waterskin & Fishing Rod)
    list.push({
      key: 'tool:waterskin',
      category: 'food',
      name: `Waterskin (${hud.inventory.waterCharges}/6)`,
      qty: hud.inventory.waterCharges,
      weightEach: 0.5,
      rarity: 'Common',
      subtitle: 'Restores +38% Thirst',
      equipped: hud.offHand === 'waterskin',
      icon: 'water',
      primaryLabel: hud.inventory.waterCharges > 0 ? 'Drink' : 'Empty',
      onPrimaryAction: hud.inventory.waterCharges > 0 ? onDrinkWaterskin : undefined,
      hotbarConfig: { kind: 'water', id: 'waterskin', label: 'Water' },
    });
    if (hud.hasFishingRod && hud.fishingRodDurability > 0) {
      list.push({
        key: 'tool:fishing_rod',
        category: 'misc',
        name: 'Harbor Fishing Rod',
        qty: 1,
        weightEach: 1,
        rarity: 'Common',
        subtitle: 'Use at the Harbor Pier or Boat',
        durabilityText: `${hud.fishingRodDurability}/${FISHING_ROD_MAX_USES} uses`,
        equipped: hud.offHand === 'fishing_rod',
        icon: 'fish',
        primaryLabel: hud.offHand === 'fishing_rod' ? 'UNEQUIP' : 'EQUIP',
        onPrimaryAction:
          hud.offHand === 'fishing_rod'
            ? () => onUnequip('offHand')
            : () => onEquipOffHand('fishing_rod'),
      });
    }

    // Cooked Food
    for (const rec of COOKING_RECIPES) {
      const qty = hud.cookedFoods?.[rec.id] ?? 0;
      if (qty <= 0) continue;
      list.push({
        key: `cooked:${rec.id}`,
        category: 'food',
        name: rec.name,
        qty,
        weightEach: 1,
        slotsEach: 1,
        rarity: rec.vigorSeconds >= 120 ? 'Rare' : 'Common',
        subtitle: `+${rec.hpRestore} HP · +${rec.hungerRestore} Food`,
        icon: 'food',
        dropKey: `cooked:${rec.id}`,
        primaryLabel: 'Eat',
        onPrimaryAction: () => onEatCooked(rec.id),
        hotbarConfig: { kind: 'food', id: rec.id, label: rec.name.split(' ')[0] },
      });
    }

    // Bakery Goods (packed from Ingrid's East-Road Bakery)
    for (const item of BAKERY_ITEMS) {
      const qty = hud.bakeryItems?.[item.id] ?? 0;
      if (qty <= 0) continue;
      list.push({
        key: `bakery:${item.id}`,
        category: 'food',
        name: item.name,
        qty,
        weightEach: 0.6,
        slotsEach: 1,
        rarity: item.vigorSeconds >= 60 ? 'Uncommon' : 'Common',
        subtitle: `+${item.hpRestore} HP · +${item.hungerRestore} Food${item.thirstRestore > 0 ? ` · +${item.thirstRestore} Drink` : ''}${item.vigorSeconds > 0 ? ` · ${item.vigorSeconds}s Vigor` : ''}`,
        icon: 'food',
        primaryLabel: 'Eat',
        onPrimaryAction: onEatBakery ? () => onEatBakery(item.id) : undefined,
      });
    }

    // Raw Food & Produce (tiered meat hierarchy + plucked chicken)
    const meatBySp = hud.inventory.meatBySpecies ?? {};
    const hasTypedMeat = MEAT_SPECIES_LIST.some((sp) => (meatBySp[sp] ?? 0) > 0);
    if (hasTypedMeat) {
      for (const sp of MEAT_SPECIES_LIST) {
        const q = meatBySp[sp] ?? 0;
        if (q <= 0) continue;
        const def = MEAT_DEFS[sp];
        list.push({
          key: `meat:${sp}`,
          category: 'food',
          name: def.label,
          qty: q,
          weightEach: 0,
          slotsEach: 1,
          rarity: sp === 'bear' ? 'Rare' : sp === 'wolf' || sp === 'boar' ? 'Uncommon' : 'Common',
          subtitle: 'Cook over campfire or sell at Butcher',
          icon: 'food',
          dropKey: 'meat',
          sellValue: def.sellPrice,
        });
      }
    } else if (hud.inventory.meat > 0) {
      list.push({
        key: 'inv:meat', category: 'food', name: 'Raw Meat', qty: hud.inventory.meat,
        weightEach: 0, slotsEach: 1, rarity: 'Common', subtitle: 'Cook over campfire',
        icon: 'food', dropKey: 'meat', sellValue: 34,
      });
    }
    if ((hud.inventory.pluckedChickens ?? 0) > 0) {
      list.push({
        key: 'inv:pluckedChickens',
        category: 'food',
        name: 'Plucked Chicken',
        qty: hud.inventory.pluckedChickens ?? 0,
        weightEach: 0,
        slotsEach: 1,
        rarity: 'Common',
        subtitle: 'Roast at campfire or sell at Butcher',
        icon: 'food',
        sellValue: 38,
      });
    }
    if ((hud.inventory.eggs ?? 0) > 0) {
      list.push({
        key: 'inv:eggs', category: 'food', name: 'Fresh Eggs', qty: hud.inventory.eggs,
        weightEach: 0, slotsEach: 1, rarity: 'Common', subtitle: 'Cook omelette/boiled or sell',
        icon: 'egg', dropKey: 'eggs', sellValue: 15,
      });
    }
    if (hud.inventory.fish > 0) {
      list.push({
        key: 'inv:fish', category: 'food', name: 'Fresh Fish', qty: hud.inventory.fish,
        weightEach: 0, slotsEach: 1, rarity: 'Common', subtitle: 'Cook or sell at harbor',
        icon: 'fish', dropKey: 'fish', sellValue: 28,
      });
    }

    // Seeds & Crops
    for (const ct of CROP_TYPES_LIST) {
      const sQty = hud.inventory.seedsByCrop?.[ct] ?? 0;
      if (sQty > 0) {
        list.push({
          key: `seed:${ct}`, category: 'seeds', name: CROP_DEFS[ct].seedName, qty: sQty,
          weightEach: SEED_WEIGHT, slotsEach: 1, rarity: 'Common', subtitle: `Grows in ${CROP_DEFS[ct].growDays}d · Storable`,
          icon: 'seed',
        });
      }
      const cQty = hud.inventory.cropsByType?.[ct] ?? 0;
      if (cQty > 0) {
        list.push({
          key: `crop:${ct}`, category: 'seeds', name: CROP_DEFS[ct].name, qty: cQty,
          weightEach: CROP_DEFS[ct].weight, slotsEach: 1, rarity: 'Common', subtitle: 'Harvested crop',
          icon: 'crop', sellValue: CROP_DEFS[ct].sellPrice,
        });
      }
    }
    if (hud.inventory.crops > 0 && CROP_TYPES_LIST.every((ct) => (hud.inventory.cropsByType?.[ct] ?? 0) === 0)) {
      list.push({
        key: 'inv:crops', category: 'seeds', name: 'Mixed Crops', qty: hud.inventory.crops,
        weightEach: CARGO_WEIGHTS.crops, slotsEach: 1, rarity: 'Common', subtitle: 'Haul to market or chest',
        icon: 'crop', dropKey: 'crops', sellValue: 26,
      });
    }

    // Materials
    const matDefs: { k: StashItemKey; name: string; icon: UnifiedBagItem['icon']; sell: number; sub: string }[] = [
      { k: 'wood', name: 'Timber Wood', icon: 'wood', sell: 5, sub: 'Heavy building & forge timber' },
      { k: 'ore', name: 'Iron Ore', icon: 'ore', sell: 15, sub: 'Dense ore for forging blades' },
      { k: 'hides', name: 'Animal Hides', icon: 'hide', sell: 48, sub: 'Thick leather & forge material' },
      { k: 'feed', name: 'Animal Feed', icon: 'box', sell: 3, sub: 'Livestock, coop & pond feed' },
      { k: 'plunder', name: 'Plunder Goods', icon: 'gem', sell: 1, sub: 'Raid loot ready to trade' },
    ];
    for (const m of matDefs) {
      const q = hud.inventory[m.k] ?? 0;
      if (q > 0) {
        list.push({
          key: `inv:${m.k}`, category: 'materials', name: m.name, qty: q,
          weightEach: 0, slotsEach: 1, rarity: m.k === 'hides' ? 'Uncommon' : 'Common',
          subtitle: m.sub, icon: m.icon, dropKey: m.k, sellValue: m.sell,
        });
      }
    }

    // Pond Fingerlings (count toward Item Slots!)
    for (const sp of FISH_SPECIES_LIST) {
      const fQty = hud.inventory.fingerlingsBySpecies?.[sp] ?? 0;
      if (fQty > 0) {
        list.push({
          key: `fry:${sp}`,
          category: 'misc',
          name: FISH_DEFS[sp].fingerlingName,
          qty: fQty,
          weightEach: 0,
          slotsEach: 1,
          rarity: FISH_DEFS[sp].isRare ? 'Rare' : 'Common',
          subtitle: 'Stock into Fish Pond (takes bag slot)',
          icon: 'fish',
        });
      }
    }

    // Quiver Arrows
    if ((hud.inventory.arrows ?? 0) > 0) {
      list.push({
        key: 'inv:arrows',
        category: 'misc',
        name: 'Quiver Arrows',
        qty: hud.inventory.arrows ?? 0,
        weightEach: 0,
        slotsEach: 0,
        rarity: 'Common',
        subtitle: 'Ignite with a lit torch for 2× DMG',
        icon: 'sword',
      });
    }

    // Torches & Crafting Supplies
    const totalTorches = (hud.torchState?.lit ?? 0) + (hud.torchState?.unlit ?? 0);
    if (totalTorches > 0) {
      list.push({
        key: 'inv:torches',
        category: 'misc',
        name: 'Fire Torch',
        qty: totalTorches,
        weightEach: 0,
        slotsEach: 1,
        rarity: 'Uncommon',
        subtitle: `${hud.torchState.lit} lit · Equip from Weapon Wheel`,
        icon: 'gem',
        primaryLabel: hud.torchState.holding !== 'none' ? 'Stow' : 'Hold',
        onPrimaryAction: onToggleHoldTorch,
      });
    }
    if ((hud.oilCount ?? 0) > 0) {
      list.push({
        key: 'inv:oil',
        category: 'materials',
        name: 'Rendered Oil',
        qty: hud.oilCount ?? 0,
        weightEach: 0,
        slotsEach: 1,
        rarity: 'Common',
        subtitle: 'Used to craft Fire Torches',
        icon: 'water',
      });
    }
    if ((hud.clothCount ?? 0) > 0) {
      list.push({
        key: 'inv:cloth',
        category: 'materials',
        name: 'Cloth Rags',
        qty: hud.clothCount ?? 0,
        weightEach: 0,
        slotsEach: 1,
        rarity: 'Common',
        subtitle: 'Used to craft Fire Torches',
        icon: 'hide',
      });
    }
    if ((hud.runicKeys ?? 0) > 0) {
      list.push({
        key: 'inv:runicKeys',
        category: 'misc',
        name: 'Runic Key',
        qty: hud.runicKeys ?? 0,
        weightEach: 0,
        slotsEach: 1,
        rarity: 'Rare',
        subtitle: 'Opens locked cave vaults',
        icon: 'gem',
      });
    }

    // Iron Pickaxe
    if (hud.hasPickaxe) {
      list.push({
        key: 'inv:pickaxe',
        category: 'misc',
        name: 'Iron Pickaxe',
        qty: 1,
        weightEach: 0,
        slotsEach: 1,
        rarity: 'Uncommon',
        subtitle: 'Required to mine ore veins & rare minerals',
        icon: 'axe',
      });
    }

    // Rare Cave Ores & Hybrid Alloys
    const rareOreEntries: { key: string; name: string; qty: number; rarity: WeaponRarity; sub: string }[] = [
      { key: 'inv:mithrilOre', name: 'Mithril Ore', qty: hud.mithrilOre ?? 0, rarity: 'Rare', sub: 'High-tier silver-blue ore · Smelt alloys or craft arrows' },
      { key: 'inv:adamantiumOre', name: 'Adamantium Ore', qty: hud.adamantiumOre ?? 0, rarity: 'Legendary', sub: 'Ultra-dense dark ore · Smelt alloys or craft arrows' },
      { key: 'inv:frostCrystal', name: 'Frost Crystal', qty: hud.frostCrystal ?? 0, rarity: 'Rare', sub: 'Chilled cave crystal · Craft Ice Arrows' },
      { key: 'inv:moonOre', name: 'Moon Ore', qty: hud.moonOre ?? 0, rarity: 'Mythical', sub: 'Dropped solely by the Moonlight Golem' },
      { key: 'inv:mithrilSteelAlloy', name: ALLOY_DEFS.mithrilSteelAlloy.label, qty: hud.mithrilSteelAlloy ?? 0, rarity: 'Rare', sub: `+${ALLOY_DEFS.mithrilSteelAlloy.bonusDamage} DMG · +${ALLOY_DEFS.mithrilSteelAlloy.bonusDurability} Dur at Blacksmith` },
      { key: 'inv:adamantMithrilAlloy', name: ALLOY_DEFS.adamantMithrilAlloy.label, qty: hud.adamantMithrilAlloy ?? 0, rarity: 'Legendary', sub: `+${ALLOY_DEFS.adamantMithrilAlloy.bonusDamage} DMG · +${ALLOY_DEFS.adamantMithrilAlloy.bonusDurability} Dur at Blacksmith` },
      { key: 'inv:lunarAdamantAlloy', name: ALLOY_DEFS.lunarAdamantAlloy.label, qty: hud.lunarAdamantAlloy ?? 0, rarity: 'Mythical', sub: `+${ALLOY_DEFS.lunarAdamantAlloy.bonusDamage} DMG · +${ALLOY_DEFS.lunarAdamantAlloy.bonusDurability} Dur at Blacksmith` },
    ];
    for (const r of rareOreEntries) {
      if (r.qty > 0) {
        list.push({
          key: r.key,
          category: 'materials',
          name: r.name,
          qty: r.qty,
          weightEach: 0,
          slotsEach: 1,
          rarity: r.rarity,
          subtitle: r.sub,
          icon: r.key.includes('Alloy') ? 'gem' : 'ore',
        });
      }
    }

    // Special Craftable Arrows
    for (const at of ARROW_TYPE_LIST) {
      if (at === 'standard') continue;
      const qty = hud.specialArrows?.[at as SpecialArrowType] ?? 0;
      if (qty > 0) {
        const def = ARROW_TYPE_DEFS[at];
        list.push({
          key: `arrow:${at}`,
          category: 'misc',
          name: def.label,
          qty,
          weightEach: 0,
          slotsEach: 1,
          rarity: at === 'lunar' ? 'Mythical' : at === 'adamant' ? 'Legendary' : 'Rare',
          subtitle: `${def.dmgMult}× DMG · ${def.note}`,
          icon: 'sword',
        });
      }
    }

    // Exotic / Misc
    if (hud.exoticIngots > 0) {
      list.push({
        key: 'exotic:sky_ingot', category: 'misc', name: 'Sky-Iron Ingot', qty: hud.exoticIngots,
        weightEach: 0, slotsEach: 1, rarity: 'Mythical', subtitle: 'Boosts forge rarity odds',
        icon: 'gem', sellValue: 110,
      });
    }
    if (hud.exoticSpices > 0) {
      list.push({
        key: 'exotic:spice', category: 'misc', name: 'Saffron & Silk Dyes', qty: hud.exoticSpices,
        weightEach: 0, slotsEach: 1, rarity: 'Rare', subtitle: 'Luxury trade cargo',
        icon: 'gem', sellValue: 185,
      });
    }
    if (hud.hasVarangianCloak) {
      list.push({
        key: 'exotic:cloak', category: 'misc', name: 'Varangian Mantle', qty: 1,
        weightEach: 0, slotsEach: 0, rarity: 'Legendary', subtitle: '+20 Max HP · +3 DEF · +2 SPD · +2 DEX',
        equipped: true, icon: 'shield',
      });
    }

    return list;
  }, [hud, onBuyOrEquipArmor, onBuyOrEquipGear, onDrinkWaterskin, onEatBakery, onEatCooked, onEquipCrafted, onEquipOffHand, onSelectWeapon, onUnequip, onUnsealRelic]);

  const filtered = items.filter((i) => i.category === category);
  const selected = items.find((i) => i.key === selectedKey) ?? null;

  const slotPct = Math.min(100, (hud.inventorySlotsUsed / Math.max(1, hud.inventorySlotsMax)) * 100);

  const equippedCrafted = hud.equippedCraftedId
    ? hud.craftedWeapons.find((c) => c.id === hud.equippedCraftedId) ?? null
    : null;

  const ownedBows = hud.craftedWeapons.filter((c) => c.weaponType === 'bow');
  const hasStdBow = hud.unlockedWeapons.includes('bow');
  const equippedBow =
    equippedCrafted && equippedCrafted.weaponType === 'bow'
      ? equippedCrafted.name
      : hud.weapon === 'bow'
        ? WEAPONS.bow.name
        : ownedBows[0]?.name ?? (hasStdBow ? WEAPONS.bow.name : 'None');

  const paperDollSlots: {
    label: string;
    itemName: string;
    bonus?: string;
    slotKey: 'weapon' | 'offHand' | 'helmet' | 'armor' | 'gauntlets' | 'boots';
    filled: boolean;
    icon: UnifiedBagItem['icon'];
    quickAction?: () => void;
    quickLabel?: string;
  }[] = [
    {
      label: 'Main Hand',
      itemName: equippedCrafted ? equippedCrafted.name : WEAPONS[hud.weapon].name,
      bonus: formatStatBonusSummary(WEAPON_STAT_BONUSES[hud.weapon]),
      slotKey: 'weapon',
      filled: hud.weapon !== 'unarmed',
      icon: hud.weapon === 'axe' ? 'axe' : 'sword',
    },
    {
      label: 'Off-Hand / Shield',
      itemName:
        hud.weapon === 'sword' ? 'Oak Shield' :
        hud.offHand === 'waterskin' ? `Waterskin (${hud.inventory.waterCharges}/6)` :
        hud.offHand === 'fishing_rod' && hud.hasFishingRod
          ? `Fishing Rod (${hud.fishingRodDurability}/${FISHING_ROD_MAX_USES})`
          : 'Empty',
      slotKey: 'offHand',
      filled: hud.weapon === 'sword' || hud.offHand !== 'none',
      icon: hud.weapon === 'sword' ? 'shield' : hud.offHand === 'fishing_rod' ? 'fish' : 'water',
    },
    {
      label: 'Bow / Ranged',
      itemName: equippedBow,
      bonus: `${hud.inventory.arrows ?? 0} arrows`,
      slotKey: 'weapon',
      filled: hud.weapon === 'bow',
      icon: 'sword',
      quickAction:
        hud.weapon === 'bow'
          ? () => onUnequip('weapon')
          : ownedBows[0]
            ? () => onEquipCrafted(ownedBows[0].id)
            : hasStdBow
              ? () => onSelectWeapon('bow')
              : undefined,
      quickLabel: hud.weapon === 'bow' ? 'Unequip' : 'Draw',
    },
    {
      label: 'Head',
      itemName: HELMET_DEFS[hud.helmet].name,
      bonus: formatStatBonusSummary(HELMET_DEFS[hud.helmet].bonuses),
      slotKey: 'helmet',
      filled: hud.helmet !== 'none',
      icon: 'helm',
    },
    {
      label: 'Body Armor',
      itemName: ARMOR_DEFS[hud.armor].name,
      bonus: formatStatBonusSummary(ARMOR_STAT_BONUSES[hud.armor]),
      slotKey: 'armor',
      filled: hud.armor !== 'none',
      icon: 'shield',
    },
    {
      label: 'Hands',
      itemName: GAUNTLETS_DEFS[hud.gauntlets].name,
      bonus: formatStatBonusSummary(GAUNTLETS_DEFS[hud.gauntlets].bonuses),
      slotKey: 'gauntlets',
      filled: hud.gauntlets !== 'none',
      icon: 'hand',
    },
    {
      label: 'Feet',
      itemName: BOOTS_DEFS[hud.boots].name,
      bonus: formatStatBonusSummary(BOOTS_DEFS[hud.boots].bonuses),
      slotKey: 'boots',
      filled: hud.boots !== 'none',
      icon: 'boots',
    },
    {
      label: 'Quick Tool',
      itemName:
        hud.offHand === 'fishing_rod' && hud.hasFishingRod
          ? `Fishing Rod (${hud.fishingRodDurability}/${FISHING_ROD_MAX_USES})`
          : `Waterskin (${hud.inventory.waterCharges}/6)`,
      slotKey: 'offHand',
      filled: hud.offHand !== 'none',
      icon: hud.offHand === 'fishing_rod' ? 'fish' : 'water',
      quickAction:
        hud.offHand === 'fishing_rod'
          ? () => onUnequip('offHand')
          : hud.hasFishingRod && hud.fishingRodDurability > 0
            ? () => onEquipOffHand('fishing_rod')
            : hud.inventory.waterCharges > 0
              ? onDrinkWaterskin
              : undefined,
      quickLabel: hud.offHand === 'fishing_rod' ? 'Unequip' : hud.hasFishingRod ? 'Rod' : 'Drink',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center p-2.5 sm:p-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))]"
      style={{ backgroundColor: 'rgba(8, 12, 16, 0.82)' }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] flex flex-col rounded-xl border border-white/15 text-[#f2ede4] overflow-hidden shadow-2xl"
        style={{ backgroundColor: 'rgba(15, 20, 27, 0.98)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-white/10 shrink-0">
          <div className="min-w-0">
            <h2 className="font-display text-lg sm:text-xl text-amber-300 tracking-wide flex items-center gap-2">
              <Backpack className="w-5 h-5 shrink-0" />
              <span className="truncate">Pack &amp; Equipment</span>
            </h2>
            <div className="flex items-center flex-wrap gap-1.5 mt-1 text-[10.5px] text-stone-300 tabular-nums">
              <span className="inline-flex items-center gap-1.5">Purse <CoinDisplay gold={hud.gold} silver={hud.silver} size="xs" /></span>
              <span className="px-1.5 py-0.5 rounded bg-emerald-500/15 border border-emerald-400/30 text-emerald-200">
                Player Bag {hud.extraLeatherBags > 0 ? 'Upgraded' : 'Base'} (1/1)
              </span>
              {[1, 2].map((idx) => {
                const hasHorse = hud.horses.length > 0 || hud.hasHorse;
                const filled = hasHorse && hud.horseSaddlebags >= idx;
                return (
                  <span
                    key={idx}
                    className={`px-1.5 py-0.5 rounded border ${
                      filled
                        ? 'bg-amber-500/20 border-amber-400/45 text-amber-200'
                        : 'bg-white/5 border-white/10 text-stone-500'
                    }`}
                  >
                    Saddlebag {idx}: {filled ? 'On' : hasHorse ? 'Empty' : 'No Horse'}
                  </span>
                );
              })}
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {hud.insideHouse && onOpenTransfer && (
              <button
                type="button"
                onClick={() => onOpenTransfer('chest')}
                className="px-2.5 py-1.5 rounded bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-xs font-semibold hover:bg-emerald-500/30 cursor-pointer whitespace-nowrap"
              >
                Chest
              </button>
            )}
            {hud.wagonTier > 0 && onOpenTransfer && (
              <button
                type="button"
                onClick={() => onOpenTransfer('wagon')}
                className="px-2.5 py-1.5 rounded bg-amber-500/20 border border-amber-400/40 text-amber-200 text-xs font-semibold hover:bg-amber-500/30 cursor-pointer whitespace-nowrap"
              >
                Wagon
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded hover:bg-white/10 text-stone-300 cursor-pointer"
              aria-label="Close inventory"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Slot Meter (Pure Slot Stacking) */}
        <div className="px-4 py-2.5 border-b border-white/10 space-y-2 shrink-0 bg-black/20">
          <div>
            <div className="flex justify-between text-[11px] mb-1 tabular-nums">
              <span className="text-stone-300 font-semibold">Bag Slots</span>
              <span className={hud.inventorySlotsUsed >= hud.inventorySlotsMax ? 'text-red-300 font-bold' : 'text-stone-100'}>
                {hud.inventorySlotsUsed} / {hud.inventorySlotsMax} slots · Identical items stack into 1 slot
              </span>
            </div>
            <div className="h-1.5 rounded bg-black/60 overflow-hidden">
              <div
                className="h-full transition-all duration-150"
                style={{
                  width: `${slotPct}%`,
                  backgroundColor: hud.inventorySlotsUsed >= hud.inventorySlotsMax ? '#ef4444' : slotPct > 80 ? '#f59e0b' : '#38bdf8',
                }}
              />
            </div>
          </div>
          {/* Live Slot Breakdown by Category */}
          <div className="flex flex-wrap items-center gap-1.5 text-[10px] tabular-nums">
            <span className="text-stone-400 font-semibold mr-0.5">Slots used:</span>
            {CATEGORY_TABS.map((t) => {
              const catSlots = items.filter((i) => i.category === t.id && (i.slotsEach ?? 1) > 0).length;
              if (catSlots <= 0) return null;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setCategory(t.id);
                    setMobileView('bag');
                  }}
                  className={`px-2 py-0.5 rounded border cursor-pointer transition-colors ${
                    category === t.id
                      ? 'bg-amber-400/20 border-amber-400/50 text-amber-200 font-semibold'
                      : 'bg-white/[0.04] border-white/10 text-stone-300 hover:bg-white/10'
                  }`}
                >
                  {t.label}: {catSlots}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile View Switcher (Bag vs Equipment Paper-Doll) */}
        <div className="flex md:hidden gap-1.5 px-4 pt-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setMobileView('bag')}
            className={`flex-1 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              mobileView === 'bag' ? 'bg-amber-400 text-stone-950' : 'bg-white/5 text-stone-300'
            }`}
          >
            Bag ({filtered.length})
          </button>
          <button
            type="button"
            onClick={() => setMobileView('equip')}
            className={`flex-1 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
              mobileView === 'equip' ? 'bg-amber-400 text-stone-950' : 'bg-white/5 text-stone-300'
            }`}
          >
            Equipment &amp; Stats
          </button>
        </div>

        {/* Body: Side-by-side on md+, toggled on mobile */}
        <div className="flex-1 min-h-0 flex flex-col md:flex-row gap-3 p-4 overflow-hidden">
          {/* LEFT: Equipment Paper-Doll */}
          <div className={`${mobileView === 'equip' ? 'flex' : 'hidden'} md:flex flex-col gap-2.5 md:w-[270px] shrink-0 overflow-y-auto viking-scroll`}>
            <div className="text-[11px] font-semibold uppercase tracking-wide text-stone-400">
              Equipped Paper-Doll
            </div>
            <div className="grid grid-cols-2 gap-2">
              {paperDollSlots.map((slot) => (
                <div
                  key={slot.label}
                  className={`p-2.5 rounded-lg border text-xs ${
                    slot.filled
                      ? 'border-amber-400/35 bg-amber-500/[0.06]'
                      : 'border-white/10 bg-white/[0.02]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 text-[10px] text-stone-400 mb-1">
                    <span className="truncate">{slot.label}</span>
                    {slot.quickAction ? (
                      <button
                        type="button"
                        onClick={slot.quickAction}
                        className="text-[9.5px] font-semibold text-amber-300 hover:text-amber-200 cursor-pointer shrink-0"
                      >
                        {slot.quickLabel}
                      </button>
                    ) : slot.filled ? (
                      <button
                        type="button"
                        onClick={() => onUnequip(slot.slotKey)}
                        className="text-red-300/80 hover:text-red-200 cursor-pointer shrink-0"
                        title="Unequip"
                      >
                        ×
                      </button>
                    ) : null}
                  </div>
                  <div className="flex items-center gap-1.5 font-semibold text-stone-100 truncate">
                    {renderItemIcon(slot.icon)}
                    <span className="truncate">{slot.itemName}</span>
                  </div>
                  {slot.bonus && slot.bonus !== 'No stat bonus' && (
                    <div className="mt-1 text-[10px] text-amber-300 truncate">{slot.bonus}</div>
                  )}
                </div>
              ))}
            </div>

            {/* Total Stat Bonus Strip */}
            <div className="p-2.5 rounded-lg border border-white/10 bg-white/[0.03] grid grid-cols-4 gap-1 text-center text-[10.5px] tabular-nums">
              <div><div className="text-stone-400">STR</div><div className="font-bold text-red-300">{hud.stats.str}{hud.statBonuses.str > 0 ? `+${hud.statBonuses.str}` : ''}</div></div>
              <div><div className="text-stone-400">DEF</div><div className="font-bold text-sky-300">{hud.stats.def}{hud.statBonuses.def > 0 ? `+${hud.statBonuses.def}` : ''}</div></div>
              <div><div className="text-stone-400">SPD</div><div className="font-bold text-emerald-300">{hud.stats.spd}{hud.statBonuses.spd > 0 ? `+${hud.statBonuses.spd}` : ''}</div></div>
              <div><div className="text-stone-400">DEX</div><div className="font-bold text-amber-300">{hud.stats.dex}{hud.statBonuses.dex > 0 ? `+${hud.statBonuses.dex}` : ''}</div></div>
            </div>
          </div>

          {/* RIGHT: Categorized Bag */}
          <div className={`${mobileView === 'bag' ? 'flex' : 'hidden'} md:flex flex-col flex-1 min-w-0 min-h-0 gap-2.5`}>
            {/* Category Filter Tabs (wrapped cleanly so Materials never clips on mobile) */}
            <div className="flex flex-wrap gap-1.5 shrink-0">
              {CATEGORY_TABS.map((t) => {
                const catSlots = items.filter((i) => i.category === t.id && (i.slotsEach ?? 1) > 0).length;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setCategory(t.id)}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold whitespace-nowrap cursor-pointer transition-colors tabular-nums ${
                      category === t.id
                        ? 'bg-amber-400 text-stone-950'
                        : 'bg-white/5 text-stone-300 hover:bg-white/10'
                    }`}
                  >
                    {t.label}{catSlots > 0 ? ` (${catSlots})` : ''}
                  </button>
                );
              })}
            </div>

            {/* Item Grid or Merge Tab */}
            <div className="flex-1 min-h-0 overflow-y-auto viking-scroll pr-0.5">
              {category === 'merge' ? (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-amber-950/35 border border-amber-500/30">
                    <div className="text-[11px] text-amber-100/90 space-y-0.5">
                      <div className="font-bold flex items-center gap-1.5 text-amber-300">
                        <Flame className="w-3.5 h-3.5" /> Survival & Tactical Merging
                      </div>
                      <div className="flex flex-wrap gap-x-3 gap-y-0.5 text-stone-300 tabular-nums">
                        <span>Timber: <b className="text-white">{hud.inventory.wood ?? 0}</b></span>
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
                      <p className="text-[10px] text-amber-200/80 pt-0.5">
                        Hold a lit Fire Torch (Weapon Wheel) to ignite bow arrows on the fly for 2× damage + burn. Smelt hybrid alloys here and temper weapons at the Blacksmith.
                      </p>
                    </div>
                    {onToggleHoldTorch && (hud.torchState.unlit > 0 || hud.torchState.lit > 0 || hud.torchState.holding !== 'none') && (
                      <button
                        type="button"
                        onClick={onToggleHoldTorch}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                          hud.torchState.holding === 'lit'
                            ? 'bg-orange-500 text-stone-950 hover:bg-orange-400'
                            : 'bg-amber-400 text-stone-950 hover:bg-amber-300'
                        }`}
                      >
                        {hud.torchState.holding !== 'none' ? 'Stow Torch' : 'Hold Torch'}
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {MERGE_RECIPES.map((rec) => {
                      const getHave = (k: (typeof rec.inputs)[number]['key']) => {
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
                      const canCraft = rec.inputs.every((inp) => getHave(inp.key) >= inp.qty);
                      const catBadge =
                        rec.category === 'alloy'
                          ? { label: 'Alloy', cls: 'bg-teal-500/20 text-teal-200 border-teal-400/40' }
                          : rec.category === 'arrows'
                            ? { label: 'Arrows', cls: 'bg-sky-500/20 text-sky-200 border-sky-400/40' }
                            : { label: 'Survival', cls: 'bg-amber-500/15 text-amber-200 border-amber-400/35' };
                      return (
                        <div key={rec.id} className="p-2.5 rounded-lg border border-white/15 bg-white/[0.04] flex flex-col justify-between gap-2">
                          <div>
                            <div className="text-xs font-bold text-amber-200 flex items-center justify-between gap-1 flex-wrap">
                              <span className="flex items-center gap-1.5">
                                <span>{rec.name}</span>
                                <span className={`px-1 py-0.5 rounded border text-[9px] font-bold uppercase ${catBadge.cls}`}>
                                  {catBadge.label}
                                </span>
                              </span>
                              <span className="text-[10px] font-semibold text-emerald-300">→ +{rec.outputQty} {rec.outputLabel}</span>
                            </div>
                            <p className="text-[10.5px] text-stone-400 mt-0.5 leading-snug">{rec.description}</p>
                            <div className="flex flex-wrap gap-1.5 mt-1.5">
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
                            onClick={() => onMergeItem?.(rec.id)}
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
              ) : filtered.length === 0 ? (
                <div className="py-10 text-center text-xs text-stone-500">
                  {category === 'gear' &&
                  (hud.weapon !== 'unarmed' ||
                    hud.armor !== 'none' ||
                    hud.helmet !== 'none' ||
                    hud.boots !== 'none' ||
                    hud.gauntlets !== 'none')
                    ? 'All owned weapons and armor are equipped. Check Equipment & Stats to unequip.'
                    : 'No items in this category yet.'}
                </div>
              ) : (
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
                  {filtered.map((item) => {
                    const rDef = WEAPON_RARITY_DEFS[item.rarity];
                    const isSel = selectedKey === item.key;
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => setSelectedKey(isSel ? null : item.key)}
                        title={item.name}
                        className={`relative aspect-square p-2 rounded-lg border transition-all cursor-pointer flex flex-col items-center justify-center text-center gap-1 ${rDef.borderClass} ${
                          isSel ? 'ring-2 ring-amber-400/80 bg-white/[0.11]' : 'bg-white/[0.03] hover:bg-white/[0.07]'
                        }`}
                      >
                        <div className="p-2 rounded-md bg-black/45 border border-white/10">
                          {renderItemIcon(item.icon)}
                        </div>
                        <span className="text-[10.5px] font-semibold text-stone-100 leading-tight line-clamp-2 w-full">
                          {item.name}
                        </span>
                        <span className="absolute top-1 right-1 px-1 py-0.2 rounded bg-black/75 border border-white/15 text-[9.5px] font-bold text-amber-200 tabular-nums leading-none">
                          ×{item.qty}
                        </span>
                        {item.equipped && (
                          <span className="absolute top-1 left-1 px-1 py-0.2 rounded text-[8px] font-bold bg-emerald-500/30 text-emerald-200 border border-emerald-400/40 leading-none">
                            EQ
                          </span>
                        )}
                        {item.sealed && !item.equipped && (
                          <span className="absolute top-1 left-1 px-1 py-0.2 rounded text-[8px] font-bold bg-fuchsia-950/80 text-fuchsia-300 border border-fuchsia-500/50 leading-none">
                            SEAL
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Selected Item Comparison Tooltip / Action Bar */}
            {selected && (
              <div className={`p-3 rounded-lg border shrink-0 space-y-2 ${WEAPON_RARITY_DEFS[selected.rarity].borderClass} bg-black/45`}>
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 text-sm font-bold" style={{ color: WEAPON_RARITY_DEFS[selected.rarity].color }}>
                      <span>{selected.name}</span>
                      <span className={`px-1.5 py-0.5 rounded border text-[9px] uppercase ${WEAPON_RARITY_DEFS[selected.rarity].badgeClass}`}>
                        {selected.rarity} · {WEAPON_RARITY_DEFS[selected.rarity].rankGate}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-x-3 gap-y-0.5 mt-0.5 text-[11px] text-stone-300 tabular-nums">
                      <span>{selected.subtitle}</span>
                      {selected.statsText && <span className="text-amber-300 font-semibold">{selected.statsText}</span>}
                      {selected.scalingText && <span className="text-sky-300 font-semibold">{selected.scalingText}</span>}
                      {selected.durabilityText && <span>Dur {selected.durabilityText}</span>}
                      {selected.sellValue !== undefined && (
                        <span className="flex items-center gap-0.5 text-emerald-300">
                          <Coins className="w-3 h-3" /> {selected.sellValue.toLocaleString()}g
                        </span>
                      )}
                    </div>
                    {selected.perkId && (
                      <div className="mt-1 px-2 py-1 rounded border border-orange-400/35 bg-orange-500/10 text-[10.5px] text-orange-200 font-medium">
                        ★ {UNIQUE_PERK_DEFS[selected.perkId].name}: {UNIQUE_PERK_DEFS[selected.perkId].description}
                      </div>
                    )}
                    {selected.isRelic && (
                      <div className="mt-1 px-2 py-1 rounded border border-sky-400/50 bg-sky-500/15 text-[10.5px] text-sky-200 font-semibold space-y-0.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span>1/1 Bound Mythic Relic — Cannot be Sold</span>
                          {selected.awakened && (
                            <span className="px-1.5 py-0.2 rounded bg-gradient-to-r from-amber-500/35 to-fuchsia-500/35 border border-amber-400/60 text-amber-100 text-[9px] font-extrabold">
                              AWAKENED
                            </span>
                          )}
                          {selected.sealed && (
                            <span className="px-1.5 py-0.2 rounded bg-fuchsia-950/75 border border-fuchsia-400/60 text-fuchsia-200 text-[9px] font-extrabold">
                              SEALED
                            </span>
                          )}
                        </div>
                        {selected.relicPassive && (
                          <div className="text-[10px] text-amber-200/95 font-medium">
                            {selected.sealed ? 'Dormant Power: ' : 'Living Passive: '}
                            {selected.relicPassive}
                          </div>
                        )}
                      </div>
                    )}
                    {selected.wieldNote && (
                      <div
                        className={`mt-1 px-2 py-1 rounded border text-[10.5px] font-semibold ${
                          selected.wieldLocked
                            ? 'border-red-400/45 bg-red-500/15 text-red-200'
                            : 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200'
                        }`}
                      >
                        {selected.wieldNote}
                      </div>
                    )}
                    {selected.rarity === 'Mythical' && (
                      <div className="mt-1 px-2 py-1 rounded border border-fuchsia-400/40 bg-fuchsia-500/10 text-[10.5px] text-fuchsia-200 font-medium">
                        Origin: {selected.sealed ? '???' : (selected.origin ?? '???')}
                      </div>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedKey(null)}
                    className="p-1 text-stone-400 hover:text-white cursor-pointer"
                    aria-label="Close item details"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {selected.sealed && selected.canUnseal && selected.onUnseal && (
                    <button
                      type="button"
                      onClick={selected.onUnseal}
                      className="px-3.5 py-1.5 rounded-lg text-xs font-extrabold tracking-wide bg-gradient-to-r from-amber-400 via-yellow-300 to-fuchsia-400 text-stone-950 shadow-[0_0_16px_rgba(251,191,36,0.6)] hover:brightness-110 cursor-pointer"
                    >
                      UNSEAL RELIC
                    </button>
                  )}
                  {selected.onPrimaryAction && (
                    <button
                      type="button"
                      onClick={selected.onPrimaryAction}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                        selected.equipped
                          ? 'bg-red-500/80 hover:bg-red-400 text-white'
                          : 'bg-amber-400 hover:bg-amber-300 text-stone-950'
                      }`}
                    >
                      {selected.primaryLabel ?? 'Use'}
                    </button>
                  )}

                  {selected.dropKey && (
                    <>
                      <button
                        type="button"
                        onClick={() => {
                          onDropItem(selected.dropKey!, 1);
                          if (selected.qty <= 1) setSelectedKey(null);
                        }}
                        className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-red-500/35 text-stone-200 text-xs font-semibold cursor-pointer"
                      >
                        <ArrowDown className="w-3 h-3" /> Drop 1
                      </button>
                      {selected.qty > 1 && (
                        <button
                          type="button"
                          onClick={() => {
                            onDropItem(selected.dropKey!, selected.qty);
                            setSelectedKey(null);
                          }}
                          className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-red-500/35 text-stone-200 text-xs font-semibold cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" /> Drop All
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
