import { useState } from 'react';
import { Backpack, Crown, Flame, Hammer, Shield, Sparkles, Swords } from 'lucide-react';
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
  getForgeWoodFuelCost,
  getSmithRankFromXp,
  getTotalSilver,
  getTownBlacksmith,
  getWeaponRepairCost,
  HudSnapshot,
  isMythicRelicItem,
  isRarityRepairable,
  LEATHER_BAG_BONUS_SLOTS,
  LEATHER_BAG_COST,
  MARKET_PRICES,
  MAX_CREW_FORGED_GEAR,
  MAX_EXTRA_LEATHER_BAGS,
  MAX_HORSE_SADDLEBAGS,
  MAX_MERCHANT_BLUEPRINTS,
  migrateWeaponRarity,
  PICKAXE_COST,
  SADDLEBAG_BONUS_SLOTS,
  SADDLEBAG_COST,
  SMITH_APPRENTICESHIP_COST,
  SMITH_APPRENTICESHIP_FULL_COST,
  TORVALD_FIRST_WEAPON_DISCOUNT,
  SMITH_CREW_BONUS_PER_WEAPON,
  SMITH_INCOME_PER_MIN,
  SMITH_MAX_RANK,
  SMITH_RANK_NAMES,
  SMITH_RANK_XP_TABLE,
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
  onCompleteForge: (
    bp: BlueprintId,
    q: CraftedQuality,
    hammerScore: number,
    perfectHits?: number,
  ) => CraftedWeaponItem | null;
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
type ForgeSection = 'weapons' | 'smelt' | 'temper';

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
  const [forgeSection, setForgeSection] = useState<ForgeSection>('weapons');
  const [activeBlueprint, setActiveBlueprint] = useState<ForgeBlueprintDef | null>(null);
  const [confirmSellUniqueId, setConfirmSellUniqueId] = useState<string | null>(null);
  const [selectedCrucibleOres, setSelectedCrucibleOres] = useState<SmeltOreKey[]>([]);

  const isHomeTown = !hud.activeIslandId || hud.activeIslandId === 'skagen';
  const townSmith = getTownBlacksmith(hud.activeIslandId, hud.activeIslandName);
  const ownsThisSmith = isHomeTown && hud.ownsBlacksmith;
  const ore = hud.inventory.ore ?? 0;
  const wood = hud.inventory.wood ?? 0;
  const hides = hud.inventory.hides ?? 0;
  const rentalActive = ownsThisSmith || (hud.forgeRentalTimeLeft > 0 && hud.forgeCraftsLeft > 0);
  const rankName = hud.smithApprenticed ? (SMITH_RANK_NAMES[hud.smithLevel] ?? 'Apprentice') : 'Uninitiated';
  const smithRank = hud.smithRank ?? getSmithRankFromXp(hud.smithXp);
  const maxXp = SMITH_RANK_XP_TABLE[SMITH_MAX_RANK] ?? 596200;
  const curRankXp = SMITH_RANK_XP_TABLE[smithRank] ?? 0;
  const nextRankXp = smithRank >= SMITH_MAX_RANK ? maxXp : (SMITH_RANK_XP_TABLE[smithRank + 1] ?? maxXp);
  const xpPct =
    smithRank >= SMITH_MAX_RANK
      ? 100
      : Math.max(0, Math.min(100, ((hud.smithXp - curRankXp) / Math.max(1, nextRankXp - curRankXp)) * 100));
  const odds = SMITH_RARITY_ODDS[Math.max(1, Math.min(5, hud.smithLevel))] ?? SMITH_RARITY_ODDS[1];
  const weaponUpgradeCost = hud.weaponLevel * 240;
  const appCost = isHomeTown && hud.torvaldIntroDone ? SMITH_APPRENTICESHIP_COST : SMITH_APPRENTICESHIP_FULL_COST;
  const repairableDamagedCount = hud.craftedWeapons.filter((cw) => {
    const r = migrateWeaponRarity(cw.rarity);
    const maxD = cw.maxDurability ?? WEAPON_RARITY_DEFS[r].durability;
    return isRarityRepairable(r) && (cw.durability ?? maxD) < maxD;
  }).length;
  const learnedSet = new Set<AlloyKey>(hud.learnedAlloyBlueprints ?? []);

  if (activeBlueprint) {
    return (
      <ForgeMiniGame
        blueprint={activeBlueprint}
        smithLevel={hud.smithLevel}
        ownsBlacksmith={ownsThisSmith}
        exoticIngots={hud.exoticIngots}
        onPlayBellows={onPlayBellows}
        onPlayAnvil={onPlayAnvil}
        onPlayQuench={onPlayQuench}
        onComplete={(q, hammerScore, perfectHits) =>
          onCompleteForge(activeBlueprint.id, q, hammerScore, perfectHits)
        }
        onEquip={onEquipCrafted}
        onGiveCrew={onGiveCraftedToCrew}
        onSell={onSellCrafted}
        onCancel={() => setActiveBlueprint(null)}
      />
    );
  }

  return (
    <div className="space-y-3.5">
      {!isHomeTown && (
        <div className="rounded-lg border border-stone-600/40 bg-stone-900/70 px-3 py-2 text-xs text-stone-200">
          <div className="font-semibold text-amber-200">
            {townSmith.name} <span className="text-stone-400 font-normal">· {townSmith.role}</span>
          </div>
          <p className="text-[11px] text-stone-300 mt-0.5 leading-snug">&ldquo;{townSmith.greeting}&rdquo;</p>
        </div>
      )}
      {/* Clean Top Nav + Compact Resource Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-white/10">
        <div className="flex gap-1.5">
          {([
            ['shop', 'Shop'],
            ['forge', 'Forge'],
            ['train', 'Rank'],
            [
              'crafted',
              repairableDamagedCount > 0
                ? `Crafted (${hud.craftedWeapons.length} · ${repairableDamagedCount})`
                : `Crafted (${hud.craftedWeapons.length})`,
            ],
          ] as [SmithSubTab, string][]).map(([id, label]) => (
            <button
              key={id}
              onClick={() => setSubTab(id)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                subTab === id
                  ? 'bg-amber-400 text-stone-950'
                  : 'bg-white/5 text-stone-300 hover:bg-white/10'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 text-[11px] tabular-nums text-stone-300">
          <span>
            Ore <strong className="text-sky-300">{ore}</strong>
          </span>
          <span className="text-stone-600">·</span>
          <span>
            Wood <strong className="text-amber-200">{wood}</strong>
          </span>
          <span className="text-stone-600">·</span>
          <span>
            Hide <strong className="text-emerald-300">{hides}</strong>
          </span>
        </div>
      </div>

      {/* ================= SHOP ================= */}
      {subTab === 'shop' && (
        <div className="space-y-4">
          {/* Upgrades & Gear */}
          <section className="space-y-1.5">
            <div className="text-[10.5px] font-semibold uppercase tracking-wider text-stone-400 px-0.5">
              Gear &amp; Upgrades
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div className="flex items-center justify-between gap-2 p-2.5 rounded-lg border border-amber-400/25 bg-amber-500/[0.06]">
                <div className="min-w-0">
                  <div className="font-semibold text-xs text-stone-100">Steel Tier {hud.weaponLevel}/4</div>
                  <div className="text-[10.5px] text-stone-400">Boosts all weapon &amp; crew DMG</div>
                </div>
                {hud.weaponLevel < 4 ? (
                  <button
                    onClick={onUpgradeWeapons}
                    disabled={hud.gold < weaponUpgradeCost}
                    className={`px-2.5 py-1.5 rounded text-[11px] font-bold tabular-nums shrink-0 cursor-pointer ${
                      hud.gold >= weaponUpgradeCost
                        ? 'bg-amber-400 text-stone-950 hover:bg-amber-300'
                        : 'bg-white/5 text-stone-500 cursor-not-allowed'
                    }`}
                  >
                    {weaponUpgradeCost}g
                  </button>
                ) : (
                  <span className="text-[11px] font-semibold text-amber-300">Max</span>
                )}
              </div>

              <div className="flex items-center justify-between gap-2 p-2.5 rounded-lg border border-sky-400/25 bg-sky-500/[0.06]">
                <div className="min-w-0">
                  <div className="font-semibold text-xs text-stone-100 flex items-center gap-1.5">
                    <Hammer className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                    Iron Pickaxe
                  </div>
                  <div className="text-[10.5px] text-stone-400">Mine ore &amp; crystal veins</div>
                </div>
                {hud.hasPickaxe ? (
                  <span className="text-[11px] font-semibold text-emerald-300">Owned</span>
                ) : (
                  <button
                    type="button"
                    onClick={onBuyPickaxe}
                    disabled={hud.gold < PICKAXE_COST || !onBuyPickaxe}
                    className={`px-2.5 py-1.5 rounded text-[11px] font-bold tabular-nums shrink-0 cursor-pointer ${
                      hud.gold >= PICKAXE_COST && onBuyPickaxe
                        ? 'bg-sky-400 text-stone-950 hover:bg-sky-300'
                        : 'bg-white/5 text-stone-500 cursor-not-allowed'
                    }`}
                  >
                    {PICKAXE_COST}g
                  </button>
                )}
              </div>

              <div className="flex items-center justify-between gap-2 p-2.5 rounded-lg border border-emerald-400/25 bg-emerald-500/[0.06]">
                <div className="min-w-0">
                  <div className="font-semibold text-xs text-stone-100 flex items-center gap-1.5">
                    <Backpack className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                    Leather Bag ({hud.extraLeatherBags}/{MAX_EXTRA_LEATHER_BAGS})
                  </div>
                  <div className="text-[10.5px] text-stone-400 tabular-nums">+{LEATHER_BAG_BONUS_SLOTS} bag slots</div>
                </div>
                {hud.extraLeatherBags < MAX_EXTRA_LEATHER_BAGS ? (
                  <button
                    type="button"
                    onClick={onBuyLeatherBag}
                    disabled={hud.gold < LEATHER_BAG_COST}
                    className={`px-2.5 py-1.5 rounded text-[11px] font-bold tabular-nums shrink-0 cursor-pointer ${
                      hud.gold >= LEATHER_BAG_COST
                        ? 'bg-emerald-400 text-stone-950 hover:bg-emerald-300'
                        : 'bg-white/5 text-stone-500 cursor-not-allowed'
                    }`}
                  >
                    {LEATHER_BAG_COST}g
                  </button>
                ) : (
                  <span className="text-[11px] font-semibold text-emerald-300">Owned</span>
                )}
              </div>

              <div className="flex items-center justify-between gap-2 p-2.5 rounded-lg border border-amber-400/25 bg-amber-500/[0.06]">
                <div className="min-w-0">
                  <div className="font-semibold text-xs text-stone-100 flex items-center gap-1.5">
                    <Backpack className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    Saddlebags ({hud.horseSaddlebags}/{MAX_HORSE_SADDLEBAGS})
                  </div>
                  <div className="text-[10.5px] text-stone-400 tabular-nums">
                    +{SADDLEBAG_BONUS_SLOTS} slots · {hud.horses.length > 0 || hud.hasHorse ? 'Horse' : 'Needs Horse'}
                  </div>
                </div>
                {hud.horseSaddlebags < MAX_HORSE_SADDLEBAGS ? (
                  <button
                    type="button"
                    onClick={onBuyHorseSaddlebag}
                    disabled={hud.gold < SADDLEBAG_COST || (hud.horses.length === 0 && !hud.hasHorse)}
                    className={`px-2.5 py-1.5 rounded text-[11px] font-bold tabular-nums shrink-0 cursor-pointer ${
                      hud.gold >= SADDLEBAG_COST && (hud.horses.length > 0 || hud.hasHorse)
                        ? 'bg-amber-400 text-stone-950 hover:bg-amber-300'
                        : 'bg-white/5 text-stone-500 cursor-not-allowed'
                    }`}
                  >
                    {SADDLEBAG_COST}g
                  </button>
                ) : (
                  <span className="text-[11px] font-semibold text-amber-300">Max</span>
                )}
              </div>
            </div>
          </section>

          {/* Weapons */}
          <section className="space-y-1.5">
            <div className="text-[10.5px] font-semibold uppercase tracking-wider text-stone-400 px-0.5">
              Weapons
            </div>
            <div className="space-y-1.5">
              {(['spear', 'bow', 'sword', 'axe'] as WeaponId[]).map((id) => {
                const w = WEAPONS[id];
                const owned = hud.unlockedWeapons.includes(id);
                const hasFirstDiscount = isHomeTown && hud.torvaldIntroDone && !hud.torvaldFirstWeaponDiscountUsed;
                const buyCost = hasFirstDiscount
                  ? Math.round(w.unlockCost * (1 - TORVALD_FIRST_WEAPON_DISCOUNT))
                  : w.unlockCost;
                const canBuy = !owned && hud.gold >= buyCost;
                return (
                  <div
                    key={id}
                    className="flex items-center justify-between gap-2.5 px-3 py-2 rounded-lg border border-white/10 bg-white/[0.03]"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <Swords className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                        <span className="font-semibold text-xs text-stone-100">{w.name}</span>
                        {!owned && hasFirstDiscount && (
                          <span className="text-[9.5px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                            -30%
                          </span>
                        )}
                      </div>
                      <div className="text-[10.5px] text-stone-400 tabular-nums">
                        {w.damage} DMG · Dur {owned ? (hud.normalWeaponDurability?.[id] ?? WEAPON_RARITY_DEFS.Common.durability) : WEAPON_RARITY_DEFS.Common.durability} · {w.weight} wt
                      </div>
                    </div>
                    {owned ? (
                      <button
                        onClick={() => onSellWeapon(id)}
                        className="px-2.5 py-1.5 rounded bg-white/10 hover:bg-red-500/80 text-stone-200 hover:text-white text-[11px] font-semibold tabular-nums shrink-0 cursor-pointer"
                      >
                        Sell {w.sellValue.toLocaleString()}g
                      </button>
                    ) : (
                      <button
                        onClick={() => onBuyWeapon(id)}
                        disabled={!canBuy}
                        className={`px-3 py-1.5 rounded text-[11px] font-bold tabular-nums shrink-0 cursor-pointer ${
                          canBuy
                            ? 'bg-amber-400 text-stone-950 hover:bg-amber-300'
                            : 'bg-white/5 text-stone-500 cursor-not-allowed'
                        }`}
                      >
                        {buyCost.toLocaleString()}g
                      </button>
                    )}
                  </div>
                );
              })}

              <div className="flex items-center justify-between gap-2.5 px-3 py-2 rounded-lg border border-sky-400/30 bg-sky-500/[0.06]">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <Swords className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                    <span className="font-semibold text-xs text-sky-100">Varangian Curved Saber</span>
                    <span className="px-1.5 py-0.5 rounded bg-sky-500/20 text-[9px] font-bold uppercase text-sky-200">
                      Import
                    </span>
                  </div>
                  <div className="text-[10.5px] text-stone-400">Repairable curved steel blade</div>
                </div>
                <button
                  type="button"
                  onClick={onBuyVarangianSaber}
                  disabled={hud.gold < 780}
                  className={`px-3 py-1.5 rounded text-[11px] font-bold tabular-nums shrink-0 cursor-pointer ${
                    hud.gold >= 780
                      ? 'bg-sky-400 text-stone-950 hover:bg-sky-300'
                      : 'bg-white/5 text-stone-500 cursor-not-allowed'
                  }`}
                >
                  780g
                </button>
              </div>
            </div>
          </section>

          {/* Armor */}
          <section className="space-y-1.5">
            <div className="text-[10.5px] font-semibold uppercase tracking-wider text-stone-400 px-0.5">
              Armor
            </div>
            <div className="space-y-1.5">
              {(['leather', 'mail', 'plate'] as ArmorId[]).map((id) => {
                const a = ARMOR_DEFS[id];
                const owned = hud.ownedArmors.includes(id);
                const equipped = hud.armor === id;
                const canBuy = !owned && hud.gold >= a.cost;
                return (
                  <div
                    key={id}
                    className="flex items-center justify-between gap-2.5 px-3 py-2 rounded-lg border border-white/10 bg-white/[0.03]"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <Shield className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                        <span className="font-semibold text-xs text-stone-100">{a.name}</span>
                        {equipped && <span className="text-[10px] text-emerald-300 font-semibold">Equipped</span>}
                      </div>
                      <div className="text-[10.5px] text-stone-400 tabular-nums">
                        -{Math.round(a.defensePct * 100)}% Damage · {a.weight} wt
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      {owned ? (
                        <>
                          {!equipped && (
                            <button
                              onClick={() => onBuyArmor(id)}
                              className="px-2.5 py-1.5 rounded bg-sky-400 hover:bg-sky-300 text-stone-950 text-[11px] font-bold cursor-pointer"
                            >
                              Equip
                            </button>
                          )}
                          <button
                            onClick={() => onSellArmor(id)}
                            className="px-2.5 py-1.5 rounded bg-white/10 hover:bg-red-500/80 text-stone-200 hover:text-white text-[11px] font-semibold tabular-nums cursor-pointer"
                          >
                            {a.sellValue}g
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={() => onBuyArmor(id)}
                          disabled={!canBuy}
                          className={`px-3 py-1.5 rounded text-[11px] font-bold tabular-nums cursor-pointer ${
                            canBuy
                              ? 'bg-amber-400 text-stone-950 hover:bg-amber-300'
                              : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          {a.cost}g
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Raw Materials (Iron Ore buy/sell; Timber is BUY-only from player — sold by Lumberjacks at the forest edge!) */}
          <section className="space-y-1.5">
            <div className="text-[10.5px] font-semibold uppercase tracking-wider text-stone-400 px-0.5">
              Materials
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg border border-white/10 bg-white/[0.03]">
                <div>
                  <div className="text-xs font-semibold text-stone-100">Iron Ore</div>
                  <div className="text-[10.5px] text-stone-400 tabular-nums">Have {ore} · {CARGO_WEIGHTS.ore} wt</div>
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() => onBuyMaterial('ore', 1)}
                    disabled={getTotalSilver(hud) < MARKET_PRICES.oreBuy || hud.cargoUsed + CARGO_WEIGHTS.ore > hud.cargoMax}
                    className={`px-2 py-1 rounded text-[10.5px] font-bold tabular-nums cursor-pointer ${
                      getTotalSilver(hud) >= MARKET_PRICES.oreBuy && hud.cargoUsed + CARGO_WEIGHTS.ore <= hud.cargoMax
                        ? 'bg-emerald-500 text-stone-950 hover:bg-emerald-400'
                        : 'bg-white/5 text-stone-500 cursor-not-allowed'
                    }`}
                  >
                    +{formatMoney(MARKET_PRICES.oreBuy)}
                  </button>
                  <button
                    onClick={() => onSellMaterial('ore', 1)}
                    disabled={ore < 1}
                    className={`px-2 py-1 rounded text-[10.5px] font-bold tabular-nums cursor-pointer ${
                      ore >= 1
                        ? 'bg-amber-500/85 text-stone-950 hover:bg-amber-400'
                        : 'bg-white/5 text-stone-500 cursor-not-allowed'
                    }`}
                  >
                    -{formatMoney(MARKET_PRICES.oreSell)}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg border border-white/10 bg-white/[0.03]">
                <div>
                  <div className="text-xs font-semibold text-stone-100">Timber Wood</div>
                  <div className="text-[10.5px] text-stone-400 tabular-nums">
                    Have {wood} · Buying only (visit Lumberjack Cabin to buy)
                  </div>
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() => onSellMaterial('wood', 1)}
                    disabled={wood < 1}
                    className={`px-2 py-1 rounded text-[10.5px] font-bold tabular-nums cursor-pointer ${
                      wood >= 1
                        ? 'bg-amber-500/85 text-stone-950 hover:bg-amber-400'
                        : 'bg-white/5 text-stone-500 cursor-not-allowed'
                    }`}
                  >
                    Sell {formatMoney(MARKET_PRICES.woodSell)}
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ================= FORGE (Clean 3-Section Layout) ================= */}
      {subTab === 'forge' && (
        <div className="space-y-3">
          {/* Single Compact Forge Status Bar */}
          {ownsThisSmith ? (
            <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg border border-amber-400/35 bg-amber-500/[0.08] text-xs">
              <span className="flex items-center gap-1.5 text-amber-200 font-semibold">
                <Crown className="w-3.5 h-3.5" />
                Owned Smithy · Unlimited Free Forging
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
          ) : !hud.smithApprenticed ? (
            <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg border border-amber-400/40 bg-amber-500/[0.09] text-xs">
              <div>
                <div className="font-semibold text-amber-200">Apprenticeship Required</div>
                <div className="text-[10.5px] text-stone-300">Unlocks forging, alloy smelting &amp; rank XP</div>
              </div>
              <button
                onClick={onTrainSmith}
                disabled={hud.gold < appCost}
                className={`px-3 py-1.5 rounded text-[11px] font-bold tabular-nums shrink-0 cursor-pointer ${
                  hud.gold >= appCost
                    ? 'bg-amber-400 text-stone-950 hover:bg-amber-300'
                    : 'bg-white/5 text-stone-500 cursor-not-allowed'
                }`}
              >
                Enroll · {appCost.toLocaleString()}g
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg border border-orange-400/35 bg-orange-500/[0.08] text-xs">
              <span className="flex items-center gap-1.5 text-orange-200 font-semibold tabular-nums">
                <Flame className="w-3.5 h-3.5" />
                {rentalActive
                  ? `Pass Active · ${hud.forgeCraftsLeft}/${FORGE_CRAFTS_PER_RENTAL} left (${Math.floor(hud.forgeRentalTimeLeft / 60)}m ${hud.forgeRentalTimeLeft % 60}s)`
                  : `Rent Forge Pass (${FORGE_CRAFTS_PER_RENTAL} crafts)`}
              </span>
              {!rentalActive && (
                <button
                  onClick={onRentForge}
                  disabled={hud.gold < FORGE_RENTAL_COST}
                  className={`px-3 py-1 rounded text-[11px] font-bold tabular-nums shrink-0 cursor-pointer ${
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

          {/* Clean 3-Way Forge Switcher */}
          <div className="grid grid-cols-3 gap-1.5 p-1 rounded-lg bg-black/35 border border-white/10">
            {([
              ['weapons', 'Forge Weapons', Hammer],
              ['smelt', `Smelt Alloys (${learnedSet.size}/${ALLOY_BLUEPRINTS.length})`, Flame],
              ['temper', 'Temper Blade', Sparkles],
            ] as const).map(([id, label, Icon]) => (
              <button
                key={id}
                type="button"
                onClick={() => setForgeSection(id)}
                className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-md text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  forgeSection === id
                    ? 'bg-amber-400/20 text-amber-200 border border-amber-400/50'
                    : 'text-stone-400 hover:text-stone-200 border border-transparent'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{label}</span>
              </button>
            ))}
          </div>

          {/* SECTION 1: WEAPONS */}
          {forgeSection === 'weapons' && (
            <div className="space-y-2">
              {hud.exoticIngots > 0 && (
                <div className="px-3 py-1.5 rounded-md border border-teal-400/35 bg-teal-500/10 text-[11px] text-teal-200 tabular-nums">
                  Sky-Iron Ready: <strong>{hud.exoticIngots}</strong> (boosts rarity on next forge)
                </div>
              )}

              {(() => {
                const ownedIds = hud.ownedBlueprintIds ?? [];
                const isOwnedBp = (bp: (typeof FORGE_BLUEPRINTS)[number]) =>
                  !bp.merchantSold || ownedIds.includes(bp.id) || (bp.id === 'sunblade' && hud.hasRunicBlueprint);
                const merchantOwnedCount = FORGE_BLUEPRINTS.filter((bp) => bp.merchantSold && isOwnedBp(bp)).length;
                const unlockedBps = FORGE_BLUEPRINTS.filter((bp) => isOwnedBp(bp));

                return (
                  <>
                    <div className="flex items-center justify-between text-[10.5px] text-stone-400 px-0.5 tabular-nums">
                      <span>Anvil rule: min 2 Perfect or blade breaks · 5/5 = peak DMG &amp; gold</span>
                      <span>
                        Blueprints <strong className="text-amber-300">{merchantOwnedCount}/{MAX_MERCHANT_BLUEPRINTS}</strong>
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      {unlockedBps.map((bp) => {
                        const isMythicalBp = bp.blueprintTier === 'Mythical';
                        const minRank = bp.minSmithRank ?? 0;
                        const meetsRank = !isMythicalBp || smithRank >= Math.max(96, minRank);
                        const meetsSkill = hud.smithLevel >= bp.minSkill;
                        const meetsOwner = !bp.requiresOwnership || ownsThisSmith;
                        const fuelWood = isMythicalBp ? 8 : getForgeWoodFuelCost(bp.minSkill);
                        const totalWood = bp.woodCost + fuelWood;
                        const stamCost = isMythicalBp ? 85 : getForgeStaminaCost(bp.minSkill);
                        const hasRareMats =
                          (hud.meteoricIron ?? 0) >= (bp.meteoricIronCost ?? 0) &&
                          (hud.runeSteel ?? 0) >= (bp.runeSteelCost ?? 0) &&
                          (hud.dragonBone ?? 0) >= (bp.dragonBoneCost ?? 0);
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
                            className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg border ${
                              isMythicalBp ? 'border-fuchsia-400/45 bg-fuchsia-500/[0.08]' : 'border-white/10 bg-white/[0.03]'
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className={`font-semibold text-xs ${isMythicalBp ? 'text-fuchsia-100' : 'text-stone-100'}`}>
                                  {bp.name}
                                </span>
                                {bp.blueprintTier && rDef && (
                                  <span className={`px-1.5 py-0.5 rounded border text-[9px] font-bold uppercase ${rDef.badgeClass}`}>
                                    {bp.blueprintTier}
                                  </span>
                                )}
                                {!meetsSkill || !meetsRank ? (
                                  <span className="text-[10px] text-rose-300 font-semibold">
                                    {isMythicalBp ? `Rank ${Math.max(96, minRank)}+` : SMITH_RANK_NAMES[bp.minSkill]}
                                  </span>
                                ) : null}
                                {bp.requiresOwnership && !ownsThisSmith && (
                                  <span className="text-[10px] text-amber-300 font-semibold">
                                    {isHomeTown ? 'Owner Only' : 'Skagen Owner Only'}
                                  </span>
                                )}
                              </div>
                              <div className="text-[10.5px] text-stone-400 tabular-nums mt-0.5">
                                {bp.oreCost} Ore · {totalWood} Wood{bp.hideCost > 0 ? ` · ${bp.hideCost} Hide` : ''} · {stamCost} Stam · <strong className="text-stone-200">{bp.baseDamage} DMG</strong> · ~{bp.baseSell.toLocaleString()}g
                              </div>
                            </div>
                            <button
                              onClick={() => setActiveBlueprint(bp)}
                              disabled={!canForge}
                              className={`px-3.5 py-1.5 rounded-md text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                                canForge
                                  ? isMythicalBp
                                    ? 'bg-fuchsia-500 hover:bg-fuchsia-400 text-white'
                                    : 'bg-amber-400 hover:bg-amber-300 text-stone-950'
                                  : 'bg-white/5 text-stone-500 cursor-not-allowed'
                              }`}
                            >
                              {!hud.smithApprenticed
                                ? 'Locked'
                                : !rentalActive
                                  ? 'Rent'
                                  : !meetsRank || !meetsSkill
                                    ? 'Rank'
                                    : !hasRareMats
                                      ? 'Relics'
                                      : !hasMats
                                        ? 'Mats'
                                        : !hasStamina
                                          ? 'Stamina'
                                          : 'Forge'}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </>
                );
              })()}

              {isHomeTown && !hud.ownsBlacksmith && (
                <div className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg border border-amber-400/30 bg-amber-500/[0.06] mt-2">
                  <div>
                    <div className="text-xs font-bold text-amber-200">Buy Blacksmith Compound</div>
                    <div className="text-[10.5px] text-stone-400">Free forging forever, +8% DMG, +{SMITH_INCOME_PER_MIN}g/min</div>
                  </div>
                  <button
                    onClick={onBuyCompound}
                    disabled={hud.gold < BLACKSMITH_OWN_COST}
                    className={`px-3 py-1.5 rounded text-[11px] font-bold tabular-nums shrink-0 cursor-pointer ${
                      hud.gold >= BLACKSMITH_OWN_COST
                        ? 'bg-amber-400 text-stone-950 hover:bg-amber-300'
                        : 'bg-white/5 text-stone-500 cursor-not-allowed'
                    }`}
                  >
                    {BLACKSMITH_OWN_COST.toLocaleString()}g
                  </button>
                </div>
              )}
            </div>
          )}

          {/* SECTION 2: SMELT ALLOYS */}
          {forgeSection === 'smelt' && (() => {
            const oreStock: { key: SmeltOreKey; label: string; count: number; color: string }[] = [
              { key: 'ore', label: 'Iron', count: ore, color: '#93c5fd' },
              { key: 'mithrilOre', label: 'Mithril', count: hud.mithrilOre ?? 0, color: '#6ee7b7' },
              { key: 'moonOre', label: 'Moonlight', count: hud.moonOre ?? 0, color: '#e879f9' },
              { key: 'adamantiumOre', label: 'Adamantium', count: hud.adamantiumOre ?? 0, color: '#c084fc' },
              { key: 'frostCrystal', label: 'Frost Crystal', count: hud.frostCrystal ?? 0, color: '#67e8f9' },
            ];
            const getOreHave = (k: SmeltOreKey) => oreStock.find((o) => o.key === k)?.count ?? 0;
            const toggleCrucibleOre = (k: SmeltOreKey) => {
              setSelectedCrucibleOres((prev) => (prev.includes(k) ? prev.filter((x) => x !== k) : [...prev, k]));
            };
            const matchingBps =
              selectedCrucibleOres.length === 0
                ? ALLOY_BLUEPRINTS
                : ALLOY_BLUEPRINTS.filter((bp) => selectedCrucibleOres.every((k) => bp.inputs.some((i) => i.key === k)));

            return (
              <div className="space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {oreStock.map((o) => {
                    const active = selectedCrucibleOres.includes(o.key);
                    return (
                      <button
                        key={o.key}
                        type="button"
                        onClick={() => toggleCrucibleOre(o.key)}
                        className={`px-2.5 py-1 rounded-md border text-[11px] font-semibold tabular-nums cursor-pointer transition-colors ${
                          active
                            ? 'border-orange-300 bg-orange-500/25 text-orange-100'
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
                      className="px-2 py-1 rounded-md border border-white/10 bg-white/5 text-[10.5px] text-stone-400 cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>

                <div className="space-y-1.5">
                  {matchingBps.length === 0 ? (
                    <div className="text-xs text-stone-400 py-6 text-center">
                      No alloy combines those selected ores.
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
                          className="flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-lg border border-white/10 bg-white/[0.03]"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 text-xs font-bold">
                              <span style={{ color: bp.color }}>{alloyDef.label}</span>
                              <span className="text-[10px] font-medium text-teal-300 tabular-nums">
                                +{alloyDef.bonusDamage} DMG · +{alloyDef.bonusDurability} Dur
                              </span>
                            </div>
                            <div className="text-[10.5px] text-stone-300 tabular-nums mt-0.5 flex flex-wrap gap-x-2">
                              {bp.inputs.map((i) => (
                                <span
                                  key={i.key}
                                  className={getOreHave(i.key) >= i.qty ? 'text-stone-300' : 'text-rose-300'}
                                >
                                  {i.qty} {i.label}
                                </span>
                              ))}
                            </div>
                          </div>
                          {!learned ? (
                            <button
                              type="button"
                              disabled={!canLearn || !onLearnAlloyBlueprint}
                              onClick={() => onLearnAlloyBlueprint?.(bp.alloyKey)}
                              className={`px-3 py-1.5 rounded-md text-[11px] font-bold whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                                canLearn && onLearnAlloyBlueprint
                                  ? 'bg-amber-400 hover:bg-amber-300 text-stone-950'
                                  : 'bg-white/5 text-stone-500 cursor-not-allowed'
                              }`}
                            >
                              {!meetsLv ? `Lv.${bp.minSmithLevel}+` : `Learn ${bp.blueprintCostGold}g`}
                            </button>
                          ) : (
                            <button
                              type="button"
                              disabled={!canSmelt}
                              onClick={() => {
                                onPlayBellows();
                                onSmeltAlloy?.(bp.alloyKey);
                              }}
                              className={`px-3 py-1.5 rounded-md text-[11px] font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                                canSmelt
                                  ? 'bg-orange-500 hover:bg-orange-400 text-stone-950'
                                  : 'bg-white/5 text-stone-500 cursor-not-allowed'
                              }`}
                            >
                              {hasOres ? 'Smelt' : 'Need Ore'}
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

          {/* SECTION 3: TEMPER EQUIPPED WEAPON */}
          {forgeSection === 'temper' && (
            <div className="space-y-2.5">
              {!hud.equippedCraftedId && (
                <div className="px-3 py-2 rounded-lg border border-amber-400/30 bg-amber-500/10 text-xs text-amber-200">
                  Equip a forged weapon first to temper it with an alloy.
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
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
                      className={`p-3 rounded-lg border text-left transition cursor-pointer ${
                        canApply
                          ? 'border-teal-300/60 bg-teal-500/15 hover:bg-teal-500/25 text-stone-100'
                          : 'border-white/10 bg-white/[0.02] text-stone-500 cursor-not-allowed'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs font-bold">
                        <span style={{ color: canApply ? def.color : undefined }}>{def.label}</span>
                        <span className="tabular-nums">×{have}</span>
                      </div>
                      <div className="text-[11px] opacity-85 mt-1 tabular-nums">
                        +{def.bonusDamage} DMG · +{def.bonusDurability} Durability
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ================= RANK / TRAIN ================= */}
      {subTab === 'train' && (
        <div className="space-y-3">
          <div className="p-4 rounded-lg border border-amber-400/30 bg-amber-500/[0.06]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="font-display text-lg text-amber-300">
                {rankName} {hud.smithApprenticed ? `· Rank ${smithRank}/${SMITH_MAX_RANK}` : ''}
              </div>
              <span className="text-xs text-stone-300 tabular-nums">
                {!hud.smithApprenticed
                  ? 'Locked'
                  : smithRank >= SMITH_MAX_RANK
                    ? 'Max Rank'
                    : `${hud.smithXp.toLocaleString()} / ${nextRankXp.toLocaleString()} XP`}
              </span>
            </div>
            <div className="h-2 rounded-full bg-black/50 overflow-hidden mt-2.5">
              <div
                className="h-full bg-amber-400 transition-all duration-150"
                style={{ width: `${hud.smithApprenticed ? xpPct : 0}%` }}
              />
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5 mt-3.5 text-center">
              {WEAPON_RARITY_ORDER.map((rKey, idx) => {
                const rDef = WEAPON_RARITY_DEFS[rKey];
                return (
                  <div
                    key={rKey}
                    className={`py-1.5 px-1 rounded border text-[10px] tabular-nums ${rDef.borderClass} bg-black/35`}
                  >
                    <div className="font-semibold truncate" style={{ color: rDef.color }}>
                      {rDef.label}
                    </div>
                    <div className="text-stone-300 mt-0.5">{odds[idx]}%</div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 p-3.5 rounded-lg border border-white/10 bg-white/[0.03]">
            <div className="text-xs text-stone-300 leading-relaxed">
              {hud.smithApprenticed
                ? 'Hit all 5/5 Perfect on the anvil for peak damage, gold value, and XP.'
                : `One-time ${appCost.toLocaleString()}g fee unlocks the forge and 100-rank mastery curve.`}
            </div>
            {!hud.smithApprenticed ? (
              <button
                onClick={onTrainSmith}
                disabled={hud.gold < appCost}
                className={`px-4 py-2 rounded-md text-xs font-bold tabular-nums whitespace-nowrap shrink-0 cursor-pointer ${
                  hud.gold >= appCost
                    ? 'bg-amber-400 text-stone-950 hover:bg-amber-300'
                    : 'bg-white/5 text-stone-500 cursor-not-allowed'
                }`}
              >
                Enroll · {appCost.toLocaleString()}g
              </button>
            ) : (
              <span className="text-xs font-bold text-emerald-300 whitespace-nowrap">Active</span>
            )}
          </div>
        </div>
      )}

      {/* ================= CRAFTED ================= */}
      {subTab === 'crafted' && (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-[11px] text-stone-400 tabular-nums px-0.5">
            <span>Crew Forged Bonus</span>
            <span className="text-sky-300 font-semibold">
              {hud.crewForgedCount}/{MAX_CREW_FORGED_GEAR} (+{Math.round(hud.crewForgedCount * SMITH_CREW_BONUS_PER_WEAPON * 100)}% ATK)
            </span>
          </div>
          {hud.craftedWeapons.length === 0 ? (
            <p className="text-xs text-stone-500 py-8 text-center">
              No forged weapons yet. Head to the Forge tab to craft your first blade!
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
                  className={`flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 px-3 py-2.5 rounded-lg border ${rDef.borderClass} bg-white/[0.03]`}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
                      <span style={{ color: rDef.color }}>{item.name}</span>
                      <span className={`px-1.5 py-0.5 rounded border text-[9px] font-bold uppercase ${rDef.badgeClass}`}>
                        {rDef.label}
                      </span>
                      {isEquipped && <span className="text-[10px] text-emerald-300">Equipped</span>}
                      {broken && <span className="text-[10px] text-rose-400 font-bold">Broken</span>}
                      {isThrown && <span className="text-[10px] text-amber-300 font-bold">Thrown</span>}
                    </div>
                    <div className="text-[10.5px] text-stone-400 tabular-nums mt-0.5">
                      {item.damage} DMG · Dur {curDur}/{maxDur} · {item.weight} wt · {item.quality}
                    </div>
                    {perkDef && (
                      <div className="text-[10px] text-orange-300 mt-0.5">
                        ★ {perkDef.name}: {perkDef.description}
                      </div>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                    {needsRepair && (
                      <button
                        onClick={() => onRepairCrafted(item.id)}
                        disabled={getTotalSilver(hud) < repairCost}
                        className={`px-2.5 py-1.5 rounded text-[11px] font-bold tabular-nums cursor-pointer ${
                          getTotalSilver(hud) >= repairCost
                            ? 'bg-sky-400 hover:bg-sky-300 text-stone-950'
                            : 'bg-white/5 text-stone-500 cursor-not-allowed'
                        }`}
                      >
                        Fix {formatMoney(repairCost)}
                      </button>
                    )}
                    {!isEquipped && (
                      <button
                        onClick={() => onEquipCrafted(item.id)}
                        disabled={broken || isThrown}
                        className={`px-2.5 py-1.5 rounded text-[11px] font-bold cursor-pointer ${
                          broken || isThrown
                            ? 'bg-white/5 text-stone-500 cursor-not-allowed'
                            : 'bg-amber-400 hover:bg-amber-300 text-stone-950'
                        }`}
                      >
                        Equip
                      </button>
                    )}
                    <button
                      onClick={() => onGiveCraftedToCrew(item.id)}
                      disabled={hud.crewForgedCount >= MAX_CREW_FORGED_GEAR || broken || isThrown}
                      className={`px-2.5 py-1.5 rounded text-[11px] font-semibold cursor-pointer ${
                        hud.crewForgedCount < MAX_CREW_FORGED_GEAR && !broken && !isThrown
                          ? 'bg-sky-400 hover:bg-sky-300 text-stone-950'
                          : 'bg-white/5 text-stone-500 cursor-not-allowed'
                      }`}
                    >
                      Crew
                    </button>
                    {isThrown ? (
                      <span className="text-[10.5px] text-stone-500 px-1.5">Retrieve</span>
                    ) : isEquipped ? (
                      <span className="text-[10.5px] text-stone-500 px-1.5">In Use</span>
                    ) : isMythicRelicItem(item) ? (
                      <span className="text-[10.5px] text-sky-300 px-1.5">Relic</span>
                    ) : (rarity === 'Unique' || rarity === 'Mythical') && isConfirmingSell ? (
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => {
                            onSellCrafted(item.id);
                            setConfirmSellUniqueId(null);
                          }}
                          className="px-2 py-1.5 rounded bg-rose-500 hover:bg-rose-400 text-white text-[11px] font-bold cursor-pointer"
                        >
                          Confirm
                        </button>
                        <button
                          onClick={() => setConfirmSellUniqueId(null)}
                          className="px-2 py-1.5 rounded bg-white/10 hover:bg-white/20 text-stone-200 text-[11px] cursor-pointer"
                        >
                          No
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => {
                          if (rarity === 'Unique' || rarity === 'Mythical') setConfirmSellUniqueId(item.id);
                          else onSellCrafted(item.id);
                        }}
                        className="px-2.5 py-1.5 rounded bg-emerald-500 hover:bg-emerald-400 text-stone-950 text-[11px] font-bold tabular-nums cursor-pointer"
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
