import { useState } from 'react';
import { Crown, Flame, Hammer, Shield, Swords } from 'lucide-react';
import {
  ARMOR_DEFS,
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
  HudSnapshot,
  MARKET_PRICES,
  MAX_CREW_FORGED_GEAR,
  SMITH_CREW_BONUS_PER_WEAPON,
  SMITH_INCOME_PER_MIN,
  SMITH_TRAIN_COSTS,
  SMITH_XP_PER_LEVEL,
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
  onCompleteForge: (bp: BlueprintId, q: CraftedQuality) => CraftedWeaponItem | null;
  onEquipCrafted: (id: string) => void;
  onGiveCraftedToCrew: (id: string) => void;
  onSellCrafted: (id: string) => void;
  onPlayBellows: () => void;
  onPlayAnvil: (perfect: boolean) => void;
  onPlayQuench: () => void;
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
  onPlayBellows,
  onPlayAnvil,
  onPlayQuench,
}: BlacksmithViewProps) {
  const [subTab, setSubTab] = useState<SmithSubTab>('shop');
  const [activeBlueprint, setActiveBlueprint] = useState<ForgeBlueprintDef | null>(null);

  const ore = hud.inventory.ore ?? 0;
  const wood = hud.inventory.wood ?? 0;
  const hides = hud.inventory.hides ?? 0;
  const rentalActive = hud.ownsBlacksmith || (hud.forgeRentalTimeLeft > 0 && hud.forgeCraftsLeft > 0);
  const trainCost = SMITH_TRAIN_COSTS[hud.smithLevel] ?? 360;
  const weaponUpgradeCost = hud.weaponLevel * 140;

  if (activeBlueprint) {
    return (
      <ForgeMiniGame
        blueprint={activeBlueprint}
        smithLevel={hud.smithLevel}
        ownsBlacksmith={hud.ownsBlacksmith}
        onPlayBellows={onPlayBellows}
        onPlayAnvil={onPlayAnvil}
        onPlayQuench={onPlayQuench}
        onComplete={(q) => onCompleteForge(activeBlueprint.id, q)}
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
            ['crafted', `Crafted (${hud.craftedWeapons.length})`],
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

          {/* Weapons Rack with full stats + Buy / Sell */}
          <div className="text-[11px] font-semibold text-stone-400 uppercase tracking-wide pt-1">
            Weapons Rack
          </div>
          {(['spear', 'bow', 'sword', 'axe'] as WeaponId[]).map((id) => {
            const w = WEAPONS[id];
            const owned = hud.unlockedWeapons.includes(id);
            const canBuy = !owned && hud.gold >= w.unlockCost;
            return (
              <div
                key={id}
                className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 py-2.5 px-3 rounded border border-white/10"
                style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <Swords className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    <span className="font-semibold text-sm">{w.name}</span>
                  </div>
                  <div className="text-[11px] text-stone-300 mt-0.5 tabular-nums">
                    DMG {w.damage} · Reach {w.range} · Spd {w.speedLabel} · Block {w.blockLabel} · Wt {w.weight}
                  </div>
                </div>
                {owned ? (
                  <button
                    onClick={() => onSellWeapon(id)}
                    className="px-3 py-1.5 rounded bg-white/10 hover:bg-red-500/80 text-stone-200 hover:text-white text-xs font-semibold tabular-nums whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Sell · {w.sellValue}g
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
                    Buy · {w.unlockCost}g
                  </button>
                )}
              </div>
            );
          })}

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
                    disabled={hud.gold < buyP || hud.cargoUsed + wt > hud.cargoMax}
                    className={`px-2 py-1 rounded text-[11px] font-semibold tabular-nums cursor-pointer ${
                      hud.gold >= buyP && hud.cargoUsed + wt <= hud.cargoMax
                        ? 'bg-emerald-500 text-stone-950 hover:bg-emerald-400'
                        : 'bg-white/5 text-stone-500 cursor-not-allowed'
                    }`}
                  >
                    +{buyP}g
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
                    Sell {sellP}g
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TRAIN: Master Smith Apprenticeship */}
      {subTab === 'train' && (
        <div className="space-y-3">
          <div
            className="p-4 rounded border border-amber-400/35"
            style={{ backgroundColor: 'rgba(224,174,72,0.07)' }}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="font-display text-lg text-amber-300">
                Blacksmith Skill · Level {hud.smithLevel}/5
              </div>
              <span className="text-xs text-stone-300 tabular-nums">
                {hud.smithLevel >= 5 ? 'Master' : `${hud.smithXp}/${SMITH_XP_PER_LEVEL} XP`}
              </span>
            </div>
            <div className="h-2 rounded bg-black/50 overflow-hidden mt-2">
              <div
                className="h-full bg-amber-400 transition-all duration-150"
                style={{ width: `${hud.smithLevel >= 5 ? 100 : (hud.smithXp / SMITH_XP_PER_LEVEL) * 100}%` }}
              />
            </div>
            <div className="grid grid-cols-2 gap-2 mt-3 text-xs text-stone-300 tabular-nums">
              <div className="p-2 rounded bg-black/30">
                <div className="text-stone-400 text-[10px]">Sweet-Spot Ring</div>
                <div className="font-semibold text-amber-200">
                  {Math.round((9 + (hud.smithLevel - 1) * 2.6) * 2)}% Width
                </div>
              </div>
              <div className="p-2 rounded bg-black/30">
                <div className="text-stone-400 text-[10px]">Heat Retention</div>
                <div className="font-semibold text-orange-200">
                  +{Math.round((hud.smithLevel - 1) * 16)}% Slower Cooling
                </div>
              </div>
            </div>
          </div>

          <div
            className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 p-3.5 rounded border border-white/10"
            style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
          >
            <div>
              <div className="font-semibold text-sm">Learn Blacksmithing from Master Smith</div>
              <p className="text-xs text-stone-400 mt-0.5">
                Unlocks higher weapon blueprints, widens the anvil sweet spot, and keeps the furnace hotter longer.
              </p>
            </div>
            {hud.smithLevel < 5 ? (
              <button
                onClick={onTrainSmith}
                disabled={hud.gold < trainCost}
                className={`px-4 py-2 rounded text-xs font-bold tabular-nums whitespace-nowrap shrink-0 cursor-pointer ${
                  hud.gold >= trainCost
                    ? 'bg-amber-400 text-stone-950 hover:bg-amber-300'
                    : 'bg-white/5 text-stone-500 cursor-not-allowed'
                }`}
              >
                Train · {trainCost}g
              </button>
            ) : (
              <span className="text-xs font-bold text-emerald-300 whitespace-nowrap">Master Smith</span>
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

          {/* Blueprint List */}
          {FORGE_BLUEPRINTS.map((bp) => {
            const meetsSkill = hud.smithLevel >= bp.minSkill;
            const meetsOwner = !bp.requiresOwnership || hud.ownsBlacksmith;
            const hasMats = ore >= bp.oreCost && wood >= bp.woodCost && hides >= bp.hideCost;
            const canForge = rentalActive && meetsSkill && meetsOwner && hasMats;
            return (
              <div
                key={bp.id}
                className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 p-2.5 px-3 rounded border border-white/10"
                style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <Hammer className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    <span className="font-semibold text-sm">{bp.name}</span>
                    <span className={`text-[10px] tabular-nums ${meetsSkill ? 'text-stone-400' : 'text-red-300'}`}>
                      Lv {bp.minSkill}
                    </span>
                    {bp.requiresOwnership && (
                      <span className="text-[10px] text-amber-300 font-semibold">Owner</span>
                    )}
                  </div>
                  <div className="text-[11px] text-stone-400 mt-0.5 tabular-nums">
                    {bp.oreCost} Ore · {bp.woodCost} Wood{bp.hideCost > 0 ? ` · ${bp.hideCost} Hide` : ''} · Base {bp.baseDamage} DMG · Sells ~{bp.baseSell}g
                  </div>
                </div>
                <button
                  onClick={() => setActiveBlueprint(bp)}
                  disabled={!canForge}
                  className={`px-3.5 py-2 rounded text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                    canForge
                      ? 'bg-amber-400 hover:bg-amber-300 text-stone-950'
                      : 'bg-white/5 text-stone-500 cursor-not-allowed'
                  }`}
                >
                  Forge Now
                </button>
              </div>
            );
          })}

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
              return (
                <div
                  key={item.id}
                  className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 p-2.5 px-3 rounded border border-white/10"
                  style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
                >
                  <div>
                    <div className="flex items-center gap-2 text-sm font-semibold">
                      <span>{item.name}</span>
                      {isEquipped && <span className="text-[10px] text-emerald-300">Equipped</span>}
                    </div>
                    <div className="text-[11px] text-stone-400 tabular-nums">
                      {item.damage} DMG · {item.weight} wt · {item.quality}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {!isEquipped && (
                      <button
                        onClick={() => onEquipCrafted(item.id)}
                        className="px-2.5 py-1.5 rounded bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-semibold cursor-pointer"
                      >
                        Equip
                      </button>
                    )}
                    <button
                      onClick={() => onGiveCraftedToCrew(item.id)}
                      disabled={hud.crewForgedCount >= MAX_CREW_FORGED_GEAR}
                      className={`px-2.5 py-1.5 rounded text-xs font-semibold cursor-pointer ${
                        hud.crewForgedCount < MAX_CREW_FORGED_GEAR
                          ? 'bg-sky-400 hover:bg-sky-300 text-stone-950'
                          : 'bg-white/5 text-stone-500 cursor-not-allowed'
                      }`}
                    >
                      Crew
                    </button>
                    <button
                      onClick={() => onSellCrafted(item.id)}
                      className="px-2.5 py-1.5 rounded bg-emerald-500 hover:bg-emerald-400 text-stone-950 text-xs font-semibold tabular-nums cursor-pointer"
                    >
                      {item.sellValue}g
                    </button>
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
