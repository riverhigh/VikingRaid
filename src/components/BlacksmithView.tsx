import { useState } from 'react';
import { Backpack, Crown, Flame, Hammer, Shield, Swords } from 'lucide-react';
import {
  ALLOY_BLUEPRINTS,
  ALLOY_DEFS,
  AlloyKey,
  ARMOR_DEFS,
  SmeltOreKey,
  ArmorId,
  BLACKSMITH_OWN_COST,
  BlueprintId,
  CARGO_WEIGHTS,
  CraftedQuality,
  CraftedWeaponItem,
  FORGE_BLUEPRINTS,
  FORGE_CRAFTS_PER_RENTAL,
  FORGE_RENTAL_COST,
  ForgeBlueprintDef,
  formatMoney,
  getForgeStaminaCost,
  getForgeTimeAdvance,
  getForgeWoodFuelCost,
  getForgeXpReward,
  getSmithRankFromXp,
  getSmithRankRangeLabel,
  getSmithXpMultiplier,
  getTotalSilver,
  getWeaponRepairCost,
  HudSnapshot,
  isMythicRelicItem,
  isRarityRepairable,
  LEATHER_BAG_BONUS_SLOTS,
  LEATHER_BAG_BONUS_WEIGHT,
  LEATHER_BAG_COST,
  MARKET_PRICES,
  MAX_CREW_FORGED_GEAR,
  MAX_EXTRA_LEATHER_BAGS,
  MAX_HORSE_SADDLEBAGS,
  MAX_MERCHANT_BLUEPRINTS,
  migrateWeaponRarity,
  PICKAXE_COST,
  SADDLEBAG_BONUS_SLOTS,
  SADDLEBAG_BONUS_WEIGHT,
  SADDLEBAG_COST,
  SMITH_APPRENTICESHIP_COST,
  SMITH_APPRENTICESHIP_FULL_COST,
  TORVALD_FIRST_WEAPON_DISCOUNT,
  SMITH_CREW_BONUS_PER_WEAPON,
  SMITH_INCOME_PER_MIN,
  SMITH_MAX_RANK,
  SMITH_RANK_NAMES,
  SMITH_RANK_XP_TABLE,
  SMITH_RANK_XP_THRESHOLDS,
  SMITH_RARITY_ODDS,
  UNIQUE_PERK_DEFS,
  WEAPON_RARITY_DEFS,
  WEAPON_RARITY_ORDER,
  WeaponId,
  WEAPONS,
} from '../game/types';
import { ForgeMiniGame } from './ForgeMiniGame';

interface BlacksmithViewProps {
  hud: HudSnapshot;
  onBuyWeapon: (w: WeaponId) => void;
  onSellWeapon: (w: WeaponId) => void;
  onUpgradeWeapons: () => void;
  onBuyArmor: (a: ArmorId) => void;
  onSellArmor: (a: ArmorId) => void;
  onBuyMaterial: (kind: 'ore' | 'wood', qty: number) => void;
  onSellMaterial: (kind: 'ore' | 'wood', qty: number) => void;
  onTrainSmith: () => void;
  onRentForge: () => void;
  onBuyCompound: () => void;
  onCollectIncome: () => void;
  onCompleteForge: (bp: BlueprintId, q: CraftedQuality, hammerScore: number) => CraftedWeaponItem | null;
  onEquipCrafted: (id: string) => void;
  onGiveCraftedToCrew: (id: string) => void;
  onSellCrafted: (id: string) => void;
  onRepairCrafted: (id: string) => void;
  onBuyMysticalWeapon?: (id: string) => void;
  onBuyVarangianSaber: () => void;
  onPlayBellows: () => void;
  onPlayAnvil: (perfect: boolean) => void;
  onPlayQuench: () => void;
  onBuyLeatherBag: () => void;
  onBuyHorseSaddlebag: () => void;
  onBuyPickaxe?: () => void;
  onApplyAlloy?: (key: AlloyKey) => void;
  onLearnAlloyBlueprint?: (key: AlloyKey) => void;
  onSmeltAlloy?: (key: AlloyKey) => void;
}

type SmithSubTab = 'shop' | 'train' | 'forge' | 'crafted';

export function BlacksmithView({
  hud,
  onBuyWeapon,
  onSellWeapon,
  onUpgradeWeapons,
  onBuyArmor,
  onSellArmor,
  onBuyMaterial,
  onSellMaterial,
  onTrainSmith,
  onRentForge,
  onBuyCompound,
  onCollectIncome,
  onCompleteForge,
  onEquipCrafted,
  onGiveCraftedToCrew,
  onSellCrafted,
  onRepairCrafted,
  onBuyVarangianSaber,
  onPlayBellows,
  onPlayAnvil,
  onPlayQuench,
  onBuyLeatherBag,
  onBuyHorseSaddlebag,
  onBuyPickaxe,
  onApplyAlloy,
  onLearnAlloyBlueprint,
  onSmeltAlloy,
}: BlacksmithViewProps) {
  const [subTab, setSubTab] = useState<SmithSubTab>('shop');
  const [activeBlueprint, setActiveBlueprint] = useState<ForgeBlueprintDef | null>(null);
  const [confirmSellUniqueId, setConfirmSellUniqueId] = useState<string | null>(null);
  const [selectedCrucibleOres, setSelectedCrucibleOres] = useState<SmeltOreKey[]>([]);

  const ore = hud.inventory.ore ?? 0;
  const wood = hud.inventory.wood ?? 0;
  const hides = hud.inventory.hides ?? 0;
  const rentalActive = hud.ownsBlacksmith || (hud.forgeRentalTimeLeft > 0 && hud.forgeCraftsLeft > 0);
  const rankName = hud.smithApprenticed ? (SMITH_RANK_NAMES[hud.smithLevel] ?? 'Apprentice') : 'Uninitiated';
  const smithRank = hud.smithRank ?? getSmithRankFromXp(hud.smithXp);
  const maxXp = SMITH_RANK_XP_TABLE[SMITH_MAX_RANK] ?? 596200;
  const curRankXp = SMITH_RANK_XP_TABLE[smithRank] ?? 0;
  const nextRankXp = smithRank >= SMITH_MAX_RANK ? maxXp : (SMITH_RANK_XP_TABLE[smithRank + 1] ?? maxXp);
  const xpPct = smithRank >= SMITH_MAX_RANK
    ? 100
    : Math.max(0, Math.min(100, ((hud.smithXp - curRankXp) / Math.max(1, nextRankXp - curRankXp)) * 100));
  const nextTierThreshold = hud.smithLevel >= 5 ? maxXp : (SMITH_RANK_XP_THRESHOLDS[hud.smithLevel + 1] ?? maxXp);
  const overallPct = Math.max(0, Math.min(100, (hud.smithXp / Math.max(1, maxXp)) * 100));
  const odds = SMITH_RARITY_ODDS[Math.max(1, Math.min(5, hud.smithLevel))] ?? SMITH_RARITY_ODDS[1];
  const weaponUpgradeCost = hud.weaponLevel * 240;
  const repairableDamagedCount = hud.craftedWeapons.filter((cw) => {
    const r = migrateWeaponRarity(cw.rarity);
    const maxD = cw.maxDurability ?? WEAPON_RARITY_DEFS[r].durability;
    return isRarityRepairable(r) && (cw.durability ?? maxD) < maxD;
  }).length;

  if (activeBlueprint) {
    return (
      <ForgeMiniGame
        blueprint={activeBlueprint}
        smithLevel={hud.smithLevel}
        ownsBlacksmith={hud.ownsBlacksmith}
        exoticIngots={hud.exoticIngots}
        onPlayBellows={onPlayBellows}
        onPlayAnvil={onPlayAnvil}
        onPlayQuench={onPlayQuench}
        onComplete={(q, hammerScore) => onCompleteForge(activeBlueprint.id, q, hammerScore)}
        onEquip={onEquipCrafted}
        onGiveCrew={onGiveCraftedToCrew}
        onSell={onSellCrafted}
        onCancel={() => setActiveBlueprint(null)}
      />
    );
  }

  return (
    <div className="space-y-3">
      {/* Sub-navigation bar */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex gap-1">
          {([
            ['shop', 'Shop'],
            ['train', 'Train'],
            ['forge', 'Forge'],
            ['crafted', repairableDamagedCount > 0 ? `Crafted (${hud.craftedWeapons.length} · ${repairableDamagedCount} Fix)` : `Crafted (${hud.craftedWeapons.length})`],
          ] as [SmithSubTab, string][]).map(([id, label]) => (
            <button
              key={id}
              onClick={() => setSubTab(id)}
              className={`px-2.5 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                subTab === id
                  ? 'bg-amber-400 text-stone-950'
                  : 'bg-white/5 text-stone-300 hover:bg-white/10'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="text-[11px] text-stone-300 tabular-nums">
          Ore <strong className="text-sky-300">{ore}</strong> · Wood <strong className="text-amber-200">{wood}</strong> · Hides{' '}
          <strong className="text-emerald-300">{hides}</strong>
        </div>
      </div>

      {/* Ownership / Passive Income Strip */}
      {hud.ownsBlacksmith && (
        <div
          className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded border border-amber-400/40 text-xs"
          style={{ backgroundColor: 'rgba(224, 174, 72, 0.1)' }}
        >
          <span className="flex items-center gap-1.5 text-amber-200 font-semibold">
            <Crown className="w-3.5 h-3.5" />
            Owned Smithy · Free Unlimited Forging (+{SMITH_INCOME_PER_MIN}g/min)
          </span>
          {hud.smithIncomeBank > 0 && (
            <button
              onClick={onCollectIncome}
              className="px-2.5 py-1 rounded bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-[11px] tabular-nums cursor-pointer"
            >
              Collect {hud.smithIncomeBank}g
            </button>
          )}
        </div>
      )}

      {/* SHOP: Weapons, Armor & Raw Materials */}
      {subTab === 'shop' && (
        <div className="space-y-2.5">
          {/* Steel Tier Upgrade */}
          <div
            className="flex items-center justify-between gap-3 py-2.5 px-3 rounded border border-amber-400/25"
            style={{ backgroundColor: 'rgba(224,174,72,0.06)' }}
          >
            <div>
              <div className="font-semibold text-sm">Forged Steel Tier {hud.weaponLevel}/4</div>
              <p className="text-xs text-stone-400">Boosts all weapon &amp; crew combat damage</p>
            </div>
            {hud.weaponLevel < 4 ? (
              <button
                onClick={onUpgradeWeapons}
                disabled={hud.gold < weaponUpgradeCost}
                className={`px-3 py-1.5 rounded text-xs font-semibold tabular-nums whitespace-nowrap shrink-0 cursor-pointer ${
                  hud.gold >= weaponUpgradeCost
                    ? 'bg-amber-500 text-stone-950 hover:bg-amber-400'
                    : 'bg-white/5 text-stone-500 cursor-not-allowed'
                }`}
              >
                Upgrade · {weaponUpgradeCost}g
              </button>
            ) : (
              <span className="text-xs font-semibold text-amber-300">Maxed</span>
            )}
          </div>

          {/* Iron Pickaxe (required to mine ore veins) */}
          <div
            className="flex items-center justify-between gap-3 py-2.5 px-3 rounded border border-sky-400/30"
            style={{ backgroundColor: 'rgba(56,189,248,0.08)' }}
          >
            <div className="min-w-0">
              <div className="font-semibold text-sm flex items-center gap-1.5">
                <Hammer className="w-4 h-4 text-sky-300 shrink-0" />
                <span>Iron Pickaxe</span>
              </div>
              <p className="text-xs text-stone-300/90 mt-0.5">
                Required to mine iron, mithril, frost crystal &amp; adamantium ore nodes
              </p>
            </div>
            {hud.hasPickaxe ? (
              <span className="text-xs font-semibold text-emerald-300 shrink-0">Owned</span>
            ) : (
              <button
                type="button"
                onClick={onBuyPickaxe}
                disabled={hud.gold < PICKAXE_COST || !onBuyPickaxe}
                className={`px-3 py-1.5 rounded text-xs font-semibold tabular-nums whitespace-nowrap shrink-0 cursor-pointer ${
                  hud.gold >= PICKAXE_COST && onBuyPickaxe
                    ? 'bg-sky-400 text-stone-950 hover:bg-sky-300'
                    : 'bg-white/5 text-stone-500 cursor-not-allowed'
                }`}
              >
                Buy · {PICKAXE_COST}g
              </button>
            )}
          </div>

          {/* Player Bag (strict 1 bag on foot) */}
          <div
            className="flex items-center justify-between gap-3 py-2.5 px-3 rounded border border-emerald-400/30"
            style={{ backgroundColor: 'rgba(16,185,129,0.08)' }}
          >
            <div className="min-w-0">
              <div className="font-semibold text-sm flex items-center gap-1.5">
                <Backpack className="w-4 h-4 text-emerald-300 shrink-0" />
                <span>Player Leather Bag ({hud.extraLeatherBags}/{MAX_EXTRA_LEATHER_BAGS} max on foot)</span>
              </div>
              <p className="text-xs text-stone-300/90 mt-0.5 tabular-nums">
                +{LEATHER_BAG_BONUS_SLOTS} bag slots · Limit 1 personal bag
              </p>
            </div>
            {hud.extraLeatherBags < MAX_EXTRA_LEATHER_BAGS ? (
              <button
                type="button"
                onClick={onBuyLeatherBag}
                disabled={hud.gold < LEATHER_BAG_COST}
                className={`px-3 py-1.5 rounded text-xs font-semibold tabular-nums whitespace-nowrap shrink-0 cursor-pointer ${
                  hud.gold >= LEATHER_BAG_COST
                    ? 'bg-emerald-400 text-stone-950 hover:bg-emerald-300'
                    : 'bg-white/5 text-stone-500 cursor-not-allowed'
                }`}
              >
                Buy · {LEATHER_BAG_COST}g
              </button>
            ) : (
              <span className="text-xs font-semibold text-emerald-300 shrink-0">Equipped</span>
            )}
          </div>

          {/* Horse Saddlebags (max 2 attached to an owned Horse) */}
          <div
            className="flex items-center justify-between gap-3 py-2.5 px-3 rounded border border-amber-400/30"
            style={{ backgroundColor: 'rgba(245,158,11,0.08)' }}
          >
            <div className="min-w-0">
              <div className="font-semibold text-sm flex items-center gap-1.5">
                <Backpack className="w-4 h-4 text-amber-300 shrink-0" />
                <span>Horse Saddlebags ({hud.horseSaddlebags}/{MAX_HORSE_SADDLEBAGS} max)</span>
              </div>
              <p className="text-xs text-stone-300/90 mt-0.5 tabular-nums">
                +{SADDLEBAG_BONUS_SLOTS} bag slots each ·{' '}
                {hud.horses.length > 0 || hud.hasHorse ? 'Attached to your horse' : 'Requires owning a horse'}
              </p>
            </div>
            {hud.horseSaddlebags < MAX_HORSE_SADDLEBAGS ? (
              <button
                type="button"
                onClick={onBuyHorseSaddlebag}
                disabled={hud.gold < SADDLEBAG_COST || (hud.horses.length === 0 && !hud.hasHorse)}
                className={`px-3 py-1.5 rounded text-xs font-semibold tabular-nums whitespace-nowrap shrink-0 cursor-pointer ${
                  hud.gold >= SADDLEBAG_COST && (hud.horses.length > 0 || hud.hasHorse)
                    ? 'bg-amber-400 text-stone-950 hover:bg-amber-300'
                    : 'bg-white/5 text-stone-500 cursor-not-allowed'
                }`}
              >
                Buy · {SADDLEBAG_COST}g
              </button>
            ) : (
              <span className="text-xs font-semibold text-amber-300 shrink-0">Maxed (2/2)</span>
            )}
          </div>

          {/* Weapons Rack with full stats + Buy / Sell */}
          <div className="text-[11px] font-semibold text-stone-400 uppercase tracking-wide pt-1">
            Weapons Rack
          </div>
          {(['spear', 'bow', 'sword', 'axe'] as WeaponId[]).map((id) => {
            const w = WEAPONS[id];
            const owned = hud.unlockedWeapons.includes(id);
            const hasFirstDiscount = hud.torvaldIntroDone && !hud.torvaldFirstWeaponDiscountUsed;
            const buyCost = hasFirstDiscount
              ? Math.round(w.unlockCost * (1 - TORVALD_FIRST_WEAPON_DISCOUNT))
              : w.unlockCost;
            const canBuy = !owned && hud.gold >= buyCost;
            return (
              <div
                key={id}
                className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 py-2.5 px-3 rounded border border-white/10"
                style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Swords className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    <span className="font-semibold text-sm">{w.name}</span>
                    {!owned && hasFirstDiscount && (
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-400/35">
                        -30% First Weapon
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-stone-300 mt-0.5 tabular-nums">
                    DMG {w.damage} · Dur {owned ? (hud.normalWeaponDurability?.[id] ?? WEAPON_RARITY_DEFS.Common.durability) : WEAPON_RARITY_DEFS.Common.durability}/{WEAPON_RARITY_DEFS.Common.durability} · Wt {w.weight}
                  </div>
                  <div className="text-[10px] text-rose-300/90 mt-0.5">
                    Cannot be repaired — replace or forge a higher tier
                  </div>
                </div>
                {owned ? (
                  <button
                    onClick={() => onSellWeapon(id)}
                    className="px-3 py-1.5 rounded bg-white/10 hover:bg-red-500/80 text-stone-200 hover:text-white text-xs font-semibold tabular-nums whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Sell · {w.sellValue.toLocaleString()}g
                  </button>
                ) : (
                  <button
                    onClick={() => onBuyWeapon(id)}
                    disabled={!canBuy}
                    className={`px-3 py-1.5 rounded text-xs font-semibold tabular-nums whitespace-nowrap shrink-0 cursor-pointer ${
                      canBuy
                        ? 'bg-amber-500 text-stone-950 hover:bg-amber-400'
                        : 'bg-white/5 text-stone-500 cursor-not-allowed'
                    }`}
                  >
                    Buy ·{' '}
                    {hasFirstDiscount ? (
                      <>
                        <span className="line-through opacity-65 mr-1">{w.unlockCost.toLocaleString()}g</span>
                        {buyCost.toLocaleString()}g
                      </>
                    ) : (
                      `${buyCost.toLocaleString()}g`
                    )}
                  </button>
                )}
              </div>
            );
          })}

          {/* Varangian Curved Saber (Blacksmith exclusive weapon import) */}
          <div
            className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 py-2.5 px-3 rounded border border-sky-400/35"
            style={{ backgroundColor: 'rgba(56, 189, 248, 0.06)' }}
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <Swords className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                <span className="font-semibold text-sm text-sky-100">Varangian Curved Saber</span>
                <span className="px-1.5 py-0.5 rounded border border-sky-400/40 bg-sky-500/15 text-[9px] font-bold uppercase text-sky-200">
                  Uncommon / Rare
                </span>
              </div>
              <div className="text-[11px] text-stone-300 mt-0.5">
                Foreign curved steel blade added to your crafted armory · Repairable
              </div>
            </div>
            <button
              type="button"
              onClick={onBuyVarangianSaber}
              disabled={hud.gold < 780}
              className={`px-3 py-1.5 rounded text-xs font-semibold tabular-nums whitespace-nowrap shrink-0 cursor-pointer ${
                hud.gold >= 780
                  ? 'bg-sky-400 text-stone-950 hover:bg-sky-300'
                  : 'bg-white/5 text-stone-500 cursor-not-allowed'
              }`}
            >
              Buy · 780g
            </button>
          </div>

          {/* Mythical Relics Notice (Never sold by vendors) */}
          <div className="text-[11px] font-semibold text-fuchsia-300 uppercase tracking-wide pt-2">
            Mythical Relics (Never Sold)
          </div>
          <div
            className={`py-2.5 px-3 rounded border ${WEAPON_RARITY_DEFS.Mythical.borderClass}`}
            style={{ backgroundColor: 'rgba(213, 0, 249, 0.07)' }}
          >
            <div className="flex flex-wrap items-center gap-1.5">
              <Swords className="w-3.5 h-3.5 text-fuchsia-300 shrink-0" />
              <span className="font-semibold text-sm text-fuchsia-100">Sacred Konungr Relics</span>
              <span className={`px-1.5 py-0.5 rounded border text-[9px] font-bold uppercase ${WEAPON_RARITY_DEFS.Mythical.badgeClass}`}>
                Mythical
              </span>
            </div>
            <p className="text-[11px] text-stone-300 mt-1 leading-relaxed">
              No blacksmith, harbor market, or traveling merchant sells Mythical weapons or armor.
              <br />
              <span className="text-fuchsia-200/90 font-medium">Origin: ???</span> — Found only in the far reaches of the world or forged at <strong className="text-fuchsia-200">Mythical Blacksmithing Rank 96+</strong>.
            </p>
          </div>

          {/* Armor Rack */}
          <div className="text-[11px] font-semibold text-stone-400 uppercase tracking-wide pt-1">
            Armor &amp; Protection
          </div>
          {(['leather', 'mail', 'plate'] as ArmorId[]).map((id) => {
            const a = ARMOR_DEFS[id];
            const owned = hud.ownedArmors.includes(id);
            const equipped = hud.armor === id;
            const canBuy = !owned && hud.gold >= a.cost;
            return (
              <div
                key={id}
                className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 py-2.5 px-3 rounded border border-white/10"
                style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <Shield className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                    <span className="font-semibold text-sm">{a.name}</span>
                    {equipped && <span className="text-[10px] text-emerald-300 font-semibold">Equipped</span>}
                  </div>
                  <div className="text-[11px] text-stone-400 tabular-nums">
                    -{Math.round(a.defensePct * 100)}% Damage · Wt {a.weight} — {a.description}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {owned ? (
                    <>
                      {!equipped && (
                        <button
                          onClick={() => onBuyArmor(id)}
                          className="px-2.5 py-1.5 rounded bg-sky-400 hover:bg-sky-300 text-stone-950 text-xs font-semibold cursor-pointer"
                        >
                          Equip
                        </button>
                      )}
                      <button
                        onClick={() => onSellArmor(id)}
                        className="px-2.5 py-1.5 rounded bg-white/10 hover:bg-red-500/80 text-stone-200 hover:text-white text-xs font-semibold tabular-nums cursor-pointer"
                      >
                        Sell · {a.sellValue}g
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={() => onBuyArmor(id)}
                      disabled={!canBuy}
                      className={`px-3 py-1.5 rounded text-xs font-semibold tabular-nums cursor-pointer ${
                        canBuy
                          ? 'bg-amber-500 text-stone-950 hover:bg-amber-400'
                          : 'bg-white/5 text-stone-500 cursor-not-allowed'
                      }`}
                    >
                      Buy · {a.cost}g
                    </button>
                  )}
                </div>
              </div>
            );
          })}

          {/* Raw Materials Merchant (prevents soft-lock after renting forge!) */}
          <div className="text-[11px] font-semibold text-stone-400 uppercase tracking-wide pt-1">
            Raw Forge Materials (Also Mine Ore &amp; Chop Wood Outside)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {([
              ['ore', 'Iron Ore', MARKET_PRICES.oreBuy, MARKET_PRICES.oreSell, CARGO_WEIGHTS.ore, ore],
              ['wood', 'Timber Wood', MARKET_PRICES.woodBuy, MARKET_PRICES.woodSell, CARGO_WEIGHTS.wood, wood],
            ] as const).map(([kind, label, buyP, sellP, wt, have]) => (
              <div
                key={kind}
                className="flex items-center justify-between gap-2 py-2 px-3 rounded border border-white/10"
                style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
              >
                <div>
                  <div className="text-xs font-semibold">{label}</div>
                  <div className="text-[10.5px] text-stone-400 tabular-nums">
                    Have {have} · {wt} wt
                  </div>
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() => onBuyMaterial(kind, 1)}
                    disabled={getTotalSilver(hud) < buyP || hud.cargoUsed + wt > hud.cargoMax}
                    className={`px-2 py-1 rounded text-[11px] font-semibold tabular-nums cursor-pointer ${
                      getTotalSilver(hud) >= buyP && hud.cargoUsed + wt <= hud.cargoMax
                        ? 'bg-emerald-500 text-stone-950 hover:bg-emerald-400'
                        : 'bg-white/5 text-stone-500 cursor-not-allowed'
                    }`}
                  >
                    +{formatMoney(buyP)}
                  </button>
                  <button
                    onClick={() => onSellMaterial(kind, 1)}
                    disabled={have < 1}
                    className={`px-2 py-1 rounded text-[11px] font-semibold tabular-nums cursor-pointer ${
                      have >= 1
                        ? 'bg-amber-500/80 text-stone-950 hover:bg-amber-400'
                        : 'bg-white/5 text-stone-500 cursor-not-allowed'
                    }`}
                  >
                    Sell {formatMoney(sellP)}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TRAIN: 1,000g One-Time Apprenticeship + Forging Rank Odds */}
      {subTab === 'train' && (
        <div className="space-y-3">
          <div
            className="p-4 rounded border border-amber-400/35"
            style={{ backgroundColor: 'rgba(224,174,72,0.07)' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-display text-lg text-amber-300">
                {rankName} Smith{' '}
                {hud.smithApprenticed
                  ? `· Rank ${smithRank}/${SMITH_MAX_RANK} (${getSmithRankRangeLabel(hud.smithLevel)})`
                  : ''}
              </div>
              <span className="text-xs text-stone-300 tabular-nums">
                {!hud.smithApprenticed
                  ? 'Locked'
                  : smithRank >= SMITH_MAX_RANK
                    ? `${hud.smithXp.toLocaleString()} XP · Max Rank`
                    : `${hud.smithXp.toLocaleString()} / ${nextRankXp.toLocaleString()} XP`}
              </span>
            </div>
            <div className="h-2 rounded bg-black/50 overflow-hidden mt-2">
              <div
                className="h-full bg-amber-400 transition-all duration-150"
                style={{ width: `${hud.smithApprenticed ? xpPct : 0}%` }}
              />
            </div>
            {hud.smithApprenticed && (
              <div className="flex flex-wrap items-center justify-between gap-2 mt-1.5 text-[10px] text-stone-400 tabular-nums">
                <span>
                  {hud.smithLevel >= 5
                    ? `Pinnacle Mythical Tier (${overallPct.toFixed(1)}% to Rank 100)`
                    : `Next Tier (${SMITH_RANK_NAMES[hud.smithLevel + 1]}): ${nextTierThreshold.toLocaleString()} XP`}
                </span>
                <span>Overall Mastery: {overallPct.toFixed(1)}%</span>
              </div>
            )}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-1 mt-3 text-center">
              {WEAPON_RARITY_ORDER.map((rKey, idx) => {
                const rDef = WEAPON_RARITY_DEFS[rKey];
                return (
                  <div
                    key={rKey}
                    className={`py-1.5 px-1 rounded border text-[10px] tabular-nums ${rDef.borderClass} bg-black/35`}
                  >
                    <div className="font-semibold truncate" style={{ color: rDef.color }}>{rDef.label}</div>
                    <div className="text-stone-300 mt-0.5">{odds[idx]}%</div>
                  </div>
                );
              })}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 mt-3 text-[10px] tabular-nums">
              {[
                { tier: 1, name: 'Apprentice', range: '1–20', xp: '0+', span: '1–4 mo' },
                { tier: 2, name: 'Journeyman', range: '21–45', xp: '3.2k', span: '6–12 mo' },
                { tier: 3, name: 'Master', range: '46–75', xp: '21.2k', span: '1–2 yr' },
                { tier: 4, name: 'Grandmaster', range: '76–95', xp: '106.2k', span: '2–4+ yr' },
                { tier: 5, name: 'Mythical', range: '96–100', xp: '346.2k', span: 'Pinnacle' },
              ].map((m) => {
                const reached = hud.smithApprenticed && hud.smithLevel >= m.tier;
                const active = hud.smithApprenticed && hud.smithLevel === m.tier;
                return (
                  <div
                    key={m.tier}
                    className={`p-1.5 rounded border ${
                      active
                        ? 'border-amber-400/60 bg-amber-400/15 text-amber-200'
                        : reached
                          ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200'
                          : 'border-white/10 bg-black/30 text-stone-400'
                    }`}
                  >
                    <div className="font-semibold truncate">{m.name}</div>
                    <div className="text-[9px] opacity-85">R{m.range} · {m.xp} XP</div>
                    <div className="text-[9px] opacity-70">{m.span}</div>
                  </div>
                );
              })}
            </div>
          </div>

          <div
            className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 p-3.5 rounded border border-white/10"
            style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
          >
            <div>
              <div className="font-semibold text-sm">
                {hud.smithApprenticed ? 'Long-Term Forging Mastery & Diminishing Returns' : 'Learn Basic Blacksmithing'}
              </div>
              <p className="text-xs text-stone-400 mt-0.5">
                {hud.smithApprenticed
                  ? 'Forging below your tier gives steep diminishing returns (1 below: 22%, 2 below: 8%, 3+ below: 0% XP). Each craft consumes stamina, charcoal/wood fuel, and in-game hours—Earl/Barracks commissions and Sky-Iron ingots award the highest XP.'
                  : hud.torvaldIntroDone
                    ? `Because Torvald knew your dad, he offers his apprenticeship for ${SMITH_APPRENTICESHIP_COST.toLocaleString()}g instead of ${SMITH_APPRENTICESHIP_FULL_COST.toLocaleString()}g!`
                    : `One-time ${SMITH_APPRENTICESHIP_FULL_COST.toLocaleString()}g apprenticeship unlocks the forge and basics. Afterwards, every weapon you forge earns rank XP on a multi-year 100-rank curve.`}
              </p>
            </div>
            {!hud.smithApprenticed ? (() => {
              const appCost = hud.torvaldIntroDone ? SMITH_APPRENTICESHIP_COST : SMITH_APPRENTICESHIP_FULL_COST;
              return (
                <button
                  onClick={onTrainSmith}
                  disabled={hud.gold < appCost}
                  className={`px-4 py-2 rounded text-xs font-bold tabular-nums whitespace-nowrap shrink-0 cursor-pointer ${
                    hud.gold >= appCost
                      ? 'bg-amber-400 text-stone-950 hover:bg-amber-300'
                      : 'bg-white/5 text-stone-500 cursor-not-allowed'
                  }`}
                >
                  Enroll ·{' '}
                  {hud.torvaldIntroDone ? (
                    <>
                      <span className="line-through opacity-65 mr-1">{SMITH_APPRENTICESHIP_FULL_COST.toLocaleString()}g</span>
                      {appCost.toLocaleString()}g
                    </>
                  ) : (
                    `${appCost.toLocaleString()}g`
                  )}
                </button>
              );
            })() : (
              <span className="text-xs font-bold text-emerald-300 whitespace-nowrap">Apprenticed</span>
            )}
          </div>
        </div>
      )}

      {/* FORGE: Daily Rental, Compound Ownership & Blueprint Launcher */}
      {subTab === 'forge' && (
        <div className="space-y-2.5">
          {!hud.ownsBlacksmith && (
            <div
              className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 p-3 rounded border border-orange-400/35"
              style={{ backgroundColor: 'rgba(217, 108, 36, 0.09)' }}
            >
              <div>
                <div className="flex items-center gap-1.5 font-semibold text-sm text-orange-200">
                  <Flame className="w-4 h-4" />
                  {rentalActive
                    ? `Forge Rental Active · ${hud.forgeCraftsLeft}/${FORGE_CRAFTS_PER_RENTAL} Crafts Left`
                    : 'Rent the Forge (1 Day Pass)'}
                </div>
                <p className="text-xs text-stone-300 mt-0.5 tabular-nums">
                  {rentalActive
                    ? `${Math.floor(hud.forgeRentalTimeLeft / 60)}m ${hud.forgeRentalTimeLeft % 60}s remaining on pass`
                    : `Craft up to ${FORGE_CRAFTS_PER_RENTAL} weapons in one heated session`}
                </p>
              </div>
              {!rentalActive && (
                <button
                  onClick={onRentForge}
                  disabled={hud.gold < FORGE_RENTAL_COST}
                  className={`px-3.5 py-2 rounded text-xs font-bold tabular-nums whitespace-nowrap shrink-0 cursor-pointer ${
                    hud.gold >= FORGE_RENTAL_COST
                      ? 'bg-orange-500 text-stone-950 hover:bg-orange-400'
                      : 'bg-white/5 text-stone-500 cursor-not-allowed'
                  }`}
                >
                  Rent · {FORGE_RENTAL_COST}g
                </button>
              )}
            </div>
          )}

          {!hud.smithApprenticed && (() => {
            const appCost = hud.torvaldIntroDone ? SMITH_APPRENTICESHIP_COST : SMITH_APPRENTICESHIP_FULL_COST;
            return (
              <div
                className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 p-3 rounded border border-amber-400/45"
                style={{ backgroundColor: 'rgba(224,174,72,0.1)' }}
              >
                <div>
                  <div className="font-semibold text-sm text-amber-200">Apprenticeship Required to Forge</div>
                  <p className="text-xs text-stone-300 mt-0.5">
                    {hud.torvaldIntroDone
                      ? `Friend-of-your-dad discount: ${appCost.toLocaleString()}g (instead of ${SMITH_APPRENTICESHIP_FULL_COST.toLocaleString()}g) to learn the forge basics.`
                      : `Pay Torvald's one-time ${appCost.toLocaleString()}g fee to learn the forge basics.`}
                  </p>
                </div>
                <button
                  onClick={onTrainSmith}
                  disabled={hud.gold < appCost}
                  className={`px-3.5 py-2 rounded text-xs font-bold tabular-nums whitespace-nowrap shrink-0 cursor-pointer ${
                    hud.gold >= appCost
                      ? 'bg-amber-400 text-stone-950 hover:bg-amber-300'
                      : 'bg-white/5 text-stone-500 cursor-not-allowed'
                  }`}
                >
                  Enroll ·{' '}
                  {hud.torvaldIntroDone ? (
                    <>
                      <span className="line-through opacity-65 mr-1">{SMITH_APPRENTICESHIP_FULL_COST.toLocaleString()}g</span>
                      {appCost.toLocaleString()}g
                    </>
                  ) : (
                    `${appCost.toLocaleString()}g`
                  )}
                </button>
              </div>
            );
          })()}

          {hud.exoticIngots > 0 && (
            <div className="px-3 py-1.5 rounded border border-teal-400/40 bg-teal-500/10 text-[11px] text-teal-200 tabular-nums">
              Sky-Iron Ingots ready: <strong>{hud.exoticIngots}</strong> (next forge auto-boosts Rare–Mystical odds!)
            </div>
          )}

          {/* Multi-Ore Furnace Alloy Smelting & Learnable Blueprints */}
          {(() => {
            const learnedSet = new Set<AlloyKey>(hud.learnedAlloyBlueprints ?? []);
            const oreStock: { key: SmeltOreKey; label: string; count: number; color: string }[] = [
              { key: 'ore', label: 'Iron Ore', count: ore, color: '#93c5fd' },
              { key: 'mithrilOre', label: 'Mithril Ore', count: hud.mithrilOre ?? 0, color: '#6ee7b7' },
              { key: 'moonOre', label: 'Moonlight Ore', count: hud.moonOre ?? 0, color: '#e879f9' },
              { key: 'adamantiumOre', label: 'Adamantium Ore', count: hud.adamantiumOre ?? 0, color: '#c084fc' },
              { key: 'frostCrystal', label: 'Frost Crystal', count: hud.frostCrystal ?? 0, color: '#67e8f9' },
            ];
            const getOreHave = (k: SmeltOreKey) => oreStock.find((o) => o.key === k)?.count ?? 0;
            const toggleCrucibleOre = (k: SmeltOreKey) => {
              setSelectedCrucibleOres((prev) => (prev.includes(k) ? prev.filter((x) => x !== k) : [...prev, k]));
            };
            const matchingBps = selectedCrucibleOres.length === 0
              ? ALLOY_BLUEPRINTS
              : ALLOY_BLUEPRINTS.filter((bp) => selectedCrucibleOres.every((k) => bp.inputs.some((i) => i.key === k)));

            return (
              <div
                className="p-3 rounded border border-orange-400/40 space-y-2.5"
                style={{ backgroundColor: 'rgba(124, 45, 18, 0.16)' }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-semibold text-xs text-orange-200 flex items-center gap-1.5">
                    <Flame className="w-3.5 h-3.5 text-orange-400" />
                    <span>Furnace Fire · Multi-Ore Alloy Crucible</span>
                  </div>
                  <span className="text-[10.5px] text-stone-300 tabular-nums">
                    Blueprints Learned: <strong className="text-amber-300">{learnedSet.size}/{ALLOY_BLUEPRINTS.length}</strong>
                  </span>
                </div>
                <p className="text-[10.5px] text-stone-300/90">
                  Select ores to toss into the fire together (e.g. Iron + Moonlight Ore). You must learn an alloy blueprint before melting it.
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {oreStock.map((o) => {
                    const active = selectedCrucibleOres.includes(o.key);
                    return (
                      <button
                        key={o.key}
                        type="button"
                        onClick={() => toggleCrucibleOre(o.key)}
                        className={`px-2 py-1 rounded border text-[10.5px] font-semibold tabular-nums cursor-pointer transition-colors ${
                          active
                            ? 'border-orange-300 bg-orange-500/30 text-orange-100'
                            : 'border-white/10 bg-black/25 text-stone-300 hover:bg-white/10'
                        }`}
                      >
                        <span style={{ color: o.color }}>{o.label}</span>: {o.count}
                      </button>
                    );
                  })}
                  {selectedCrucibleOres.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setSelectedCrucibleOres([])}
                      className="px-2 py-1 rounded border border-white/10 bg-white/5 hover:bg-white/10 text-[10.5px] text-stone-400 cursor-pointer"
                    >
                      Show All
                    </button>
                  )}
                </div>
                <div className="space-y-1.5">
                  {matchingBps.length === 0 ? (
                    <div className="text-[11px] text-stone-400 py-1.5">
                      No known alloy combines those exact ores. Clear filter to inspect all 5 alloy blueprints.
                    </div>
                  ) : (
                    matchingBps.map((bp) => {
                      const learned = learnedSet.has(bp.alloyKey);
                      const hasOres = bp.inputs.every((i) => getOreHave(i.key) >= i.qty);
                      const meetsLv = hud.smithLevel >= bp.minSmithLevel;
                      const canLearn = !learned && meetsLv && hud.gold >= bp.blueprintCostGold;
                      const canSmelt = learned && hasOres && Boolean(onSmeltAlloy);
                      const alloyDef = ALLOY_DEFS[bp.alloyKey];
                      return (
                        <div
                          key={bp.id}
                          className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 p-2 rounded border border-white/10"
                          style={{ backgroundColor: 'rgba(10, 12, 16, 0.45)' }}
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5 text-[11.5px] font-bold">
                              <span style={{ color: bp.color }}>{alloyDef.label}</span>
                              <span className={`px-1.5 py-0.5 rounded text-[9px] uppercase border ${
                                learned
                                  ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200'
                                  : 'border-amber-400/40 bg-amber-500/15 text-amber-200'
                              }`}>
                                {learned ? 'Learned' : `Locked · Lv.${bp.minSmithLevel}+`}
                              </span>
                            </div>
                            <div className="text-[10.5px] text-stone-300 tabular-nums mt-0.5">
                              {bp.inputs.map((i) => (
                                <span
                                  key={i.key}
                                  className={`mr-2 ${getOreHave(i.key) >= i.qty ? 'text-stone-200' : 'text-rose-300'}`}
                                >
                                  {i.qty} {i.label}
                                </span>
                              ))}
                              <span className="text-stone-500">·</span>{' '}
                              <span className="text-teal-300">+{alloyDef.bonusDamage} DMG / +{alloyDef.bonusDurability} Dur</span>
                            </div>
                          </div>
                          {!learned ? (
                            <button
                              type="button"
                              disabled={!canLearn || !onLearnAlloyBlueprint}
                              onClick={() => onLearnAlloyBlueprint?.(bp.alloyKey)}
                              className={`px-2.5 py-1.5 rounded text-[11px] font-bold whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                                canLearn && onLearnAlloyBlueprint
                                  ? 'bg-amber-400 hover:bg-amber-300 text-stone-950'
                                  : 'bg-white/5 text-stone-500 cursor-not-allowed'
                              }`}
                            >
                              {!meetsLv ? `Need Lv.${bp.minSmithLevel}` : `Learn · ${bp.blueprintCostGold}g`}
                            </button>
                          ) : (
                            <button
                              type="button"
                              disabled={!canSmelt}
                              onClick={() => {
                                onPlayBellows();
                                onSmeltAlloy?.(bp.alloyKey);
                              }}
                              className={`px-2.5 py-1.5 rounded text-[11px] font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                                canSmelt
                                  ? 'bg-orange-500 hover:bg-orange-400 text-stone-950'
                                  : 'bg-white/5 text-stone-500 cursor-not-allowed'
                              }`}
                            >
                              {hasOres ? 'Melt Together' : 'Need Ores'}
                            </button>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            );
          })()}

          {/* Alloy Tempering Panel */}
          <div
            className="p-3 rounded border border-teal-400/35 space-y-2"
            style={{ backgroundColor: 'rgba(20, 184, 166, 0.08)' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-semibold text-xs text-teal-200">
                Temper Equipped Forged Weapon with Hybrid Alloy
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
              {(['mithrilSteelAlloy', 'moonIronAlloy', 'adamantMithrilAlloy', 'lunarAdamantAlloy', 'trinityStarAlloy'] as AlloyKey[]).map((aKey) => {
                const def = ALLOY_DEFS[aKey];
                const have = hud[aKey] ?? 0;
                const canApply = have > 0 && Boolean(hud.equippedCraftedId) && Boolean(onApplyAlloy);
                return (
                  <button
                    key={aKey}
                    type="button"
                    disabled={!canApply}
                    onClick={() => onApplyAlloy?.(aKey)}
                    className={`p-2 rounded border text-left transition cursor-pointer ${
                      canApply
                        ? 'border-teal-300/60 bg-teal-500/20 hover:bg-teal-500/30 text-stone-100'
                        : 'border-white/10 bg-black/25 text-stone-500 cursor-not-allowed'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 text-[11px] font-bold">
                      <span style={{ color: canApply ? def.color : undefined }} className="truncate">{def.label}</span>
                      <span className="tabular-nums shrink-0">×{have}</span>
                    </div>
                    <div className="text-[10px] opacity-85 mt-0.5 tabular-nums">
                      +{def.bonusDamage} DMG · +{def.bonusDurability} Dur
                    </div>
                  </button>
                );
              })}
            </div>
            {!hud.equippedCraftedId && (
              <div className="text-[10px] text-amber-300/90">
                Equip a forged weapon first to temper it with an alloy.
              </div>
            )}
          </div>

          {/* Blueprint List */}
          {(() => {
            const ownedIds = hud.ownedBlueprintIds ?? [];
            const isOwnedBp = (bp: (typeof FORGE_BLUEPRINTS)[number]) =>
              !bp.merchantSold || ownedIds.includes(bp.id) || (bp.id === 'sunblade' && hud.hasRunicBlueprint);
            const merchantOwnedCount = FORGE_BLUEPRINTS.filter((bp) => bp.merchantSold && isOwnedBp(bp)).length;
            const unlockedBps = FORGE_BLUEPRINTS.filter((bp) => isOwnedBp(bp));
            const lockedCount = FORGE_BLUEPRINTS.length - unlockedBps.length;
            return (
              <>
                <div className="flex items-center justify-between px-3 py-1.5 rounded border border-white/10 bg-white/[0.03] text-[11px] text-stone-300 tabular-nums">
                  <span>Merchant Blueprints Unlocked</span>
                  <strong className="text-amber-300">
                    {merchantOwnedCount} / {MAX_MERCHANT_BLUEPRINTS}
                    {lockedCount > 0 ? ` · Buy more from Orik` : ' · Complete'}
                  </strong>
                </div>
                {(hud.meteoricIron > 0 || hud.runeSteel > 0 || hud.dragonBone > 0) && (
                  <div className="px-3 py-1.5 rounded border border-fuchsia-400/40 bg-fuchsia-500/10 text-[11px] text-fuchsia-200 tabular-nums flex flex-wrap gap-x-3 gap-y-0.5">
                    <span>Meteoric Iron: <strong>{hud.meteoricIron}</strong></span>
                    <span>Rune-Steel: <strong>{hud.runeSteel}</strong></span>
                    <span>Dragon-Bone: <strong>{hud.dragonBone}</strong></span>
                  </div>
                )}
                {unlockedBps.map((bp) => {
                  const isMythicalBp = bp.blueprintTier === 'Mythical';
                  const minRank = bp.minSmithRank ?? 0;
                  const meetsRank = !isMythicalBp || smithRank >= Math.max(96, minRank);
                  const meetsSkill = hud.smithLevel >= bp.minSkill;
                  const meetsOwner = !bp.requiresOwnership || hud.ownsBlacksmith;
                  const fuelWood = isMythicalBp ? 8 : getForgeWoodFuelCost(bp.minSkill);
                  const totalWood = bp.woodCost + fuelWood;
                  const stamCost = isMythicalBp ? 85 : getForgeStaminaCost(bp.minSkill);
                  const hrsCost = (getForgeTimeAdvance(bp.minSkill) * 24).toFixed(1);
                  const drMult = getSmithXpMultiplier(hud.smithLevel, bp.minSkill);
                  const estXp = getForgeXpReward(bp.minSkill, 'Standard', hud.smithLevel, hud.exoticIngots > 0);
                  const mIronNeed = bp.meteoricIronCost ?? 0;
                  const rSteelNeed = bp.runeSteelCost ?? 0;
                  const dBoneNeed = bp.dragonBoneCost ?? 0;
                  const hasRareMats =
                    (hud.meteoricIron ?? 0) >= mIronNeed &&
                    (hud.runeSteel ?? 0) >= rSteelNeed &&
                    (hud.dragonBone ?? 0) >= dBoneNeed;
                  const hasStamina = hud.stamina >= stamCost;
                  const hasMats = ore >= bp.oreCost && wood >= totalWood && hides >= bp.hideCost;
                  const canForge =
                    hud.smithApprenticed &&
                    rentalActive &&
                    meetsSkill &&
                    meetsRank &&
                    meetsOwner &&
                    hasMats &&
                    hasRareMats &&
                    hasStamina;
                  const rDef = bp.blueprintTier ? WEAPON_RARITY_DEFS[bp.blueprintTier] : null;
                  return (
                    <div
                      key={bp.id}
                      className={`flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 p-2.5 px-3 rounded border ${
                        isMythicalBp ? WEAPON_RARITY_DEFS.Mythical.borderClass : 'border-white/10'
                      }`}
                      style={{
                        backgroundColor: isMythicalBp ? 'rgba(213, 0, 249, 0.08)' : 'rgba(255,255,255,0.03)',
                      }}
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <Hammer className={`w-3.5 h-3.5 shrink-0 ${isMythicalBp ? 'text-fuchsia-300' : 'text-amber-300'}`} />
                          <span className={`font-semibold text-sm ${isMythicalBp ? 'text-fuchsia-100' : ''}`}>
                            {bp.name}
                          </span>
                          {bp.blueprintTier && rDef && (
                            <span className={`px-1.5 py-0.5 rounded border text-[9px] font-bold uppercase ${rDef.badgeClass}`}>
                              {bp.blueprintTier}
                            </span>
                          )}
                          <span className={`text-[10px] tabular-nums ${meetsSkill && meetsRank ? 'text-stone-400' : 'text-red-300 font-semibold'}`}>
                            {isMythicalBp
                              ? `Rank ${Math.max(96, minRank)}+`
                              : (SMITH_RANK_NAMES[bp.minSkill] ?? `Lv ${bp.minSkill}`)}
                          </span>
                          {bp.requiresOwnership && (
                            <span className="text-[10px] text-amber-300 font-semibold">Owner</span>
                          )}
                          {hud.smithApprenticed && meetsSkill && meetsRank && (
                            <span
                              className={`text-[10px] font-semibold tabular-nums ${
                                drMult === 0
                                  ? 'text-stone-500'
                                  : drMult < 1
                                    ? 'text-orange-300'
                                    : 'text-emerald-300'
                              }`}
                            >
                              {drMult === 0
                                ? '0 XP (Outleveled)'
                                : drMult < 1
                                  ? `~+${estXp} XP (${Math.round(drMult * 100)}%)`
                                  : `~+${estXp} XP`}
                            </span>
                          )}
                        </div>
                        {isMythicalBp && !meetsRank ? (
                          <div className="text-[11px] text-fuchsia-200/85 mt-0.5">
                            Requires Mythical Blacksmithing Rank {Math.max(96, minRank)}+ · {bp.originLabel ?? 'Origin: ???'}
                          </div>
                        ) : (
                          <>
                            <div className="text-[11px] text-stone-400 mt-0.5 tabular-nums">
                              {bp.oreCost} Ore · {totalWood} Wood ({bp.woodCost}+{fuelWood} fuel){bp.hideCost > 0 ? ` · ${bp.hideCost} Hide` : ''} · {stamCost} Stam · {hrsCost}h · {bp.baseDamage} DMG · ~{bp.baseSell.toLocaleString()}g
                            </div>
                            {isMythicalBp && (
                              <div className={`text-[10.5px] mt-0.5 tabular-nums ${hasRareMats ? 'text-fuchsia-200' : 'text-rose-300'}`}>
                                Relics: {mIronNeed} Meteoric Iron · {rSteelNeed} Rune-Steel · {dBoneNeed} Dragon-Bone · {bp.originLabel ?? 'Origin: ???'}
                              </div>
                            )}
                          </>
                        )}
                      </div>
                      <button
                        onClick={() => setActiveBlueprint(bp)}
                        disabled={!canForge}
                        className={`px-3.5 py-2 rounded text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                          canForge
                            ? isMythicalBp
                              ? 'bg-fuchsia-500 hover:bg-fuchsia-400 text-white'
                              : 'bg-amber-400 hover:bg-amber-300 text-stone-950'
                            : 'bg-white/5 text-stone-500 cursor-not-allowed'
                        }`}
                      >
                        {isMythicalBp && !meetsRank
                          ? `Rank ${Math.max(96, minRank)}+`
                          : isMythicalBp && !hasRareMats
                            ? 'Need Relics'
                            : !hasStamina && hasMats && meetsSkill && meetsRank && meetsOwner && hud.smithApprenticed && rentalActive
                              ? 'Low Stam'
                              : 'Forge Now'}
                      </button>
                    </div>
                  );
                })}
              </>
            );
          })()}

          {/* Endgame Sink: Buy Ownership of Blacksmith Compound */}
          {!hud.ownsBlacksmith && (
            <div
              className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 p-3.5 rounded border border-amber-400/40 mt-2"
              style={{ backgroundColor: 'rgba(224,174,72,0.08)' }}
            >
              <div>
                <div className="font-display text-sm font-bold text-amber-300">
                  Buy Full Ownership of Blacksmith Compound
                </div>
                <p className="text-xs text-stone-300 mt-0.5">
                  Waives daily rental fees forever, unlocks Jarl Warblade blueprint, boosts forged damage +8%, and earns {SMITH_INCOME_PER_MIN}g/min passive repair income.
                </p>
              </div>
              <button
                onClick={onBuyCompound}
                disabled={hud.gold < BLACKSMITH_OWN_COST}
                className={`px-4 py-2 rounded text-xs font-bold tabular-nums whitespace-nowrap shrink-0 cursor-pointer ${
                  hud.gold >= BLACKSMITH_OWN_COST
                    ? 'bg-amber-400 text-stone-950 hover:bg-amber-300'
                    : 'bg-white/5 text-stone-500 cursor-not-allowed'
                }`}
              >
                Buy · {BLACKSMITH_OWN_COST.toLocaleString()}g
              </button>
            </div>
          )}
        </div>
      )}

      {/* CRAFTED: Forged Weapons Inventory */}
      {subTab === 'crafted' && (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-stone-400 tabular-nums">
            <span>Crew Forged Gear Bonus</span>
            <span className="text-sky-300 font-semibold">
              {hud.crewForgedCount}/{MAX_CREW_FORGED_GEAR} (+{Math.round(hud.crewForgedCount * SMITH_CREW_BONUS_PER_WEAPON * 100)}% ATK)
            </span>
          </div>
          {hud.craftedWeapons.length === 0 ? (
            <p className="text-xs text-stone-500 py-5 text-center">
              No forged weapons yet. Rent the forge and hammer your first blade!
            </p>
          ) : (
            hud.craftedWeapons.map((item) => {
              const isEquipped = hud.equippedCraftedId === item.id;
              const isThrown = (hud.thrownSpearIds ?? []).includes(item.id);
              const rarity = migrateWeaponRarity(item.rarity);
              const rDef = WEAPON_RARITY_DEFS[rarity];
              const maxDur = item.maxDurability ?? rDef.durability;
              const curDur = item.durability ?? maxDur;
              const broken = curDur <= 0;
              const repairable = isRarityRepairable(rarity);
              const needsRepair = repairable && curDur < maxDur;
              const repairCost = needsRepair ? getWeaponRepairCost(item) : 0;
              const isConfirmingSell = confirmSellUniqueId === item.id;
              const perkDef = item.uniquePerk ? UNIQUE_PERK_DEFS[item.uniquePerk] : null;
              return (
                <div
                  key={item.id}
                  className={`flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 p-2.5 px-3 rounded border ${rDef.borderClass}`}
                  style={{
                    backgroundColor:
                      rarity === 'Mythical'
                        ? 'rgba(213, 0, 249, 0.09)'
                        : rarity === 'Unique'
                          ? 'rgba(255, 140, 0, 0.07)'
                          : 'rgba(255,255,255,0.03)',
                  }}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 text-sm font-semibold">
                      <span style={{ color: rDef.color }}>{item.name}</span>
                      <span className={`px-1.5 py-0.5 rounded border text-[9.5px] font-bold uppercase tracking-wide ${rDef.badgeClass}`}>
                        {rDef.label}
                      </span>
                      {isMythicRelicItem(item) && item.sealed && (
                        <span className="px-1.5 py-0.5 rounded bg-fuchsia-950/75 border border-fuchsia-400/60 text-fuchsia-200 text-[9px] font-extrabold uppercase">
                          SEALED
                        </span>
                      )}
                      {isMythicRelicItem(item) && !item.sealed && (
                        <span className="px-1.5 py-0.5 rounded bg-gradient-to-r from-amber-500/30 to-fuchsia-500/30 border border-amber-400/60 text-amber-100 text-[9px] font-extrabold uppercase">
                          AWAKENED
                        </span>
                      )}
                      {broken && <span className="text-[10px] text-rose-400 font-bold">Broken</span>}
                      {isThrown && <span className="text-[10px] text-amber-300 font-bold">Thrown</span>}
                      {isEquipped && <span className="text-[10px] text-emerald-300">Equipped</span>}
                    </div>
                    <div className="text-[11px] text-stone-400 tabular-nums mt-0.5">
                      {item.damage} DMG ·{' '}
                      <span className={broken ? 'text-rose-400 font-semibold' : curDur <= Math.ceil(maxDur * 0.25) ? 'text-amber-300 font-semibold' : ''}>
                        Dur {curDur}/{maxDur}
                      </span>
                      {' · '}
                      {repairable ? 'Repairable' : <span className="text-rose-300/90">Non-repairable</span>}
                      {' · '}
                      {item.weight} wt · {item.quality}
                    </div>
                    {!repairable && (
                      <div className="text-[10px] text-rose-300/90 mt-0.5">
                        Cannot be repaired — replace or forge a higher tier
                      </div>
                    )}
                    {perkDef && (
                      <div className="text-[10.5px] text-orange-300 mt-0.5 font-medium">
                        ★ {perkDef.name}: {perkDef.description}
                      </div>
                    )}
                    {rarity === 'Mythical' && (
                      <div className="text-[10.5px] text-fuchsia-300 mt-0.5 font-medium">
                        Origin: {item.origin ?? '???'}
                      </div>
                    )}
                    {rarity === 'Mythical' && isConfirmingSell && !isEquipped && (
                      <div className="text-[10.5px] text-rose-300 mt-1 font-semibold">
                        This Mythical relic cannot be re-purchased—are you sure?
                      </div>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                    {needsRepair && (() => {
                      const canAffordRepair = getTotalSilver(hud) >= repairCost;
                      return (
                        <button
                          onClick={() => onRepairCrafted(item.id)}
                          disabled={!canAffordRepair}
                          className={`px-2.5 py-1.5 rounded text-xs font-bold tabular-nums cursor-pointer ${
                            canAffordRepair
                              ? 'bg-sky-400 hover:bg-sky-300 text-stone-950'
                              : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          Repair · {formatMoney(repairCost)}
                        </button>
                      );
                    })()}
                    {!isEquipped && (
                      <button
                        onClick={() => onEquipCrafted(item.id)}
                        disabled={broken || isThrown}
                        className={`px-2.5 py-1.5 rounded text-xs font-semibold cursor-pointer ${
                          broken || isThrown
                            ? 'bg-white/5 text-stone-500 cursor-not-allowed'
                            : 'bg-amber-400 hover:bg-amber-300 text-stone-950'
                        }`}
                      >
                        {broken ? 'Broken' : isThrown ? 'Thrown' : 'Equip'}
                      </button>
                    )}
                    <button
                      onClick={() => onGiveCraftedToCrew(item.id)}
                      disabled={hud.crewForgedCount >= MAX_CREW_FORGED_GEAR || broken || isThrown}
                      className={`px-2.5 py-1.5 rounded text-xs font-semibold cursor-pointer ${
                        hud.crewForgedCount < MAX_CREW_FORGED_GEAR && !broken && !isThrown
                          ? 'bg-sky-400 hover:bg-sky-300 text-stone-950'
                          : 'bg-white/5 text-stone-500 cursor-not-allowed'
                      }`}
                    >
                      Crew
                    </button>
                    {isThrown ? (
                      <button
                        type="button"
                        disabled
                        title="Retrieve this thrown spear in the world first"
                        className="px-2.5 py-1.5 rounded bg-white/5 border border-white/10 text-stone-500 text-xs font-semibold cursor-not-allowed whitespace-nowrap"
                      >
                        Retrieve First
                      </button>
                    ) : isEquipped ? (
                      <button
                        type="button"
                        disabled
                        title="Unequip this weapon from your Equipment screen before selling it"
                        className="px-2.5 py-1.5 rounded bg-white/5 border border-white/10 text-stone-500 text-xs font-semibold cursor-not-allowed whitespace-nowrap"
                      >
                        Unequip to Sell
                      </button>
                    ) : isMythicRelicItem(item) ? (
                      <span className="px-2.5 py-1.5 rounded bg-sky-500/15 border border-sky-400/40 text-sky-200 text-xs font-semibold whitespace-nowrap">
                        Unsellable (1/1)
                      </span>
                    ) : (rarity === 'Unique' || rarity === 'Mythical') && isConfirmingSell ? (
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => {
                            onSellCrafted(item.id);
                            setConfirmSellUniqueId(null);
                          }}
                          className="px-2.5 py-1.5 rounded bg-rose-500 hover:bg-rose-400 text-white text-xs font-bold cursor-pointer"
                        >
                          {rarity === 'Mythical' ? 'Confirm Sell' : 'Sell 1-of-1?'}
                        </button>
                        <button
                          onClick={() => setConfirmSellUniqueId(null)}
                          className="px-2 py-1.5 rounded bg-white/10 hover:bg-white/20 text-stone-200 text-xs font-semibold cursor-pointer"
                        >
                          Keep
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => {
                          if (rarity === 'Unique' || rarity === 'Mythical') {
                            setConfirmSellUniqueId(item.id);
                          } else {
                            onSellCrafted(item.id);
                          }
                        }}
                        className="px-2.5 py-1.5 rounded bg-emerald-500 hover:bg-emerald-400 text-stone-950 text-xs font-semibold tabular-nums cursor-pointer"
                      >
                        {item.sellValue.toLocaleString()}g
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
