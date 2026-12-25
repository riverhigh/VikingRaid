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
  ARMOR_DEFS,
  ARMOR_STAT_BONUSES,
  ArmorId,
  BOOTS_DEFS,
  BootsId,
  CARGO_WEIGHTS,
  COOKING_RECIPES,
  CookedFoodId,
  CROP_DEFS,
  CROP_TYPES_LIST,
  DroppableItemKey,
  formatStatBonusSummary,
  GAUNTLETS_DEFS,
  GauntletsId,
  HELMET_DEFS,
  HelmetId,
  HotbarSlotConfig,
  HudSnapshot,
  InventoryCategory,
  OffHandItemId,
  StashState,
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
  onDrinkWaterskin: () => void;
  onDropItem: (itemKey: DroppableItemKey, qty: number) => void;
  onSetHotbarSlot: (index: number, slot: HotbarSlotConfig) => void;
  onOpenTransfer?: (target: 'chest' | 'wagon') => void;
}

interface UnifiedBagItem {
  key: string;
  category: Exclude<InventoryCategory, 'all'>;
  name: string;
  qty: number;
  weightEach: number;
  rarity: WeaponRarity;
  subtitle: string;
  statsText?: string;
  durabilityText?: string;
  sellValue?: number;
  equipped?: boolean;
  dropKey?: DroppableItemKey;
  hotbarConfig?: HotbarSlotConfig;
  icon: 'sword' | 'axe' | 'shield' | 'helm' | 'boots' | 'hand' | 'food' | 'water' | 'seed' | 'crop' | 'wood' | 'ore' | 'hide' | 'fish' | 'egg' | 'gem' | 'box';
  onPrimaryAction?: () => void;
  primaryLabel?: string;
  unequipSlot?: 'weapon' | 'armor' | 'helmet' | 'boots' | 'gauntlets' | 'offHand';
}

const CATEGORY_TABS: { id: InventoryCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'gear', label: 'Weapons & Armor' },
  { id: 'food', label: 'Food & Water' },
  { id: 'seeds', label: 'Seeds & Crops' },
  { id: 'materials', label: 'Materials' },
  { id: 'misc', label: 'Misc / Exotic' },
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
  onDrinkWaterskin,
  onDropItem,
  onSetHotbarSlot,
  onOpenTransfer,
}: InventoryModalProps) {
  const [category, setCategory] = useState<InventoryCategory>('all');
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [mobileView, setMobileView] = useState<'bag' | 'equip'>('bag');

  const items = useMemo<UnifiedBagItem[]>(() => {
    const list: UnifiedBagItem[] = [];

    // Crafted Weapons
    for (const cw of hud.craftedWeapons ?? []) {
      const rDef = WEAPON_RARITY_DEFS[cw.rarity ?? 'Normal'];
      const isEq = hud.equippedCraftedId === cw.id;
      list.push({
        key: `crafted:${cw.id}`,
        category: 'gear',
        name: cw.name,
        qty: 1,
        weightEach: cw.weight,
        rarity: cw.rarity ?? 'Normal',
        subtitle: `${cw.damage} DMG · ${cw.quality}`,
        statsText: formatStatBonusSummary(WEAPON_STAT_BONUSES[cw.weaponType]),
        durabilityText: `${cw.durability ?? rDef.durability}/${cw.maxDurability ?? rDef.durability}`,
        sellValue: cw.sellValue,
        equipped: isEq,
        unequipSlot: isEq ? 'weapon' : undefined,
        icon: cw.weaponType === 'axe' ? 'axe' : 'sword',
        primaryLabel: isEq ? 'Unequip' : 'Equip',
        onPrimaryAction: isEq ? () => onUnequip('weapon') : () => onEquipCrafted(cw.id),
        hotbarConfig: { kind: 'weapon', id: cw.weaponType, label: cw.name.slice(0, 8) },
      });
    }

    // Standard Unlocked Weapons
    for (const wId of hud.unlockedWeapons) {
      if (wId === 'unarmed') continue;
      const w = WEAPONS[wId];
      const isEq = hud.weapon === wId && !hud.equippedCraftedId;
      list.push({
        key: `weapon:${wId}`,
        category: 'gear',
        name: w.name,
        qty: 1,
        weightEach: w.weight,
        rarity: 'Normal',
        subtitle: `${w.damage} DMG · Reach ${w.range}`,
        statsText: formatStatBonusSummary(WEAPON_STAT_BONUSES[wId]),
        durabilityText: '∞',
        sellValue: w.sellValue,
        equipped: isEq,
        unequipSlot: isEq ? 'weapon' : undefined,
        icon: wId === 'axe' ? 'axe' : 'sword',
        primaryLabel: isEq ? 'Unequip' : 'Equip',
        onPrimaryAction: isEq ? () => onUnequip('weapon') : () => onSelectWeapon(wId),
        hotbarConfig: {
          kind: wId === 'axe' ? 'tool' : 'weapon',
          id: wId,
          label: w.shortName,
        },
      });
    }

    // Armors
    for (const aId of hud.ownedArmors) {
      if (aId === 'none') continue;
      const a = ARMOR_DEFS[aId];
      const isEq = hud.armor === aId;
      list.push({
        key: `armor:${aId}`,
        category: 'gear',
        name: a.name,
        qty: 1,
        weightEach: a.weight,
        rarity: aId === 'plate' ? 'Legendary' : aId === 'mail' ? 'Rare' : 'Normal',
        subtitle: `-${Math.round(a.defensePct * 100)}% Damage`,
        statsText: formatStatBonusSummary(ARMOR_STAT_BONUSES[aId]),
        sellValue: a.sellValue,
        equipped: isEq,
        unequipSlot: isEq ? 'armor' : undefined,
        icon: 'shield',
        primaryLabel: isEq ? 'Unequip' : 'Equip',
        onPrimaryAction: isEq ? () => onUnequip('armor') : () => onBuyOrEquipArmor(aId),
      });
    }

    // Helmets / Boots / Gauntlets
    for (const hId of hud.ownedHelmets) {
      if (hId === 'none') continue;
      const h = HELMET_DEFS[hId as HelmetId];
      const isEq = hud.helmet === hId;
      list.push({
        key: `helm:${hId}`,
        category: 'gear',
        name: h.name,
        qty: 1,
        weightEach: 2,
        rarity: hId === 'gjermundbu' ? 'Epic' : hId === 'iron_helm' ? 'Rare' : 'Normal',
        subtitle: 'Headgear',
        statsText: formatStatBonusSummary(h.bonuses),
        sellValue: Math.round(h.cost * 0.55),
        equipped: isEq,
        unequipSlot: isEq ? 'helmet' : undefined,
        icon: 'helm',
        primaryLabel: isEq ? 'Unequip' : 'Equip',
        onPrimaryAction: isEq ? () => onUnequip('helmet') : () => onBuyOrEquipGear('helmet', hId),
      });
    }
    for (const bId of hud.ownedBoots) {
      if (bId === 'none') continue;
      const b = BOOTS_DEFS[bId as BootsId];
      const isEq = hud.boots === bId;
      list.push({
        key: `boots:${bId}`,
        category: 'gear',
        name: b.name,
        qty: 1,
        weightEach: 1.5,
        rarity: bId === 'iron_greaves' ? 'Rare' : 'Normal',
        subtitle: 'Footwear',
        statsText: formatStatBonusSummary(b.bonuses),
        sellValue: Math.round(b.cost * 0.55),
        equipped: isEq,
        unequipSlot: isEq ? 'boots' : undefined,
        icon: 'boots',
        primaryLabel: isEq ? 'Unequip' : 'Equip',
        onPrimaryAction: isEq ? () => onUnequip('boots') : () => onBuyOrEquipGear('boots', bId),
      });
    }
    for (const gId of hud.ownedGauntlets) {
      if (gId === 'none') continue;
      const g = GAUNTLETS_DEFS[gId as GauntletsId];
      const isEq = hud.gauntlets === gId;
      list.push({
        key: `gaunt:${gId}`,
        category: 'gear',
        name: g.name,
        qty: 1,
        weightEach: 1,
        rarity: gId === 'steel_gauntlets' ? 'Rare' : 'Normal',
        subtitle: 'Hands',
        statsText: formatStatBonusSummary(g.bonuses),
        sellValue: Math.round(g.cost * 0.55),
        equipped: isEq,
        unequipSlot: isEq ? 'gauntlets' : undefined,
        icon: 'hand',
        primaryLabel: isEq ? 'Unequip' : 'Equip',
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
      rarity: 'Normal',
      subtitle: 'Restores +38% Thirst',
      equipped: hud.offHand === 'waterskin',
      icon: 'water',
      primaryLabel: hud.inventory.waterCharges > 0 ? 'Drink' : 'Empty',
      onPrimaryAction: hud.inventory.waterCharges > 0 ? onDrinkWaterskin : undefined,
      hotbarConfig: { kind: 'water', id: 'waterskin', label: 'Water' },
    });
    list.push({
      key: 'tool:fishing_rod',
      category: 'misc',
      name: 'Harbor Fishing Rod',
      qty: 1,
      weightEach: 1,
      rarity: 'Normal',
      subtitle: 'Use at the Harbor Pier',
      equipped: hud.offHand === 'fishing_rod',
      icon: 'fish',
      primaryLabel: hud.offHand === 'fishing_rod' ? 'Unequip' : 'Equip',
      onPrimaryAction:
        hud.offHand === 'fishing_rod'
          ? () => onUnequip('offHand')
          : () => onEquipOffHand('fishing_rod'),
      hotbarConfig: { kind: 'tool', id: 'fishing_rod', label: 'Rod' },
    });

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
        rarity: rec.vigorSeconds >= 120 ? 'Rare' : 'Normal',
        subtitle: `+${rec.hpRestore} HP · +${rec.hungerRestore} Food`,
        icon: 'food',
        dropKey: `cooked:${rec.id}`,
        primaryLabel: 'Eat',
        onPrimaryAction: () => onEatCooked(rec.id),
        hotbarConfig: { kind: 'food', id: rec.id, label: rec.name.split(' ')[0] },
      });
    }

    // Raw Food & Produce
    if (hud.inventory.meat > 0) {
      list.push({
        key: 'inv:meat', category: 'food', name: 'Raw Meat', qty: hud.inventory.meat,
        weightEach: CARGO_WEIGHTS.meat, rarity: 'Normal', subtitle: 'Cook over campfire',
        icon: 'food', dropKey: 'meat', sellValue: 32,
      });
    }
    if ((hud.inventory.eggs ?? 0) > 0) {
      list.push({
        key: 'inv:eggs', category: 'food', name: 'Fresh Eggs', qty: hud.inventory.eggs,
        weightEach: CARGO_WEIGHTS.eggs, rarity: 'Normal', subtitle: 'Market or tavern goods',
        icon: 'egg', dropKey: 'eggs', sellValue: 15,
      });
    }
    if (hud.inventory.fish > 0) {
      list.push({
        key: 'inv:fish', category: 'food', name: 'Fresh Fish', qty: hud.inventory.fish,
        weightEach: CARGO_WEIGHTS.fish, rarity: 'Normal', subtitle: 'Cook or sell at harbor',
        icon: 'fish', dropKey: 'fish', sellValue: 28,
      });
    }

    // Seeds & Crops
    for (const ct of CROP_TYPES_LIST) {
      const sQty = hud.inventory.seedsByCrop?.[ct] ?? 0;
      if (sQty > 0) {
        list.push({
          key: `seed:${ct}`, category: 'seeds', name: CROP_DEFS[ct].seedName, qty: sQty,
          weightEach: 0.2, rarity: 'Normal', subtitle: `Grows in ${CROP_DEFS[ct].growDays}d`,
          icon: 'seed',
        });
      }
      const cQty = hud.inventory.cropsByType?.[ct] ?? 0;
      if (cQty > 0) {
        list.push({
          key: `crop:${ct}`, category: 'seeds', name: CROP_DEFS[ct].name, qty: cQty,
          weightEach: CROP_DEFS[ct].weight, rarity: 'Normal', subtitle: 'Harvested crop',
          icon: 'crop', sellValue: CROP_DEFS[ct].sellPrice,
        });
      }
    }
    if (hud.inventory.crops > 0 && CROP_TYPES_LIST.every((ct) => (hud.inventory.cropsByType?.[ct] ?? 0) === 0)) {
      list.push({
        key: 'inv:crops', category: 'seeds', name: 'Mixed Crops', qty: hud.inventory.crops,
        weightEach: CARGO_WEIGHTS.crops, rarity: 'Normal', subtitle: 'Haul to market or chest',
        icon: 'crop', dropKey: 'crops', sellValue: 26,
      });
    }

    // Materials
    const matDefs: { k: keyof StashState; name: string; icon: UnifiedBagItem['icon']; sell: number; sub: string }[] = [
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
          weightEach: CARGO_WEIGHTS[m.k], rarity: m.k === 'hides' ? 'Rare' : 'Normal',
          subtitle: m.sub, icon: m.icon, dropKey: m.k, sellValue: m.sell,
        });
      }
    }

    // Exotic / Misc
    if (hud.exoticIngots > 0) {
      list.push({
        key: 'exotic:sky_ingot', category: 'misc', name: 'Sky-Iron Ingot', qty: hud.exoticIngots,
        weightEach: 2, rarity: 'Mystical', subtitle: 'Boosts forge rarity odds',
        icon: 'gem', sellValue: 110,
      });
    }
    if (hud.exoticSpices > 0) {
      list.push({
        key: 'exotic:spice', category: 'misc', name: 'Saffron & Silk Dyes', qty: hud.exoticSpices,
        weightEach: 1, rarity: 'Epic', subtitle: 'Luxury trade cargo',
        icon: 'gem', sellValue: 185,
      });
    }
    if (hud.hasVarangianCloak) {
      list.push({
        key: 'exotic:cloak', category: 'misc', name: 'Varangian Mantle', qty: 1,
        weightEach: 2, rarity: 'Legendary', subtitle: '+20 Max HP · +3 DEF · +2 SPD · +2 DEX',
        equipped: true, icon: 'shield',
      });
    }

    return list;
  }, [hud, onBuyOrEquipArmor, onBuyOrEquipGear, onDrinkWaterskin, onEatCooked, onEquipCrafted, onEquipOffHand, onSelectWeapon, onUnequip]);

  const filtered = category === 'all' ? items : items.filter((i) => i.category === category);
  const selected = items.find((i) => i.key === selectedKey) ?? null;

  const weightPct = Math.min(100, (hud.cargoUsed / Math.max(1, hud.cargoMax)) * 100);
  const slotPct = Math.min(100, (hud.inventorySlotsUsed / Math.max(1, hud.inventorySlotsMax)) * 100);

  const equippedCrafted = hud.equippedCraftedId
    ? hud.craftedWeapons.find((c) => c.id === hud.equippedCraftedId) ?? null
    : null;

  const paperDollSlots: {
    label: string;
    itemName: string;
    bonus?: string;
    slotKey: 'weapon' | 'offHand' | 'helmet' | 'armor' | 'gauntlets' | 'boots';
    filled: boolean;
    icon: UnifiedBagItem['icon'];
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
      label: 'Off-Hand',
      itemName:
        hud.weapon === 'sword' ? 'Oak Shield' :
        hud.offHand === 'waterskin' ? `Waterskin (${hud.inventory.waterCharges}/6)` :
        hud.offHand === 'fishing_rod' ? 'Fishing Rod' : 'Empty',
      slotKey: 'offHand',
      filled: hud.weapon === 'sword' || hud.offHand !== 'none',
      icon: hud.weapon === 'sword' ? 'shield' : hud.offHand === 'fishing_rod' ? 'fish' : 'water',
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
      label: 'Chest',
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

        {/* Weight & Slot Meters */}
        <div className="px-4 py-2.5 border-b border-white/10 grid grid-cols-2 gap-3 shrink-0 bg-black/20">
          <div>
            <div className="flex justify-between text-[11px] mb-1 tabular-nums">
              <span className={hud.overEncumbered ? 'text-red-300 font-bold' : 'text-stone-300'}>
                Weight
              </span>
              <span className={hud.overEncumbered ? 'text-red-300 font-bold' : 'text-stone-100'}>
                {hud.cargoUsed} / {hud.cargoMax} kg
              </span>
            </div>
            <div className="h-1.5 rounded bg-black/60 overflow-hidden">
              <div
                className="h-full transition-all duration-150"
                style={{
                  width: `${weightPct}%`,
                  backgroundColor: hud.overEncumbered ? '#ef4444' : weightPct > 80 ? '#f59e0b' : '#34d399',
                }}
              />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-[11px] mb-1 tabular-nums">
              <span className="text-stone-300">Item Slots</span>
              <span className="text-stone-100">
                {hud.inventorySlotsUsed} / {hud.inventorySlotsMax}
              </span>
            </div>
            <div className="h-1.5 rounded bg-black/60 overflow-hidden">
              <div
                className="h-full bg-sky-400 transition-all duration-150"
                style={{ width: `${slotPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Over-encumbered warning */}
        {hud.overEncumbered && (
          <div className="mx-4 mt-2.5 px-3 py-2 rounded-lg border border-red-400/45 bg-red-500/15 flex items-center gap-2 text-xs text-red-200 shrink-0">
            <AlertTriangle className="w-4 h-4 shrink-0 text-red-300" />
            <span>Over-encumbered — movement slowed! Store timber, ores, or bulk crops in your House Chest or Wagon.</span>
          </div>
        )}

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
                  key={slot.slotKey}
                  className={`p-2.5 rounded-lg border text-xs ${
                    slot.filled
                      ? 'border-amber-400/35 bg-amber-500/[0.06]'
                      : 'border-white/10 bg-white/[0.02]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 text-[10px] text-stone-400 mb-1">
                    <span>{slot.label}</span>
                    {slot.filled && (
                      <button
                        type="button"
                        onClick={() => onUnequip(slot.slotKey)}
                        className="text-red-300/80 hover:text-red-200 cursor-pointer"
                        title="Unequip"
                      >
                        ×
                      </button>
                    )}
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

            {/* Quick-Use Hotbar Current Preview */}
            <div className="p-2.5 rounded-lg border border-white/10 bg-black/25 space-y-1.5">
              <div className="text-[10px] font-semibold uppercase tracking-wide text-stone-400">Quick-Use Hotbar</div>
              <div className="grid grid-cols-4 gap-1">
                {hud.hotbarSlots.map((hs, idx) => (
                  <div key={idx} className="px-1.5 py-1 rounded border border-white/10 bg-white/[0.04] text-center">
                    <div className="text-[9px] text-amber-300 font-bold">{idx + 1}</div>
                    <div className="text-[10px] text-stone-200 truncate">{hs.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Categorized Bag */}
          <div className={`${mobileView === 'bag' ? 'flex' : 'hidden'} md:flex flex-col flex-1 min-w-0 min-h-0 gap-2.5`}>
            {/* Category Filter Tabs */}
            <div className="flex gap-1.5 overflow-x-auto pb-1 shrink-0 viking-scroll">
              {CATEGORY_TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setCategory(t.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    category === t.id
                      ? 'bg-amber-400 text-stone-950'
                      : 'bg-white/5 text-stone-300 hover:bg-white/10'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Item Grid */}
            <div className="flex-1 min-h-0 overflow-y-auto viking-scroll pr-0.5">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-xs text-stone-500">
                  No items in this category yet.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {filtered.map((item) => {
                    const rDef = WEAPON_RARITY_DEFS[item.rarity];
                    const isSel = selectedKey === item.key;
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => setSelectedKey(isSel ? null : item.key)}
                        className={`text-left p-2.5 rounded-lg border transition-all cursor-pointer flex items-start justify-between gap-2 ${rDef.borderClass} ${
                          isSel ? 'ring-2 ring-amber-400/70 bg-white/[0.08]' : 'bg-white/[0.03] hover:bg-white/[0.06]'
                        }`}
                      >
                        <div className="flex items-start gap-2 min-w-0">
                          <div className="mt-0.5 p-1.5 rounded bg-black/40 border border-white/10 shrink-0">
                            {renderItemIcon(item.icon)}
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs font-semibold text-stone-100 truncate">{item.name}</span>
                              {item.equipped && (
                                <span className="px-1 py-0.2 rounded text-[9px] font-bold bg-emerald-500/25 text-emerald-200 border border-emerald-400/40 shrink-0">
                                  EQ
                                </span>
                              )}
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5 mt-0.5 text-[10px] text-stone-400">
                              <span className={`px-1 rounded border text-[9px] font-semibold ${rDef.badgeClass}`}>
                                {rDef.label}
                              </span>
                              <span className="truncate">{item.subtitle}</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right shrink-0 tabular-nums">
                          <div className="text-xs font-bold text-amber-200">×{item.qty}</div>
                          <div className="text-[10px] text-stone-400">
                            {(item.weightEach * item.qty).toFixed(item.weightEach % 1 === 0 ? 0 : 1)} kg
                          </div>
                        </div>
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
                    <div className="flex items-center gap-1.5 text-sm font-bold" style={{ color: WEAPON_RARITY_DEFS[selected.rarity].color }}>
                      {selected.name}
                      <span className={`px-1.5 py-0.5 rounded border text-[9px] uppercase ${WEAPON_RARITY_DEFS[selected.rarity].badgeClass}`}>
                        {selected.rarity}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-x-3 gap-y-0.5 mt-0.5 text-[11px] text-stone-300 tabular-nums">
                      <span>{selected.subtitle}</span>
                      {selected.statsText && <span className="text-amber-300 font-semibold">{selected.statsText}</span>}
                      {selected.durabilityText && <span>Dur {selected.durabilityText}</span>}
                      {selected.sellValue !== undefined && (
                        <span className="flex items-center gap-0.5 text-emerald-300">
                          <Coins className="w-3 h-3" /> {selected.sellValue}g
                        </span>
                      )}
                    </div>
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

                  {selected.hotbarConfig && (
                    <div className="flex items-center gap-1 ml-auto">
                      <Flame className="w-3 h-3 text-amber-300" />
                      <span className="text-[10px] text-stone-400">Pin:</span>
                      {[0, 1, 2, 3].map((idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => onSetHotbarSlot(idx, selected.hotbarConfig!)}
                          className="w-6 h-6 rounded bg-white/10 hover:bg-amber-400 hover:text-stone-950 text-[10px] font-bold cursor-pointer"
                          title={`Pin to Hotbar Slot ${idx + 1}`}
                        >
                          {idx + 1}
                        </button>
                      ))}
                    </div>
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
