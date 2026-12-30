import { useEffect, useState } from 'react';
import {
  Anchor,
  ArrowDownToLine,
  ArrowUpFromLine,
  Beer,
  Coins,
  Droplets,
  Fence,
  Fish,
  Hammer,
  Home,
  Package,
  Shield,
  ShoppingBasket,
  Store,
  Truck,
  Users,
  Wind,
  X,
} from 'lucide-react';
import { CoinDisplay, SilverValueDisplay } from './CoinDisplay';
import {
  AlloyKey,
  AnimalSex,
  ArmorId,
  ARROW_BUNDLE_SILVER,
  ARROW_BUNDLE_SIZE,
  BASKET_MAX_ITEMS,
  BIRD_DEFS,
  BirdSpecies,
  BlueprintId,
  CARGO_WEIGHTS,
  MAX_ARROWS,
  COOP_BUILD_COST,
  KENNEL_BUILD_COST,
  KENNEL_MAX_DOGS,
  CraftedQuality,
  CraftedWeaponItem,
  CROP_BASKET_COST,
  CROP_DEFS,
  CROP_TYPES_LIST,
  CropType,
  EGG_BASKET_COST,
  EXTRA_CHEST_BONUS,
  EXTRA_CHEST_COST,
  FISH_DEFS,
  FISH_SPECIES_LIST,
  FISHING_ROD_COST_SILVER,
  FISHING_ROD_MAX_USES,
  FishSpecies,
  OCEAN_FISH_SPECIES,
  PIER_FISH_SPECIES,
  formatAnimalAge,
  formatMoney,
  AnimalMarketEntry,
  getAnimalMarketPriceSilver,
  getConsignmentSilver,
  getTotalSilver,
  isEverydaySilverFish,
  SILVER_PER_GOLD,
  HOUSE_FURNITURE_DEFS,
  HouseFurnitureType,
  HudSnapshot,
  SHIP_REPAIR_PART_COST_GOLD,
  SHIP_REPAIR_PART_HP,
  ISLAND_DEFS,
  LIVESTOCK_DEFS,
  LivestockSpecies,
  HORSE_PRICE,
  HORSE_PRICE_SILVER,
  HORSE_SELL_ADULT_SILVER,
  FOAL_PRICE_SILVER,
  OX_PRICE_SILVER,
  OX_SELL_ADULT_SILVER,
  HORSE_STABLE_BUILD_COST,
  WAR_FOAL_PRICE_SILVER,
  WARHORSE_PRICE_SILVER,
  WARHORSE_SELL_ADULT_SILVER,
  MARKET_PRICES,
  MEAT_DEFS,
  MEAT_SPECIES_LIST,
  COOP_UPGRADES,
  MAX_GUARD_DOGS,
  MAX_HITCHED_HORSES,
  MAX_OX_HITCH_SLOTS,
  MAX_STABLE_HORSES,
  getTownBlacksmith,
  MERC_DEFS,
  MercType,
  MISC_STASH_ITEMS,
  MiscStashKey,
  PEN_BUILD_COST,
  PEN_UPGRADES,
  POND_BUILD_COST,
  POND_UPGRADES,
  BASE_FARM_PLOTS,
  MAX_FARM_PLOTS,
  FARM_PLOTS_PER_UPGRADE,
  getFarmPlotUpgradeCostGold,
  SEED_WEIGHT,
  SHIP_TIERS,
  SHIP_UPGRADE_DEFS,
  SHIP_UPGRADE_KEYS,
  ShipUpgradeKey,
  StashItemKey,
  computeInnRoomRate,
  EMPLOYEE_DEFS,
  EMPLOYEE_UNLOCK_REPUTATION,
  EmployeeRole,
  INN_BED_DEFS,
  INN_DECOR_DEFS,
  InnBedTier,
  InnDecorKey,
  TAVERN_BUY_COST,
  TAVERN_INN_UPGRADE_COST,
  TAVERN_PRICES,
  TAVERN_STORAGE_TIERS,
  WAGON_TIERS,
  WeaponId,
} from '../game/types';
import { BlacksmithView } from './BlacksmithView';

interface VillageModalProps {
  hud: HudSnapshot;
  onClose: () => void;
  onBuySeeds: (count: number) => void;
  onBuyCropSeeds: (crop: CropType, count: number) => void;
  onSelectSeed: (crop: CropType) => void;
  onSellAll: (consign?: boolean) => void;
  onEatMeat: () => void;
  onBuyWeapon: (w: WeaponId) => void;
  onUpgradeWeapons: () => void;
  onBuyOrUpgradeShip: () => void;
  onBuyShipUpgrade?: (key: ShipUpgradeKey) => void;
  onRepairShip: () => void;
  onBuyShipRepairPart?: () => void;
  onUseShipRepairPart?: () => void;
  onBuyHorse: (tier?: 'work' | 'war' | 'ox', sex?: 'male' | 'female') => void;
  onBuyFoal?: (tier?: 'work' | 'war', sex?: 'male' | 'female') => void;
  onSellHorse?: (id: string) => void;
  onBuildHorseStable: () => void;
  onFeedHorse: (id: string) => void;
  onWaterHorse: (id: string) => void;
  onHitchHorse: (id: string) => void;
  onUnhitchHorse: (id?: string) => void;
  onBuyWagon: (tier: 1 | 2) => void;
  onToggleLeadAnimal: (id: string) => void;
  onToggleWagonAnimal: (id: string) => void;
  onUnloadAnimalsAtPen?: () => void;
  onHireMerc: (t: MercType) => void;
  onFortify: (islandId: string) => void;
  onCollectTax: (islandId?: string) => void;
  onDeposit: (item: StashItemKey, qty?: number) => void;
  onWithdraw: (item: StashItemKey, qty?: number) => void;
  onDepositAll: () => void;
  onDepositFry?: (species: FishSpecies, qty?: number) => void;
  onWithdrawFry?: (species: FishSpecies, qty?: number) => void;
  onDepositMisc?: (key: MiscStashKey, qty?: number) => void;
  onWithdrawMisc?: (key: MiscStashKey, qty?: number) => void;
  onDepositSeed?: (crop: CropType, qty?: number) => void;
  onWithdrawSeed?: (crop: CropType, qty?: number) => void;
  onBuyLeatherBag: () => void;
  onBuyHorseSaddlebag: () => void;
  onBuyPickaxe?: () => void;
  onApplyAlloy?: (key: AlloyKey) => void;
  onLearnAlloyBlueprint?: (key: AlloyKey) => void;
  onSmeltAlloy?: (key: AlloyKey) => void;
  onBuildKennel?: () => void;
  onFeedDog?: (dogId: string, foodPref: 'auto' | 'raw_meat' | 'cooked_meat' | 'fish' | 'egg') => void;
  onBuildPen: () => void;
  onUpgradePen?: () => void;
  onBuyLivestock: (species: LivestockSpecies, sex: AnimalSex) => void;
  onSellLivestock: (id: string, consign?: boolean) => void;
  onButcherLivestock: (id: string) => void;
  onSellButcherGoods: (consign?: boolean) => void;
  onBuyButcherItem: (kind: 'meat' | 'hide') => void;
  onBuildCoop: () => void;
  onUpgradeCoop?: () => void;
  onBuyCoopBird: (sp: BirdSpecies, sex: AnimalSex) => void;
  onSellCoopBird: (id: string) => void;
  onPluckCoopBird?: (id: string) => void;
  onCollectCoopEggs: () => void;
  onBuyTavern: () => void;
  onStockTavern: (kind: 'ale' | 'food', qty?: number) => void;
  onBrewTavernAle: () => void;
  onCookTavernFood: () => void;
  onCollectTavernGold: () => void;
  onUpgradeTavernStorage: () => void;
  onBuildTavernInn: () => void;
  onFurnishInnRoom: (roomId: string, patch: { bed?: InnBedTier; decor?: InnDecorKey }) => void;
  onHireEmployee: (role: EmployeeRole) => void;
  onFireEmployee: (id: string) => void;
  onPayEmployeeWages: () => void;
  onBuyCropBasket?: () => void;
  onBuyEggBasket?: () => void;
  onCollectCropBasket?: () => void;
  onCollectEggBasket?: () => void;
  onGiveStaffFund?: (goldAmount: number) => void;
  onWithdrawStaffFund?: () => void;
  onSellWeapon: (w: WeaponId) => void;
  onBuyArmor: (a: ArmorId) => void;
  onSellArmor: (a: ArmorId) => void;
  onBuyMaterial: (kind: 'ore' | 'wood', qty: number) => void;
  onSellMaterial: (kind: 'ore' | 'wood', qty: number) => void;
  onTrainSmith: () => void;
  onRentForge: () => void;
  onBuyCompound: () => void;
  onCollectSmithIncome: () => void;
  onCompleteForge: (bp: BlueprintId, q: CraftedQuality, hammerScore?: number, perfectHits?: number) => CraftedWeaponItem | null;
  onEquipCrafted: (id: string) => void;
  onGiveCraftedToCrew: (id: string) => void;
  onSellCrafted: (id: string) => void;
  onRepairCrafted: (id: string) => void;
  onBuyMysticalWeapon: (id: string) => void;
  onBuyVarangianSaber: () => void;
  onPlayBellows: () => void;
  onPlayAnvil: (perfect: boolean) => void;
  onPlayQuench: () => void;
  onBuyMarketExtra: (kind: 'feed' | 'fingerlings', qty?: number) => void;
  onBuyFingerling: (species: FishSpecies, qty?: number) => void;
  onSellFishSpecies: (species: FishSpecies) => void;
  onEatFishSpecies: (species: FishSpecies) => void;
  onBuildPond: () => void;
  onUpgradePond?: () => void;
  onHarvestPond?: () => void;
  onStockPond?: () => void;
  onStockCaughtFish?: (species?: FishSpecies) => void;
  onUpgradeFarmPlots?: () => void;
  onFeedPond?: () => void;
  onDepositGold: (amount: number) => void;
  onWithdrawGold: (amount: number) => void;
  onBuyFurniture: (type: HouseFurnitureType) => void;
  onStartPlacingFurniture: (type: HouseFurnitureType) => void;
  onEnterHouse: () => void;
  onExitHouse: () => void;
  onBuyArrows: () => void;
  onBuyFishingRod: () => void;
}

type HarborTab = 'shipyard' | 'crew' | 'realm';

const STASH_ITEMS: {
  id: StashItemKey;
  label: string;
  weight: number;
}[] = [
  { id: 'crops', label: 'Harvest Crops', weight: CARGO_WEIGHTS.crops },
  { id: 'meat', label: 'Fresh Meat', weight: CARGO_WEIGHTS.meat },
  { id: 'fish', label: 'Fresh Fish', weight: CARGO_WEIGHTS.fish },
  { id: 'feed', label: 'Animal Feed', weight: CARGO_WEIGHTS.feed },
  { id: 'hides', label: 'Animal Hides', weight: CARGO_WEIGHTS.hides },
  { id: 'ore', label: 'Iron Ore', weight: CARGO_WEIGHTS.ore },
  { id: 'wood', label: 'Timber Wood', weight: CARGO_WEIGHTS.wood },
  { id: 'plunder', label: 'Raid Plunder', weight: CARGO_WEIGHTS.plunder },
];

function MarketTrendBadge({ entry }: { entry?: AnimalMarketEntry }) {
  if (!entry) return null;
  const down = entry.pct < 0;
  return (
    <span
      title={entry.reason}
      className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-bold tabular-nums border whitespace-nowrap ${
        down
          ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-300'
          : 'bg-red-500/15 border-red-400/40 text-red-300'
      }`}
    >
      {down ? '▼' : '▲'} {down ? `${entry.pct}%` : `+${entry.pct}%`}
    </span>
  );
}

export function VillageModal(props: VillageModalProps) {
  const { hud, onClose } = props;
  const store = hud.initialTab;
  const [harborTab, setHarborTab] = useState<HarborTab>(
    store === 'crew' ? 'crew' : store === 'realm' ? 'realm' : 'shipyard',
  );
  const [houseSection, setHouseSection] = useState<'storage' | 'furniture'>(
    store === 'stash' ? 'storage' : 'furniture',
  );
  const [tavernSection, setTavernSection] = useState<'bar' | 'inn' | 'staff'>('bar');
  const [manageStructure, setManageStructure] = useState<'pen' | 'pond' | 'coop' | null>(null);
  const [confirmUpgrade, setConfirmUpgrade] = useState<{
    kind: 'pen' | 'pond' | 'coop';
    label: string;
    tier: number;
    costGold: number;
  } | null>(null);

  useEffect(() => {
    if (store === 'crew' || store === 'realm' || store === 'shipyard') setHarborTab(store);
    if (store === 'stash') setHouseSection('storage');
    if (store === 'house') setHouseSection('furniture');
    if (store === 'pond') setManageStructure('pond');
  }, [store]);

  const isMarket = store === 'market';
  const isSmith = store === 'smith';
  const isLivestock = store === 'livestock' || store === 'pond';
  const isButcher = store === 'butcher';
  const isStable = store === 'stable';
  const isPen = store === 'pen';
  const isCoop = store === 'coop';
  const isKennel = store === 'kennel';
  const isTavern = store === 'tavern';
  const isHouse = store === 'house' || store === 'stash';
  const isHarbor = store === 'shipyard' || store === 'crew' || store === 'realm';

  const isHomeTown = !hud.activeIslandId || hud.activeIslandId === 'skagen';
  const townSmith = getTownBlacksmith(hud.activeIslandId, hud.activeIslandName);
  const headerMeta = isMarket
    ? { title: "Astrid's Market", sub: 'Seeds, crops, eggs, feed, fingerlings & consignments', Icon: ShoppingBasket }
    : isSmith
      ? isHomeTown
        ? { title: 'Blacksmith Compound', sub: 'Torvald — weapons, armor, training & forge', Icon: Hammer }
        : { title: `${hud.activeIslandName ?? 'Town'} Blacksmith`, sub: `${townSmith.name} — ${townSmith.role}`, Icon: Hammer }
      : isLivestock
        ? { title: 'Livestock Dealer', sub: 'Freya — pen setup, young animals & pond status', Icon: Fence }
        : isButcher
          ? { title: "Bjorn's Butcher Store", sub: 'Bring animals by wagon or rope to sell or butcher', Icon: Store }
          : isStable
            ? { title: "Gunnar's Horse & Wagon Stable", sub: 'Mount up & haul crops or live animals to market', Icon: Truck }
            : isPen
              ? { title: 'Homestead Animal Pen', sub: 'Load livestock onto your wagon or tie them in a rope caravan', Icon: Fence }
              : isCoop
                ? { title: 'Homestead Chicken Coop', sub: 'Raise chickens & turkeys for fresh eggs and hatching', Icon: Fence }
                : isKennel
                  ? { title: 'Homestead Dog Kennel', sub: '4 cages — feed raw/cooked meat, fish & eggs; dogs sleep inside at night', Icon: Home }
                  : isTavern
                    ? { title: 'Mead Hall Tavern', sub: hud.ownsTavern ? 'Stock ale & meals for travelers and villagers' : `Maren — ownable ${TAVERN_BUY_COST.toLocaleString()}g endgame business`, Icon: Beer }
                    : isHouse
                      ? { title: 'Homestead Cabin', sub: 'Private storage chests, gold vault & furnishings', Icon: Home }
                      : { title: `${hud.activeIslandName ?? 'Skagen'} Harbor`, sub: 'Sigrid — boats, crew & held islands', Icon: Anchor };

  const HeaderIcon = headerMeta.Icon;

  const crewTotal = hud.crew.shield + hud.crew.berserker + hud.crew.archer + hud.crew.horseman;
  const totalPurseSilver = getTotalSilver(hud);
  const cropSellSilver =
    CROP_TYPES_LIST.reduce((sum, ct) => sum + (hud.inventory.cropsByType?.[ct] ?? 0) * CROP_DEFS[ct].sellPrice, 0) +
    (hud.inventory.eggs ?? 0) * MARKET_PRICES.eggSell +
    hud.inventory.plunder * MARKET_PRICES.plunderSell * SILVER_PER_GOLD;
  const marketConsignments = (hud.consignments ?? []).filter((c) => c.store === 'market');
  const butcherConsignments = (hud.consignments ?? []).filter((c) => c.store === 'butcher');
  const wagonSlots = WAGON_TIERS[hud.wagonTier ?? 0]?.animalSlots ?? 0;
  const typedMeatSum = MEAT_SPECIES_LIST.reduce((s, sp) => s + (hud.inventory.meatBySpecies?.[sp] ?? 0), 0);
  const typedMeatSilver = MEAT_SPECIES_LIST.reduce(
    (s, sp) => s + (hud.inventory.meatBySpecies?.[sp] ?? 0) * MEAT_DEFS[sp].sellPrice,
    0,
  );
  const fallbackMeatSilver = Math.max(0, hud.inventory.meat - typedMeatSum) * MARKET_PRICES.meatSell;
  const pluckedSilver = (hud.inventory.pluckedChickens ?? 0) * (MARKET_PRICES.pluckedChickenSell ?? 38);
  const butcherGoodsSilver =
    typedMeatSilver + fallbackMeatSilver + pluckedSilver + hud.inventory.hides * MARKET_PRICES.hideSell;
  const missingHp = Math.ceil(hud.shipMaxHp - hud.shipHp);
  const repairCostSilver = missingHp > 0 ? Math.max(15, Math.round(missingHp * 0.35)) : 0;
  const nextShip = !hud.hasShip
    ? SHIP_TIERS[0]
    : hud.shipLevel < SHIP_TIERS.length
      ? SHIP_TIERS[hud.shipLevel]
      : null;

  const bagPct = Math.min(100, (hud.cargoUsed / Math.max(1, hud.cargoMax)) * 100);
  const stashPct = Math.min(100, (hud.safeHouseUsed / Math.max(1, hud.safeHouseMax)) * 100);
  const hasAnyBagGoods =
    hud.inventory.crops > 0 ||
    hud.inventory.meat > 0 ||
    (hud.inventory.fish ?? 0) > 0 ||
    (hud.inventory.feed ?? 0) > 0 ||
    hud.inventory.hides > 0 ||
    (hud.inventory.ore ?? 0) > 0 ||
    (hud.inventory.wood ?? 0) > 0 ||
    hud.inventory.plunder > 0;

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center p-2.5 sm:p-4 pt-[max(0.5rem,env(safe-area-inset-top))] pb-[max(0.5rem,env(safe-area-inset-bottom))] pl-[max(0.5rem,env(safe-area-inset-left))] pr-[max(0.5rem,env(safe-area-inset-right))]"
      style={{ backgroundColor: 'rgba(7, 10, 14, 0.8)' }}
    >
      <div
        className="w-full max-w-5xl rounded-xl border border-white/15 text-[#f2ede4] overflow-hidden shadow-2xl flex flex-col max-h-[92dvh]"
        style={{ backgroundColor: 'rgba(17, 21, 27, 0.98)' }}
      >
        {/* Clean Single-Store Header (full unwrapped title & subtitle) */}
        <div className="flex items-start justify-between px-4 py-2.5 sm:py-3 border-b border-white/10 shrink-0 gap-3 bg-white/[0.02]">
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-base sm:text-xl tracking-wide text-[#f6f1e8] flex items-center gap-2 flex-wrap leading-tight">
              <HeaderIcon className="w-4 h-4 sm:w-5 sm:h-5 text-amber-300 shrink-0" />
              <span className="whitespace-normal break-words">{headerMeta.title}</span>
            </h2>
            <p className="text-[11px] sm:text-xs text-stone-400 mt-0.5 leading-snug whitespace-normal">
              {headerMeta.sub}
            </p>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="text-right tabular-nums">
              <div className="flex items-center justify-end">
                <CoinDisplay gold={hud.gold} silver={hud.silver} size="sm" />
              </div>
              <div className="text-[10.5px] text-stone-400 whitespace-nowrap">
                Bag {hud.cargoUsed}/{hud.cargoMax}
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded hover:bg-white/10 text-stone-300 transition-colors cursor-pointer"
              aria-label="Close store"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Local-Only Sub-Toggle strictly for House (Storage vs Furniture) or Harbor (Boats vs Crew vs Lands) */}
        {isHouse && (
          <div className="flex items-center gap-1 px-5 py-2 border-b border-white/10 shrink-0">
            {([
              ['storage', 'Storage & Vault', Package],
              ['furniture', 'Furniture & Chests', Home],
            ] as const).map(([id, label, Icon]) => (
              <button
                key={id}
                onClick={() => setHouseSection(id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  houseSection === id
                    ? 'bg-white/12 text-amber-300'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        )}

        {isHarbor && (
          <div className="flex items-center gap-1 px-5 py-2 border-b border-white/10 shrink-0">
            {([
              ['shipyard', 'Boats & Mount', Anchor],
              ['crew', 'Crew', Users],
              ['realm', 'Islands', Shield],
            ] as const).map(([id, label, Icon]) => (
              <button
                key={id}
                onClick={() => setHarborTab(id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  harborTab === id
                    ? 'bg-white/12 text-amber-300'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        )}

        {/* Store Body */}
        <div className="p-3.5 sm:p-4 overflow-y-auto viking-scroll flex-1 min-h-0 space-y-4">
          {/* 1. ASTRID'S MARKET ONLY (Two-Column Landscape Split) */}
          {isMarket && (
            <div className="grid grid-cols-1 min-[560px]:grid-cols-2 gap-4 items-start">
              <div className="space-y-3 pb-3 min-[560px]:pb-0 min-[560px]:pr-4 border-b min-[560px]:border-b-0 min-[560px]:border-r border-white/10">
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <div>
                    <div className="font-semibold text-sm text-[#f4ede1]">Sell Hauled Crops, Eggs &amp; Plunder</div>
                    <p className="text-xs text-stone-400 mt-0.5 tabular-nums">
                      Full Value: <strong className="text-amber-300">{formatMoney(cropSellSilver)}</strong> · Crops {hud.inventory.crops} · Eggs {hud.inventory.eggs ?? 0} · Plunder {hud.inventory.plunder}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => props.onSellAll(false)}
                      disabled={cropSellSilver <= 0}
                      className={`px-3.5 py-2 rounded text-xs font-semibold tabular-nums whitespace-nowrap cursor-pointer ${
                        cropSellSilver > 0 ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                      }`}
                    >
                      Instant · {formatMoney(Math.max(0, Math.round(cropSellSilver * 0.8)))} (-20%)
                    </button>
                    <button
                      onClick={() => props.onSellAll(true)}
                      disabled={cropSellSilver <= 0}
                      className={`px-3.5 py-2 rounded text-xs font-semibold tabular-nums whitespace-nowrap cursor-pointer ${
                        cropSellSilver > 0 ? 'bg-emerald-500 text-stone-950 hover:bg-emerald-400' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                      }`}
                    >
                      Consign · {formatMoney(cropSellSilver)} (5–14d)
                    </button>
                  </div>
                </div>
                {marketConsignments.length > 0 && (
                  <div className="pt-2 border-t border-white/8 space-y-1">
                    <div className="text-[11px] font-semibold text-emerald-300">Pending Consignment Payouts</div>
                    {marketConsignments.map((c) => (
                      <div key={c.id} className="flex justify-between text-xs text-stone-300 tabular-nums">
                        <span className="truncate pr-2">{c.label}</span>
                        <span className="inline-flex items-center gap-1.5 shrink-0 text-stone-300">
                          <SilverValueDisplay totalSilver={getConsignmentSilver(c)} size="xs" />
                          <span>· {c.daysLeft}d left</span>
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-2.5">
                <div className="text-xs font-semibold text-stone-300">Seeds (×3) — Tap Name to Equip for Planting</div>
                <div className="divide-y divide-white/8 border-t border-b border-white/10">
                  {CROP_TYPES_LIST.map((ct) => {
                    const def = CROP_DEFS[ct];
                    const owned = hud.inventory.seedsByCrop?.[ct] ?? 0;
                    const active = hud.selectedSeed === ct;
                    const cost = def.seedCost * 3;
                    return (
                      <div key={ct} className="flex items-center justify-between py-2.5 gap-3">
                        <button
                          onClick={() => props.onSelectSeed(ct)}
                          className="text-left min-w-0 cursor-pointer flex-1"
                        >
                          <div className="flex items-center gap-2 text-sm font-medium">
                            <span
                              className="w-2.5 h-2.5 rounded-full shrink-0"
                              style={{ backgroundColor: `#${def.color.toString(16).padStart(6, '0')}` }}
                            />
                            <span className={active ? 'text-amber-300' : 'text-stone-100'}>{def.seedName}</span>
                            <span className="text-xs text-stone-400 tabular-nums">· Owned {owned}{active ? ' · Equipped' : ''}</span>
                          </div>
                          <p className="text-xs text-stone-400 mt-0.5 tabular-nums">
                            {def.description} · Sells {formatMoney(def.sellPrice)} · Wt {def.weight} · {def.growDays}d ({(def.growDays / 28).toFixed(def.growDays % 28 === 0 ? 0 : 1)} mo)
                          </p>
                        </button>
                        <button
                          onClick={() => props.onBuyCropSeeds(ct, 3)}
                          disabled={totalPurseSilver < cost}
                          className={`px-3.5 py-2 rounded text-xs font-semibold tabular-nums whitespace-nowrap shrink-0 cursor-pointer ${
                            totalPurseSilver >= cost ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          Buy · {formatMoney(cost)}
                        </button>
                      </div>
                    );
                  })}
                  <div className="flex items-center justify-between py-3 gap-3">
                    <div>
                      <div className="font-medium text-sm">Animal Feed (×3)</div>
                      <p className="text-xs text-stone-400 tabular-nums">For livestock trough, chicken coop &amp; fish pond · Owned: {hud.inventory.feed ?? 0}</p>
                    </div>
                    <button
                      onClick={() => props.onBuyMarketExtra('feed', 3)}
                      disabled={totalPurseSilver < MARKET_PRICES.feedBuy * 3}
                      className={`px-3.5 py-2 rounded text-xs font-semibold tabular-nums whitespace-nowrap cursor-pointer ${
                        totalPurseSilver >= MARKET_PRICES.feedBuy * 3 ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                      }`}
                    >
                      Buy · {formatMoney(MARKET_PRICES.feedBuy * 3)}
                    </button>
                  </div>
                  <div className="flex items-center justify-between py-3 gap-3">
                    <div>
                      <div className="font-medium text-sm">Harbor Fishing Rod ({FISHING_ROD_MAX_USES} uses)</div>
                      <p className="text-xs text-stone-400 tabular-nums">
                        For pier &amp; ocean fishing · Breaks after {FISHING_ROD_MAX_USES} catches ·{' '}
                        {hud.hasFishingRod
                          ? `Owned (${hud.fishingRodDurability}/${FISHING_ROD_MAX_USES} left)`
                          : 'Not owned'}
                      </p>
                    </div>
                    <button
                      onClick={props.onBuyFishingRod}
                      disabled={hud.hasFishingRod || totalPurseSilver < FISHING_ROD_COST_SILVER}
                      className={`px-3.5 py-2 rounded text-xs font-semibold tabular-nums whitespace-nowrap cursor-pointer ${
                        !hud.hasFishingRod && totalPurseSilver >= FISHING_ROD_COST_SILVER
                          ? 'bg-amber-400 text-stone-950 hover:bg-amber-300'
                          : 'bg-white/5 text-stone-500 cursor-not-allowed'
                      }`}
                    >
                      {hud.hasFishingRod ? 'Owned' : `Buy · ${formatMoney(FISHING_ROD_COST_SILVER)}`}
                    </button>
                  </div>
                  <div className="flex items-center justify-between py-3 gap-3">
                    <div>
                      <div className="font-medium text-sm">Crop Harvest Basket ({BASKET_MAX_ITEMS} max)</div>
                      <p className="text-xs text-stone-400 tabular-nums">
                        Placed beside your crops · Crops only · Hired farmhands deposit harvests here ·{' '}
                        {hud.cropBasketBuilt ? `Placed (${hud.cropBasketTotal}/${BASKET_MAX_ITEMS})` : 'Not placed'}
                      </p>
                    </div>
                    <button
                      onClick={props.onBuyCropBasket}
                      disabled={hud.cropBasketBuilt || hud.gold < CROP_BASKET_COST}
                      className={`px-3.5 py-2 rounded text-xs font-semibold tabular-nums whitespace-nowrap cursor-pointer ${
                        !hud.cropBasketBuilt && hud.gold >= CROP_BASKET_COST
                          ? 'bg-amber-400 text-stone-950 hover:bg-amber-300'
                          : 'bg-white/5 text-stone-500 cursor-not-allowed'
                      }`}
                    >
                      {hud.cropBasketBuilt ? 'Placed' : `Buy · ${CROP_BASKET_COST}g`}
                    </button>
                  </div>
                  <div className="flex items-center justify-between py-3 gap-3">
                    <div>
                      <div className="font-medium text-sm">Straw Egg Basket ({BASKET_MAX_ITEMS} max)</div>
                      <p className="text-xs text-stone-400 tabular-nums">
                        Lined with straw beside the Chicken Coop · Hired help collects eggs here ·{' '}
                        {hud.eggBasketBuilt ? `Placed (${hud.eggBasketCount}/${BASKET_MAX_ITEMS})` : 'Not placed'}
                      </p>
                    </div>
                    <button
                      onClick={props.onBuyEggBasket}
                      disabled={hud.eggBasketBuilt || hud.gold < EGG_BASKET_COST}
                      className={`px-3.5 py-2 rounded text-xs font-semibold tabular-nums whitespace-nowrap cursor-pointer ${
                        !hud.eggBasketBuilt && hud.gold >= EGG_BASKET_COST
                          ? 'bg-amber-400 text-stone-950 hover:bg-amber-300'
                          : 'bg-white/5 text-stone-500 cursor-not-allowed'
                      }`}
                    >
                      {hud.eggBasketBuilt ? 'Placed' : `Buy · ${EGG_BASKET_COST}g`}
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="text-xs font-semibold text-stone-300">Pond Fingerling Species (×2 · Pier / Freshwater Only)</div>
                <div className="divide-y divide-white/8 border-t border-b border-white/10">
                  {PIER_FISH_SPECIES.map((sp) => {
                    const def = FISH_DEFS[sp];
                    const owned = hud.inventory.fingerlingsBySpecies?.[sp] ?? 0;
                    const cost = def.fingerlingCost * 2;
                    return (
                      <div key={sp} className="flex items-center justify-between py-3 gap-3">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 text-sm font-medium">
                            <span
                              className="w-2.5 h-2.5 rounded-full shrink-0"
                              style={{ backgroundColor: `#${def.bodyColor.toString(16).padStart(6, '0')}` }}
                            />
                            <span>{def.fingerlingName}</span>
                            <span className="text-[10px] font-semibold text-emerald-300">Pier / Pond</span>
                            <span className="text-xs text-stone-400 tabular-nums">· Owned {owned}</span>
                          </div>
                          <p className="text-xs text-stone-400 mt-0.5 tabular-nums">
                            {def.description} · Sells {formatMoney(def.sellPrice)} · 2+ grown breed in pond
                          </p>
                        </div>
                        <button
                          onClick={() => props.onBuyFingerling(sp, 2)}
                          disabled={totalPurseSilver < cost}
                          className={`px-3.5 py-2 rounded text-xs font-semibold tabular-nums whitespace-nowrap shrink-0 cursor-pointer ${
                            totalPurseSilver >= cost ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          Buy · {formatMoney(cost)}
                        </button>
                      </div>
                    );
                  })}
                  {OCEAN_FISH_SPECIES.map((sp) => {
                    const def = FISH_DEFS[sp];
                    return (
                      <div key={sp} className="flex items-center justify-between py-2.5 gap-3 opacity-80">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 text-sm font-medium">
                            <span
                              className="w-2.5 h-2.5 rounded-full shrink-0"
                              style={{ backgroundColor: `#${def.bodyColor.toString(16).padStart(6, '0')}` }}
                            />
                            <span>{def.name}</span>
                            <span className="text-[10px] font-semibold text-sky-300">Rare Ocean</span>
                          </div>
                          <p className="text-xs text-stone-400 mt-0.5">
                            Not sold in town — catch in the deep ocean, then sell below for {formatMoney(def.sellPrice * SILVER_PER_GOLD)}!
                          </p>
                        </div>
                        <span className="px-2.5 py-1.5 rounded bg-sky-500/10 border border-sky-400/25 text-[10.5px] font-semibold text-sky-300 whitespace-nowrap shrink-0">
                          Ocean Only
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="text-xs font-semibold text-stone-300">Your Fresh Catch</div>
                <div className="divide-y divide-white/8 border-t border-b border-white/10">
                  {FISH_SPECIES_LIST.map((sp) => {
                    const def = FISH_DEFS[sp];
                    const qty = hud.inventory.fishBySpecies?.[sp] ?? 0;
                    const mult = hud.merchantHere ? hud.merchantPriceMult : 1;
                    const unitSilver = isEverydaySilverFish(sp)
                      ? Math.round(def.sellPrice * mult)
                      : Math.round(def.sellPrice * mult) * SILVER_PER_GOLD;
                    return (
                      <div key={sp} className="flex items-center justify-between py-2.5 gap-3">
                        <div className="min-w-0 text-sm">
                          <span className="font-medium">{def.name}</span>
                          <span
                            className={`text-[10px] font-semibold ml-1.5 ${
                              def.fishingZone === 'ocean' ? 'text-sky-300' : 'text-emerald-300'
                            }`}
                          >
                            {def.fishingZone === 'ocean' ? 'Rare Ocean' : 'Pier / Pond'}
                          </span>
                          <span className="text-xs text-stone-400 ml-2 tabular-nums">
                            {qty} in bag · {formatMoney(unitSilver)} each
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          {hud.pondBuilt && qty > 0 && hud.pondFish.length < hud.pondMaxFish && props.onStockCaughtFish && (
                            <button
                              type="button"
                              onClick={() => props.onStockCaughtFish?.(sp)}
                              className="px-2.5 py-1.5 rounded text-xs font-semibold bg-sky-500/20 hover:bg-sky-500/35 text-sky-200 border border-sky-400/35 cursor-pointer whitespace-nowrap"
                            >
                              Put in Pond
                            </button>
                          )}
                          <span className="px-2 py-1 text-[10px] text-amber-300/80 whitespace-nowrap">
                            Cook to Eat
                          </span>
                          <button
                            onClick={() => props.onSellFishSpecies(sp)}
                            disabled={qty <= 0}
                            className={`px-3 py-1.5 rounded text-xs font-semibold tabular-nums cursor-pointer ${
                              qty > 0 ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                            }`}
                          >
                            Sell {qty > 0 ? formatMoney(qty * unitSilver) : ''}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              <p className="text-xs text-stone-500 min-[560px]:col-span-2 pt-1 border-t border-white/8">
                Sell meat, hides, and livestock across the square at Bjorn&apos;s Butcher Store.
              </p>
            </div>
          )}

          {/* 2. TORVALD'S BLACKSMITH COMPOUND ONLY */}
          {isSmith && (
            <>
            <BlacksmithView
              hud={hud}
              onBuyWeapon={props.onBuyWeapon}
              onSellWeapon={props.onSellWeapon}
              onUpgradeWeapons={props.onUpgradeWeapons}
              onBuyArmor={props.onBuyArmor}
              onSellArmor={props.onSellArmor}
              onBuyMaterial={props.onBuyMaterial}
              onSellMaterial={props.onSellMaterial}
              onTrainSmith={props.onTrainSmith}
              onRentForge={props.onRentForge}
              onBuyCompound={props.onBuyCompound}
              onCollectIncome={props.onCollectSmithIncome}
              onCompleteForge={props.onCompleteForge}
              onEquipCrafted={props.onEquipCrafted}
              onGiveCraftedToCrew={props.onGiveCraftedToCrew}
              onSellCrafted={props.onSellCrafted}
              onRepairCrafted={props.onRepairCrafted}
              onBuyMysticalWeapon={props.onBuyMysticalWeapon}
              onBuyVarangianSaber={props.onBuyVarangianSaber}
              onPlayBellows={props.onPlayBellows}
              onPlayAnvil={props.onPlayAnvil}
              onPlayQuench={props.onPlayQuench}
              onBuyLeatherBag={props.onBuyLeatherBag}
              onBuyHorseSaddlebag={props.onBuyHorseSaddlebag}
              onBuyPickaxe={props.onBuyPickaxe}
              onApplyAlloy={props.onApplyAlloy}
              onLearnAlloyBlueprint={props.onLearnAlloyBlueprint}
              onSmeltAlloy={props.onSmeltAlloy}
            />
            <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-3">
              <div>
                <div className="font-medium text-sm">Quiver Arrows (×{ARROW_BUNDLE_SIZE})</div>
                <p className="text-xs text-stone-400 tabular-nums">Stock up for hunting or watchtowers · Quiver: {hud.arrows}/{MAX_ARROWS}</p>
              </div>
              <button
                onClick={props.onBuyArrows}
                disabled={totalPurseSilver < ARROW_BUNDLE_SILVER || hud.arrows >= MAX_ARROWS}
                className={`px-3.5 py-2 rounded text-xs font-semibold tabular-nums whitespace-nowrap cursor-pointer ${
                  totalPurseSilver >= ARROW_BUNDLE_SILVER && hud.arrows < MAX_ARROWS ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                }`}
              >
                {hud.arrows >= MAX_ARROWS ? 'Full' : `Buy · ${formatMoney(ARROW_BUNDLE_SILVER)}`}
              </button>
            </div>
            </>
          )}

          {/* 3. FREYA'S LIVESTOCK DEALER ONLY (BUY & CARE — NO SELLING!) */}
          {isLivestock && (
            <>
              {!hud.penBuilt ? (
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/10">
                  <div>
                    <div className="font-semibold text-sm text-amber-300">Build Your Wooden Animal Pen</div>
                    <p className="text-xs text-stone-400 mt-0.5">
                      Required before purchasing more animals for your father&apos;s land.
                    </p>
                  </div>
                  <button
                    onClick={props.onBuildPen}
                    disabled={hud.gold < PEN_BUILD_COST}
                    className={`px-4 py-2 rounded text-xs font-semibold tabular-nums whitespace-nowrap shrink-0 cursor-pointer ${
                      hud.gold >= PEN_BUILD_COST ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                    }`}
                  >
                    Build · {PEN_BUILD_COST}g
                  </button>
                </div>
              ) : (
                <div className="space-y-3 pb-4 border-b border-white/10">
                  <div className="grid grid-cols-3 gap-4 text-xs tabular-nums">
                    <div>
                      <div className="text-stone-400">Herd · T{hud.penTier} {PEN_UPGRADES[hud.penTier].name}</div>
                      <div className="text-sm font-semibold mt-0.5 text-stone-100">
                        {hud.livestock.filter((a) => a.species !== 'dog').length}/{hud.penMaxAnimals} · Dogs {hud.livestock.filter((a) => a.species === 'dog').length}/{MAX_GUARD_DOGS}
                      </div>
                    </div>
                    <div>
                      <div className="text-stone-400 flex items-center gap-1">
                        <Droplets className="w-3.5 h-3.5 text-sky-400" /> Water Barrel
                      </div>
                      <div className={`text-sm font-semibold mt-0.5 ${hud.penWater <= 15 ? 'text-red-300' : 'text-sky-200'}`}>
                        {hud.penWater}/{hud.penBarrelMax}% {hud.penWater <= 1 ? '(Paused)' : ''}
                      </div>
                    </div>
                    <div>
                      <div className="text-stone-400">Feed Barrel</div>
                      <div className={`text-sm font-semibold mt-0.5 ${hud.penFeed <= 15 ? 'text-red-300' : 'text-amber-200'}`}>
                        {hud.penFeed}/{hud.penBarrelMax}% {hud.penFeed <= 1 ? '(Paused)' : ''}
                      </div>
                    </div>
                  </div>
                  {props.onGiveStaffFund && (
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/8 text-xs">
                      <div className="min-w-0">
                        <span className="font-semibold text-amber-200">Worker Feed Fund:</span>{' '}
                        <span className="text-emerald-300 font-bold tabular-nums">{formatMoney(hud.staffFundSilver)}</span>
                        <span className="text-stone-400 ml-1.5 text-[11px]">(Staff buy feed &amp; draw well water)</span>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {[5, 20].map((amt) => (
                          <button
                            key={amt}
                            type="button"
                            onClick={() => props.onGiveStaffFund?.(amt)}
                            disabled={hud.gold < amt}
                            className={`px-2.5 py-1 rounded text-[11px] font-bold tabular-nums cursor-pointer ${
                              hud.gold >= amt ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                            }`}
                          >
                            +{amt}g
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  {props.onUpgradePen && (
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-white/8 text-xs">
                      <div className="min-w-0">
                        <div className="font-semibold text-stone-200">
                          Animal Pen Structure · Tier {hud.penTier}
                        </div>
                        <p className="text-[11px] text-stone-400 tabular-nums">
                          Capacity {hud.penMaxAnimals} livestock · Feed/Water barrels {hud.penBarrelMax}%
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setManageStructure('pen')}
                        className="px-3 py-1.5 rounded text-xs font-semibold bg-white/10 hover:bg-white/20 text-amber-200 border border-amber-400/30 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Manage / Upgrade Structure
                      </button>
                    </div>
                  )}
                </div>
              )}

              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-300">
                  <span className="font-semibold">Buy Young Animals (Adult ♂ + ♀ Breed · Adults Sell Higher)</span>
                  <span className="text-[10.5px] text-amber-300/90">Month {hud.calendarMonth} Market · ±20–30%</span>
                </div>
                <div className="text-[11.5px] rounded px-3 py-2 border border-amber-400/25 bg-amber-400/8 text-amber-100">
                  {wagonSlots > 0 && hud.wagonNearDealer && hud.wagonAnimalIds.length < wagonSlots
                    ? `Your wagon is parked nearby (${hud.wagonAnimalIds.length}/${wagonSlots}) — new animals will load straight onto it to drive home to your pen.`
                    : wagonSlots > 0
                      ? 'New animals will tie onto your rope behind you — lead them home to your pen, or park your wagon closer to Freya to load them.'
                      : 'No wagon yet — purchased animals are tied together in a rope caravan behind you to walk home to your pen.'}
                </div>
                <div className="divide-y divide-white/8 border-t border-b border-white/10">
                  {(['pig', 'goat', 'sheep', 'cow', 'dog'] as LivestockSpecies[]).map((sp) => {
                    const def = LIVESTOCK_DEFS[sp];
                    const trend = hud.animalMarket?.[sp];
                    const buySilver = getAnimalMarketPriceSilver(def.buySilver, sp, hud.animalMarket);
                    const adultSilver = getAnimalMarketPriceSilver(def.sellAdultSilver, sp, hud.animalMarket);
                    const isDog = sp === 'dog';
                    const count = isDog
                      ? hud.livestock.filter((a) => a.species === 'dog').length
                      : hud.livestock.filter((a) => a.species !== 'dog').length;
                    const cap = isDog ? MAX_GUARD_DOGS : hud.penMaxAnimals;
                    const canBuy = hud.penBuilt && count < cap && totalPurseSilver >= buySilver;
                    const coatColors: Record<LivestockSpecies, string> = {
                      pig: '#e8a79c',
                      goat: '#cbbda5',
                      sheep: '#f5f2e8',
                      cow: '#704528',
                      dog: '#c43528',
                    };
                    const growMo = (def.growDays / 28).toFixed(def.growDays % 28 === 0 ? 0 : 1);
                    return (
                      <div key={sp} className="flex flex-wrap sm:flex-nowrap items-center justify-between py-3 gap-3">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-sm font-medium">
                            <span
                              className="w-3 h-3 rounded-full border border-white/30 shrink-0"
                              style={{ backgroundColor: coatColors[sp] }}
                            />
                            <span>{def.babyName}</span>
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-400/20 border border-amber-400/45 text-amber-300 text-xs font-bold tabular-nums">
                              <Coins className="w-3 h-3 shrink-0" />
                              {formatMoney(buySilver)}
                            </span>
                            <MarketTrendBadge entry={trend} />
                            <span className="text-xs text-stone-400 tabular-nums">
                              {def.growDays}d ({growMo} mo)
                            </span>
                          </div>
                          <p className="text-xs text-stone-400 mt-0.5">
                            {def.role} · Adult worth {formatMoney(adultSilver)}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            onClick={() => props.onBuyLivestock(sp, 'male')}
                            disabled={!canBuy}
                            className={`px-3 py-1.5 rounded text-xs font-semibold cursor-pointer ${
                              canBuy ? 'bg-sky-400 text-stone-950 hover:bg-sky-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                            }`}
                          >
                            Buy ♂
                          </button>
                          <button
                            onClick={() => props.onBuyLivestock(sp, 'female')}
                            disabled={!canBuy}
                            className={`px-3 py-1.5 rounded text-xs font-semibold cursor-pointer ${
                              canBuy ? 'bg-emerald-400 text-stone-950 hover:bg-emerald-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                            }`}
                          >
                            Buy ♀
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2.5 pt-2 border-t border-white/10">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-sm font-medium text-sky-200">
                      <Fish className="w-4 h-4 shrink-0" />
                      <span>
                        {hud.pondBuilt
                          ? `Fish Pond T${hud.pondTier} · ${hud.pondFish.length}/${hud.pondMaxFish} Fish`
                          : 'Dig Homestead Fish Pond'}
                      </span>
                    </div>
                    <p className="text-xs text-stone-400 mt-0.5 tabular-nums">
                      {hud.pondBuilt
                        ? `${POND_UPGRADES[hud.pondTier].name} · ${hud.pondGrowthMult}x growth · Feed ${hud.pondFeed}/${hud.pondBarrelMax}% · ${hud.pondFish.filter((f) => f.stage === 'grown').length} ready · 2+ grown breed fry`
                        : 'Stock with Perch, Trout & Salmon from Market, or ocean catches'}
                    </p>
                  </div>
                  {!hud.pondBuilt ? (
                    <button
                      onClick={props.onBuildPond}
                      disabled={hud.gold < POND_BUILD_COST}
                      className={`px-4 py-2 rounded text-xs font-semibold tabular-nums whitespace-nowrap shrink-0 cursor-pointer ${
                        hud.gold >= POND_BUILD_COST ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                      }`}
                    >
                      Build · {POND_BUILD_COST}g
                    </button>
                  ) : (
                    <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                      {hud.pondFish.some((f) => f.stage === 'grown') && props.onHarvestPond && (
                        <button
                          type="button"
                          onClick={props.onHarvestPond}
                          className="px-3 py-1.5 rounded text-xs font-bold bg-emerald-400 hover:bg-emerald-300 text-stone-950 cursor-pointer whitespace-nowrap"
                        >
                          Harvest ({hud.pondFish.filter((f) => f.stage === 'grown').length})
                        </button>
                      )}
                      {(hud.inventory.fingerlings ?? 0) > 0 && hud.pondFish.length < hud.pondMaxFish && props.onStockPond && (
                        <button
                          type="button"
                          onClick={props.onStockPond}
                          className="px-2.5 py-1.5 rounded text-xs font-semibold bg-sky-400 hover:bg-sky-300 text-stone-950 cursor-pointer whitespace-nowrap"
                        >
                          Stock Fry
                        </button>
                      )}
                      {FISH_SPECIES_LIST.some((sp) => (hud.inventory.fishBySpecies?.[sp] ?? 0) > 0) &&
                        hud.pondFish.length < hud.pondMaxFish &&
                        props.onStockCaughtFish && (
                          <button
                            type="button"
                            onClick={() => props.onStockCaughtFish?.()}
                            className="px-2.5 py-1.5 rounded text-xs font-semibold bg-teal-400 hover:bg-teal-300 text-stone-950 cursor-pointer whitespace-nowrap"
                          >
                            Add Catch
                          </button>
                        )}
                      {(hud.inventory.feed ?? 0) > 0 && hud.pondFeed < hud.pondBarrelMax - 10 && props.onFeedPond && (
                        <button
                          type="button"
                          onClick={props.onFeedPond}
                          className="px-2.5 py-1.5 rounded text-xs font-semibold bg-amber-400 hover:bg-amber-300 text-stone-950 cursor-pointer whitespace-nowrap"
                        >
                          Feed
                        </button>
                      )}
                    </div>
                  )}
                </div>
                {hud.pondBuilt && props.onUpgradePond && (
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/8 text-xs">
                    <div className="min-w-0">
                      <div className="font-semibold text-stone-200">
                        Fish Pond Structure · Tier {hud.pondTier}
                      </div>
                      <p className="text-[11px] text-stone-400 tabular-nums">
                        Capacity {hud.pondMaxFish} fish · Growth {hud.pondGrowthMult}x · Barrel {hud.pondBarrelMax}%
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setManageStructure('pond')}
                      className="px-3 py-1.5 rounded text-xs font-semibold bg-white/10 hover:bg-white/20 text-sky-200 border border-sky-400/30 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Manage / Upgrade Structure
                    </button>
                  </div>
                )}
              </div>

              <p className="text-xs text-stone-500">
                To sell or butcher animals, walk over to Bjorn&apos;s Butcher Store.
              </p>
            </>
          )}

          {/* 4. BJORN'S BUTCHER STORE ONLY (Two-Column Landscape Modal) */}
          {isButcher && (
            <div className="grid grid-cols-1 min-[560px]:grid-cols-2 gap-4 items-start">
              {/* LEFT COLUMN: Sell Cuts/Goods, Pending Payouts & Buy Cuts/Pelts */}
              <div className="space-y-3 pb-3 min-[560px]:pb-0 min-[560px]:pr-4 border-b min-[560px]:border-b-0 min-[560px]:border-r border-white/10">
                <div className="space-y-2.5 pb-3 border-b border-white/10">
                  <div>
                    <div className="font-semibold text-sm text-[#f4ede1]">Sell Raw Meat, Plucked Poultry &amp; Hides</div>
                    <p className="text-[11px] text-stone-400 mt-0.5 tabular-nums leading-snug">
                      Meat {hud.inventory.meat} · Plucked {hud.inventory.pluckedChickens ?? 0} ({formatMoney(MARKET_PRICES.pluckedChickenSell ?? 38)} ea) · Hides {hud.inventory.hides} ({formatMoney(MARKET_PRICES.hideSell)} ea)
                    </p>
                    <p className="text-[10.5px] text-amber-200/80 mt-0.5 tabular-nums">
                      Meat tiers: Goat {MEAT_DEFS.goat.sellPrice}s &lt; Cow {MEAT_DEFS.cow.sellPrice}s &lt; Boar {MEAT_DEFS.boar.sellPrice}s &lt; Wolf {MEAT_DEFS.wolf.sellPrice}s &lt; Bear {MEAT_DEFS.bear.sellPrice}s
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      onClick={() => props.onSellButcherGoods(false)}
                      disabled={butcherGoodsSilver <= 0}
                      className={`px-3 py-1.5 rounded text-xs font-semibold tabular-nums whitespace-nowrap cursor-pointer ${
                        butcherGoodsSilver > 0 ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                      }`}
                    >
                      Instant · {formatMoney(Math.max(0, Math.round(butcherGoodsSilver * 0.8)))}
                    </button>
                    <button
                      onClick={() => props.onSellButcherGoods(true)}
                      disabled={butcherGoodsSilver <= 0}
                      className={`px-3 py-1.5 rounded text-xs font-semibold tabular-nums whitespace-nowrap cursor-pointer ${
                        butcherGoodsSilver > 0 ? 'bg-emerald-500 text-stone-950 hover:bg-emerald-400' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                      }`}
                    >
                      Consign · {formatMoney(butcherGoodsSilver)}
                    </button>
                    <span className="px-1.5 py-1 text-[10px] text-amber-300/80 whitespace-nowrap">
                      Cook at Campfire to Eat
                    </span>
                  </div>
                  {butcherConsignments.length > 0 && (
                    <div className="pt-2 border-t border-white/8 space-y-1">
                      <div className="text-[11px] font-semibold text-emerald-300">Pending Butcher Payouts</div>
                      {butcherConsignments.map((c) => (
                        <div key={c.id} className="flex justify-between text-xs text-stone-300 tabular-nums gap-2">
                          <span className="min-w-0 break-words">{c.label}</span>
                          <span className="inline-flex items-center gap-1.5 shrink-0 text-stone-300 whitespace-nowrap">
                            <SilverValueDisplay totalSilver={getConsignmentSilver(c)} size="xs" />
                            <span>· {c.daysLeft}d left</span>
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-semibold text-stone-300">Buy Cuts &amp; Pelts</div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => props.onBuyButcherItem('meat')}
                      disabled={totalPurseSilver < MARKET_PRICES.meatBuy}
                      className={`px-3 py-1.5 rounded text-xs font-semibold tabular-nums whitespace-nowrap cursor-pointer ${
                        totalPurseSilver >= MARKET_PRICES.meatBuy ? 'bg-white/12 text-stone-100 hover:bg-white/20' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                      }`}
                    >
                      Buy Meat · {formatMoney(MARKET_PRICES.meatBuy)}
                    </button>
                    <button
                      onClick={() => props.onBuyButcherItem('hide')}
                      disabled={totalPurseSilver < MARKET_PRICES.hideBuy}
                      className={`px-3 py-1.5 rounded text-xs font-semibold tabular-nums whitespace-nowrap cursor-pointer ${
                        totalPurseSilver >= MARKET_PRICES.hideBuy ? 'bg-white/12 text-stone-100 hover:bg-white/20' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                      }`}
                    >
                      Buy Hide · {formatMoney(MARKET_PRICES.hideBuy)}
                    </button>
                  </div>
                </div>
              </div>

              {/* RIGHT COLUMN: Live Animals List */}
              <div className="space-y-2">
                <div className="text-xs font-semibold text-stone-300 leading-snug">
                  Live Animals (Bring by Wagon or Rope Caravan)
                </div>
                {hud.livestock.length === 0 ? (
                  <p className="text-xs text-stone-400 py-3 leading-relaxed">
                    You have no animals right now. Visit Freya&apos;s Livestock Dealer to raise a herd.
                  </p>
                ) : (
                  <div className="divide-y divide-white/8 border-t border-b border-white/10">
                    {hud.livestock.map((item) => {
                      const def = LIVESTOCK_DEFS[item.species];
                      const trend = hud.animalMarket?.[item.species];
                      const baseSellSilver = item.stage === 'adult' ? def.sellAdultSilver : def.sellBabySilver;
                      const sellPriceSilver = getAnimalMarketPriceSilver(baseSellSilver, item.species, hud.animalMarket);
                      const growPct = item.stage === 'adult' ? 100 : Math.round(item.ageProgress * 100);
                      const inWagon = hud.wagonAnimalIds.includes(item.id);
                      const isLed = (hud.leadingAnimalIds ?? []).includes(item.id) || hud.leadingAnimalId === item.id;
                      const physicallyHere = (inWagon && hud.wagonNearButcher) || (isLed && hud.playerNearButcher);
                      const statusLabel = inWagon
                        ? hud.wagonNearButcher
                          ? 'In Wagon · Ready'
                          : 'In Wagon · Drive closer'
                        : isLed
                          ? hud.playerNearButcher
                            ? 'On Rope · Ready'
                            : 'On Rope · Walk closer'
                          : item.transit === 'at_dealer'
                            ? 'At Freya'
                            : 'At Pen';
                      const canButcher = physicallyHere && def.butcherMeat > 0 && totalPurseSilver >= 5;
                      return (
                        <div key={item.id} className="flex flex-wrap sm:flex-nowrap items-center justify-between py-3 gap-3">
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5 text-sm font-medium">
                              <span>
                                {item.stage === 'adult' ? def.name : def.babyName}{' '}
                                <span className={item.sex === 'male' ? 'text-sky-300' : 'text-pink-300'}>
                                  {item.sex === 'male' ? '♂' : '♀'}
                                </span>
                              </span>
                              <MarketTrendBadge entry={trend} />
                              <span className={`text-xs font-normal tabular-nums ${physicallyHere ? 'text-emerald-300' : 'text-stone-400'}`}>
                                {item.stage === 'adult' ? 'Adult' : `Growing ${growPct}%`} · Age {formatAnimalAge(item.ageDays)} · {statusLabel}
                              </span>
                            </div>
                          </div>
                          <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                            {!physicallyHere ? (
                              <span className="text-[11px] text-stone-400 px-2 py-1 rounded bg-white/5 border border-white/10">
                                {inWagon ? 'Drive wagon to Bjorn' : isLed ? 'Lead closer to Bjorn' : 'Load at Pen or lead here'}
                              </span>
                            ) : (
                              <>
                                {item.stage === 'adult' ? (
                                  <>
                                    {def.butcherMeat > 0 && (
                                      <button
                                        onClick={() => props.onButcherLivestock(item.id)}
                                        disabled={!canButcher}
                                        className={`px-2.5 py-1.5 rounded text-xs font-medium whitespace-nowrap cursor-pointer ${
                                          canButcher ? 'bg-red-500/85 text-white hover:bg-red-500' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                                        }`}
                                      >
                                        Butcher (5s)
                                      </button>
                                    )}
                                    <button
                                      onClick={() => props.onSellLivestock(item.id, false)}
                                      className="px-2.5 py-1.5 rounded bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-semibold tabular-nums whitespace-nowrap cursor-pointer"
                                    >
                                      Sell {formatMoney(Math.max(1, Math.round(sellPriceSilver * 0.8)))}
                                    </button>
                                    <button
                                      onClick={() => props.onSellLivestock(item.id, true)}
                                      className="px-2.5 py-1.5 rounded bg-emerald-500 hover:bg-emerald-400 text-stone-950 text-xs font-semibold tabular-nums whitespace-nowrap cursor-pointer"
                                    >
                                      Consign {formatMoney(sellPriceSilver)}
                                    </button>
                                  </>
                                ) : (
                                  <span className="text-[11px] text-amber-300/90 px-2 py-1 rounded bg-amber-500/10 border border-amber-400/25 whitespace-nowrap">
                                    Young · Raise to adult to sell
                                  </span>
                                )}
                              </>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 4B. GUNNAR'S HORSE & WAGON STABLE ONLY */}
          {isStable && (
            <>
              {!hud.horseStableBuilt && (
                <div className="flex items-center justify-between gap-4 pb-3 border-b border-white/10">
                  <div>
                    <div className="font-semibold text-sm text-amber-300">Build Homestead Horse Stable</div>
                    <p className="text-xs text-stone-400 mt-0.5">
                      4-stall timber stable on your land with manual feed &amp; water troughs.
                    </p>
                  </div>
                  <button
                    onClick={props.onBuildHorseStable}
                    disabled={hud.gold < HORSE_STABLE_BUILD_COST}
                    className={`px-3.5 py-2 rounded text-xs font-semibold tabular-nums whitespace-nowrap shrink-0 cursor-pointer ${
                      hud.gold >= HORSE_STABLE_BUILD_COST ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                    }`}
                  >
                    Build · {HORSE_STABLE_BUILD_COST}g
                  </button>
                </div>
              )}

              <div className="divide-y divide-white/8 border-t border-b border-white/10">
                {(() => {
                  const horseTrend = hud.animalMarket?.horse;
                  const workHorseSilver = getAnimalMarketPriceSilver(HORSE_PRICE_SILVER, 'horse', hud.animalMarket);
                  const oxTrend = hud.animalMarket?.ox;
                  const oxSilver = getAnimalMarketPriceSilver(OX_PRICE_SILVER, 'ox', hud.animalMarket);
                  const warTrend = hud.animalMarket?.warhorse;
                  const warHorseSilver = getAnimalMarketPriceSilver(WARHORSE_PRICE_SILVER, 'warhorse', hud.animalMarket);
                  const horseOnlyCount = hud.horses.filter((h) => h.tier !== 'ox').length;
                  const oxCount = hud.horses.filter((h) => h.tier === 'ox').length;
                  return (
                    <>
                      <div className="flex flex-wrap items-center justify-between py-3 gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5 text-sm font-medium">
                            <span>Working Horse</span>
                            <MarketTrendBadge entry={horseTrend} />
                            <span className="text-xs text-stone-400 tabular-nums">({horseOnlyCount}/{MAX_STABLE_HORSES})</span>
                          </div>
                          <p className="text-xs text-stone-400">
                            Supports 2 saddlebags · hitch to wagons · adult ♂ + ♀ breed foals!
                          </p>
                        </div>
                        {!hud.horseStableBuilt ? (
                          <span className="text-[11px] text-amber-300/90 font-semibold whitespace-nowrap">Build Stable First</span>
                        ) : horseOnlyCount >= MAX_STABLE_HORSES ? (
                          <span className="text-xs text-emerald-300 font-medium">Stable Full</span>
                        ) : (
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              onClick={() => props.onBuyHorse('work', 'male')}
                              disabled={totalPurseSilver < workHorseSilver}
                              className={`px-2.5 py-2 rounded text-xs font-semibold tabular-nums whitespace-nowrap cursor-pointer ${
                                totalPurseSilver >= workHorseSilver ? 'bg-sky-300 text-stone-950 hover:bg-sky-200' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                              }`}
                            >
                              ♂ {formatMoney(workHorseSilver)}
                            </button>
                            <button
                              onClick={() => props.onBuyHorse('work', 'female')}
                              disabled={totalPurseSilver < workHorseSilver}
                              className={`px-2.5 py-2 rounded text-xs font-semibold tabular-nums whitespace-nowrap cursor-pointer ${
                                totalPurseSilver >= workHorseSilver ? 'bg-rose-300 text-stone-950 hover:bg-rose-200' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                              }`}
                            >
                              ♀ {formatMoney(workHorseSilver)}
                            </button>
                          </div>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center justify-between py-3 gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5 text-sm font-medium text-emerald-200">
                            <span>Draft Ox</span>
                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/40 text-emerald-200">
                              -10% vs Horse
                            </span>
                            <MarketTrendBadge entry={oxTrend} />
                            <span className="text-xs text-stone-400 tabular-nums">({oxCount}/{MAX_OX_HITCH_SLOTS})</span>
                          </div>
                          <p className="text-xs text-stone-400">
                            Heavy horned draft beast · tied at your homestead Ox Hitch Pole (no stable needed)
                          </p>
                        </div>
                        {oxCount >= MAX_OX_HITCH_SLOTS ? (
                          <span className="text-xs text-emerald-300 font-medium">Hitch Pole Full</span>
                        ) : (
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              onClick={() => props.onBuyHorse('ox', 'male')}
                              disabled={totalPurseSilver < oxSilver}
                              className={`px-2.5 py-2 rounded text-xs font-semibold tabular-nums whitespace-nowrap cursor-pointer ${
                                totalPurseSilver >= oxSilver ? 'bg-emerald-300 text-stone-950 hover:bg-emerald-200' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                              }`}
                            >
                              ♂ {formatMoney(oxSilver)}
                            </button>
                            <button
                              onClick={() => props.onBuyHorse('ox', 'female')}
                              disabled={totalPurseSilver < oxSilver}
                              className={`px-2.5 py-2 rounded text-xs font-semibold tabular-nums whitespace-nowrap cursor-pointer ${
                                totalPurseSilver >= oxSilver ? 'bg-amber-300 text-stone-950 hover:bg-amber-200' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                              }`}
                            >
                              ♀ {formatMoney(oxSilver)}
                            </button>
                          </div>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center justify-between py-3 gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5 text-sm font-medium text-amber-200">
                            <span>Warhorse / Earl&apos;s Steed</span>
                            <MarketTrendBadge entry={warTrend} />
                          </div>
                          <p className="text-xs text-stone-400">
                            Larger, faster armored battle mount for raids &amp; nobles
                          </p>
                        </div>
                        {!hud.horseStableBuilt ? (
                          <span className="text-[11px] text-amber-300/90 font-semibold whitespace-nowrap">Build Stable First</span>
                        ) : horseOnlyCount >= MAX_STABLE_HORSES ? (
                          <span className="text-xs text-emerald-300 font-medium">Stable Full</span>
                        ) : (
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              onClick={() => props.onBuyHorse('war', 'male')}
                              disabled={totalPurseSilver < warHorseSilver}
                              className={`px-2.5 py-2 rounded text-xs font-semibold tabular-nums whitespace-nowrap cursor-pointer ${
                                totalPurseSilver >= warHorseSilver ? 'bg-sky-400 text-stone-950 hover:bg-sky-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                              }`}
                            >
                              ♂ {formatMoney(warHorseSilver)}
                            </button>
                            <button
                              onClick={() => props.onBuyHorse('war', 'female')}
                              disabled={totalPurseSilver < warHorseSilver}
                              className={`px-2.5 py-2 rounded text-xs font-semibold tabular-nums whitespace-nowrap cursor-pointer ${
                                totalPurseSilver >= warHorseSilver ? 'bg-rose-400 text-stone-950 hover:bg-rose-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                              }`}
                            >
                              ♀ {formatMoney(warHorseSilver)}
                            </button>
                          </div>
                        )}
                      </div>
                      {props.onBuyFoal && (() => {
                        const foalSilver = getAnimalMarketPriceSilver(FOAL_PRICE_SILVER, 'horse', hud.animalMarket);
                        const warFoalSilver = getAnimalMarketPriceSilver(WAR_FOAL_PRICE_SILVER, 'warhorse', hud.animalMarket);
                        return (
                          <>
                            <div className="flex flex-wrap items-center justify-between py-3 gap-3">
                              <div>
                                <div className="flex flex-wrap items-center gap-1.5 text-sm font-medium text-amber-100">
                                  <span>Horse Foal (Young)</span>
                                  <MarketTrendBadge entry={horseTrend} />
                                </div>
                                <p className="text-xs text-stone-400">
                                  Buy young to raise &amp; breed · sell grown adults for profit (+15% livestock prices)
                                </p>
                              </div>
                              {!hud.horseStableBuilt ? (
                                <span className="text-[11px] text-amber-300/90 font-semibold whitespace-nowrap">Build Stable First</span>
                              ) : horseOnlyCount >= MAX_STABLE_HORSES ? (
                                <span className="text-xs text-emerald-300 font-medium">Stable Full</span>
                              ) : (
                                <div className="flex items-center gap-1.5 shrink-0">
                                  <button
                                    onClick={() => props.onBuyFoal?.('work', 'male')}
                                    disabled={totalPurseSilver < foalSilver}
                                    className={`px-2.5 py-2 rounded text-xs font-semibold tabular-nums whitespace-nowrap cursor-pointer ${
                                      totalPurseSilver >= foalSilver ? 'bg-sky-200 text-stone-950 hover:bg-sky-100' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                                    }`}
                                  >
                                    ♂ {formatMoney(foalSilver)}
                                  </button>
                                  <button
                                    onClick={() => props.onBuyFoal?.('work', 'female')}
                                    disabled={totalPurseSilver < foalSilver}
                                    className={`px-2.5 py-2 rounded text-xs font-semibold tabular-nums whitespace-nowrap cursor-pointer ${
                                      totalPurseSilver >= foalSilver ? 'bg-rose-200 text-stone-950 hover:bg-rose-100' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                                    }`}
                                  >
                                    ♀ {formatMoney(foalSilver)}
                                  </button>
                                </div>
                              )}
                            </div>
                            <div className="flex flex-wrap items-center justify-between py-3 gap-3">
                              <div>
                                <div className="flex flex-wrap items-center gap-1.5 text-sm font-medium text-amber-200">
                                  <span>Warhorse Foal (Young)</span>
                                  <MarketTrendBadge entry={warTrend} />
                                </div>
                                <p className="text-xs text-stone-400">
                                  Raise into a prized battle mount · adults sell at Gunnar&apos;s stable
                                </p>
                              </div>
                              {!hud.horseStableBuilt ? (
                                <span className="text-[11px] text-amber-300/90 font-semibold whitespace-nowrap">Build Stable First</span>
                              ) : horseOnlyCount >= MAX_STABLE_HORSES ? (
                                <span className="text-xs text-emerald-300 font-medium">Stable Full</span>
                              ) : (
                                <div className="flex items-center gap-1.5 shrink-0">
                                  <button
                                    onClick={() => props.onBuyFoal?.('war', 'male')}
                                    disabled={totalPurseSilver < warFoalSilver}
                                    className={`px-2.5 py-2 rounded text-xs font-semibold tabular-nums whitespace-nowrap cursor-pointer ${
                                      totalPurseSilver >= warFoalSilver ? 'bg-sky-300 text-stone-950 hover:bg-sky-200' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                                    }`}
                                  >
                                    ♂ {formatMoney(warFoalSilver)}
                                  </button>
                                  <button
                                    onClick={() => props.onBuyFoal?.('war', 'female')}
                                    disabled={totalPurseSilver < warFoalSilver}
                                    className={`px-2.5 py-2 rounded text-xs font-semibold tabular-nums whitespace-nowrap cursor-pointer ${
                                      totalPurseSilver >= warFoalSilver ? 'bg-rose-300 text-stone-950 hover:bg-rose-200' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                                    }`}
                                  >
                                    ♀ {formatMoney(warFoalSilver)}
                                  </button>
                                </div>
                              )}
                            </div>
                          </>
                        );
                      })()}
                    </>
                  );
                })()}

                {hud.horses.length > 0 && (() => {
                  const hitchedIds = hud.hitchedHorseIds?.length
                    ? hud.hitchedHorseIds
                    : hud.hitchedHorseId
                      ? [hud.hitchedHorseId]
                      : [];
                  const teamFull = hitchedIds.length >= MAX_HITCHED_HORSES;
                  return (
                    <div className="py-2.5 space-y-2">
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold text-stone-300">
                        <span>Your Horses</span>
                        {hud.wagonTier > 0 && (
                          <span className="text-[11px] text-amber-300 tabular-nums">
                            Wagon Team {hitchedIds.length}/{MAX_HITCHED_HORSES}
                          </span>
                        )}
                      </div>
                      {hud.horses.map((h) => {
                        const isHitched = hitchedIds.includes(h.id);
                        const isFoal = h.stage === 'foal';
                        const isMale = (h.sex ?? 'male') === 'male';
                        const waterPct = Math.round(h.water);
                        const feedPct = Math.round(h.feed);
                        const growPct = Math.round((h.ageProgress ?? 0) * 100);
                        const coatHex = `#${h.coatColor.toString(16).padStart(6, '0')}`;
                        return (
                          <div
                            key={h.id}
                            className="flex flex-wrap items-center justify-between gap-2 rounded bg-white/5 px-2.5 py-2"
                          >
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-stone-100">
                                <span className="w-2.5 h-2.5 rounded-full inline-block border border-white/25" style={{ backgroundColor: coatHex }} />
                                <span>{h.name}</span>
                                <span className={`text-[10.5px] font-medium ${h.tier === 'ox' ? 'text-emerald-300' : h.tier === 'war' ? 'text-amber-300' : isMale ? 'text-sky-300' : 'text-rose-300'}`}>
                                  {h.tier === 'ox'
                                    ? isMale ? '♂ Ox' : '♀ Ox'
                                    : h.tier === 'war'
                                      ? isMale ? '♂ Warhorse' : '♀ Warhorse'
                                      : isMale ? '♂ Stallion' : '♀ Mare'}
                                </span>
                                {h.tier === 'ox' && (
                                  <span className="text-[10px] text-emerald-300/90 font-medium">· Hitch Pole</span>
                                )}
                                {isFoal && (
                                  <span className="text-[10px] text-amber-300 font-medium tabular-nums">
                                    · Foal {growPct}%
                                  </span>
                                )}
                                {isHitched && <span className="text-[10px] text-amber-300 font-medium">· Hitched</span>}
                              </div>
                              <div className="text-[10.5px] text-stone-400 tabular-nums mt-0.5">
                                Water {waterPct}% · Feed {feedPct}% · Age {formatAnimalAge(h.ageDays)}
                              </div>
                            </div>
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => props.onWaterHorse(h.id)}
                                className="px-2 py-1 rounded text-[11px] font-medium bg-sky-500/20 text-sky-200 hover:bg-sky-500/35 cursor-pointer"
                              >
                                Water
                              </button>
                              <button
                                onClick={() => props.onFeedHorse(h.id)}
                                className="px-2 py-1 rounded text-[11px] font-medium bg-amber-500/20 text-amber-200 hover:bg-amber-500/35 cursor-pointer"
                              >
                                Feed
                              </button>
                              {hud.wagonTier > 0 && !isFoal && (
                                isHitched ? (
                                  <button
                                    onClick={() => props.onUnhitchHorse(h.id)}
                                    className="px-2 py-1 rounded text-[11px] font-semibold bg-rose-500/80 text-white hover:bg-rose-400 cursor-pointer"
                                  >
                                    Unhitch
                                  </button>
                                ) : (
                                  <button
                                    onClick={() => props.onHitchHorse(h.id)}
                                    disabled={teamFull}
                                    className={`px-2 py-1 rounded text-[11px] font-semibold cursor-pointer ${
                                      teamFull
                                        ? 'bg-white/5 text-stone-500 cursor-not-allowed'
                                        : 'bg-emerald-400 text-stone-950 hover:bg-emerald-300'
                                    }`}
                                  >
                                    {teamFull ? 'Max 4' : 'Hitch'}
                                  </button>
                                )
                              )}
                              {props.onSellHorse && (
                                isFoal ? (
                                  <span className="text-[10.5px] text-amber-300/85 px-2 py-1 rounded bg-amber-500/10 border border-amber-400/20">
                                    Foal
                                  </span>
                                ) : (
                                  <button
                                    onClick={() => props.onSellHorse?.(h.id)}
                                    disabled={isHitched}
                                    className={`px-2 py-1 rounded text-[11px] font-semibold tabular-nums cursor-pointer ${
                                      isHitched
                                        ? 'bg-white/5 text-stone-500 cursor-not-allowed'
                                        : 'bg-amber-400 text-stone-950 hover:bg-amber-300'
                                    }`}
                                  >
                                    Sell {formatMoney(
                                      getAnimalMarketPriceSilver(
                                        h.tier === 'war' ? WARHORSE_SELL_ADULT_SILVER : h.tier === 'ox' ? OX_SELL_ADULT_SILVER : HORSE_SELL_ADULT_SILVER,
                                        h.tier === 'war' ? 'warhorse' : h.tier === 'ox' ? 'ox' : 'horse',
                                        hud.animalMarket,
                                      ),
                                    )}
                                  </button>
                                )
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  );
                })()}

                {([1, 2] as const).map((tier) => {
                  const def = WAGON_TIERS[tier];
                  const ownedList = hud.ownedWagons ?? (hud.wagonTier > 0 ? [hud.wagonTier as 1 | 2] : []);
                  const owned = ownedList.includes(tier);
                  const canBuy = (hud.horses.length > 0 || hud.hasHorse) && !owned && hud.gold >= def.cost;
                  return (
                    <div key={tier} className="flex items-center justify-between py-3 gap-3">
                      <div>
                        <div className="text-sm font-medium">{def.name}</div>
                        <p className="text-xs text-stone-400">{def.description}</p>
                      </div>
                      {owned ? (
                        <span className="text-xs text-emerald-300 font-medium">Owned</span>
                      ) : (
                        <button
                          onClick={() => props.onBuyWagon(tier)}
                          disabled={!canBuy}
                          className={`px-3.5 py-2 rounded text-xs font-semibold tabular-nums whitespace-nowrap cursor-pointer ${
                            canBuy ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          Buy · {def.cost}g
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-300 tabular-nums">
                  <span className="font-semibold">
                    Livestock Transport · Wagon ({hud.wagonAnimalIds.length}/{wagonSlots}) · Rope ({(hud.leadingAnimalIds ?? []).length})
                  </span>
                  {!hud.wagonNearPen && wagonSlots > 0 && (
                    <span className="text-[11px] text-amber-300">Park wagon near Pen to load/unload</span>
                  )}
                </div>
                <div className="divide-y divide-white/8 border-t border-b border-white/10">
                  {hud.livestock.map((item) => {
                    const def = LIVESTOCK_DEFS[item.species];
                    const inWagon = hud.wagonAnimalIds.includes(item.id);
                    const isLed = (hud.leadingAnimalIds ?? []).includes(item.id) || hud.leadingAnimalId === item.id;
                    const canLeadToggle = isLed ? hud.playerNearPen : hud.playerNearPen || item.transit === 'at_dealer' || inWagon;
                    const canWagonToggle = inWagon ? hud.wagonNearPen : hud.wagonNearPen || (item.transit === 'at_dealer' && hud.wagonNearDealer) || isLed;
                    return (
                      <div key={item.id} className="flex items-center justify-between py-2.5 gap-3">
                        <div className="min-w-0">
                          <span className="text-sm">
                            {item.stage === 'adult' ? def.name : def.babyName} ({item.sex === 'male' ? '♂' : '♀'})
                          </span>
                          <span className="ml-2 text-[11px] text-stone-400">
                            {inWagon ? 'In Wagon' : isLed ? 'On Rope' : item.transit === 'at_dealer' ? 'At Freya' : 'At Pen'}
                          </span>
                        </div>
                        <div className="flex gap-1.5 shrink-0">
                          <button
                            onClick={() => props.onToggleLeadAnimal(item.id)}
                            disabled={!canLeadToggle}
                            className={`px-2.5 py-1.5 rounded text-xs font-medium ${
                              !canLeadToggle
                                ? 'bg-white/5 text-stone-500 cursor-not-allowed'
                                : isLed
                                  ? 'bg-amber-400 text-stone-950 cursor-pointer'
                                  : 'bg-white/12 text-stone-100 hover:bg-white/20 cursor-pointer'
                            }`}
                          >
                            {isLed ? 'Release' : 'Tie Rope'}
                          </button>
                          {wagonSlots > 0 && (
                            <button
                              onClick={() => props.onToggleWagonAnimal(item.id)}
                              disabled={!canWagonToggle}
                              className={`px-2.5 py-1.5 rounded text-xs font-semibold ${
                                !canWagonToggle
                                  ? 'bg-white/5 text-stone-500 cursor-not-allowed'
                                  : inWagon
                                    ? 'bg-emerald-400 text-stone-950 cursor-pointer'
                                    : 'bg-sky-500/80 text-stone-950 hover:bg-sky-400 cursor-pointer'
                              }`}
                            >
                              {inWagon ? 'Unload' : 'Load'}
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          {/* 4B. HOMESTEAD ANIMAL PEN (LOAD WAGON / TIE ROPE CARAVAN / UNLOAD) */}
          {isPen && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
                <div className="grid grid-cols-3 gap-5 text-xs">
                  <div>
                    <div className="text-stone-400">Herd Size</div>
                    <div className="text-sm font-semibold mt-0.5 tabular-nums">
                      {hud.livestock.filter((a) => a.species !== 'dog').length}/{hud.penMaxAnimals}
                    </div>
                  </div>
                  <div>
                    <div className="text-stone-400">Water</div>
                    <div className={`text-sm font-semibold mt-0.5 tabular-nums ${hud.penWater <= 15 ? 'text-red-300' : 'text-sky-200'}`}>
                      {hud.penWater}/{hud.penBarrelMax}%
                    </div>
                  </div>
                  <div>
                    <div className="text-stone-400">Feed</div>
                    <div className={`text-sm font-semibold mt-0.5 tabular-nums ${hud.penFeed <= 15 ? 'text-red-300' : 'text-amber-200'}`}>
                      {hud.penFeed}/{hud.penBarrelMax}%
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {hud.animalsToUnloadCount > 0 && props.onUnloadAnimalsAtPen && (
                    <button
                      onClick={() => props.onUnloadAnimalsAtPen?.()}
                      className="px-3.5 py-2 rounded text-xs font-semibold bg-emerald-400 hover:bg-emerald-300 text-stone-950 cursor-pointer"
                    >
                      Unload Delivered ({hud.animalsToUnloadCount})
                    </button>
                  )}
                  {props.onUpgradePen && hud.penTier < 4 && (
                    <button
                      onClick={() => setManageStructure('pen')}
                      className="px-3 py-2 rounded text-xs font-semibold bg-white/10 hover:bg-white/20 text-amber-200 border border-amber-400/30 cursor-pointer"
                    >
                      Upgrade Pen
                    </button>
                  )}
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-300">
                  <span className="font-semibold">
                    Load onto Wagon ({hud.wagonAnimalIds.length}/{wagonSlots}) or Tie on Rope ({(hud.leadingAnimalIds ?? []).length} chained)
                  </span>
                  <span className="text-[11px] text-amber-300">
                    {wagonSlots > 0 && !hud.wagonNearPen
                      ? 'Park your wagon by the pen to load animals'
                      : 'Take them to Bjorn’s Butcher at the harbor to sell'}
                  </span>
                </div>
                {hud.livestock.length === 0 ? (
                  <p className="text-xs text-stone-400 py-4">
                    Your pen is empty. Visit Freya&apos;s Livestock Dealer at the harbor to buy animals and lead or haul them here.
                  </p>
                ) : (
                  <div className="divide-y divide-white/8 border-t border-b border-white/10">
                    {hud.livestock.map((item) => {
                      const def = LIVESTOCK_DEFS[item.species];
                      const inWagon = hud.wagonAnimalIds.includes(item.id);
                      const isLed = (hud.leadingAnimalIds ?? []).includes(item.id) || hud.leadingAnimalId === item.id;
                      const growPct = item.stage === 'adult' ? 100 : Math.round(item.ageProgress * 100);
                      const canLoad = inWagon ? hud.wagonNearPen : hud.wagonNearPen && hud.wagonAnimalIds.length < wagonSlots;
                      return (
                        <div key={item.id} className="flex flex-wrap sm:flex-nowrap items-center justify-between py-2.5 gap-3">
                          <div className="min-w-0">
                            <div className="text-sm font-medium">
                              {item.stage === 'adult' ? def.name : def.babyName}{' '}
                              <span className={item.sex === 'male' ? 'text-sky-300' : 'text-pink-300'}>
                                {item.sex === 'male' ? '♂' : '♀'}
                              </span>
                            </div>
                            <div className="text-xs text-stone-400 tabular-nums">
                              {item.stage === 'adult' ? 'Adult' : `Growing ${growPct}%`} · Age {formatAnimalAge(item.ageDays)} ·{' '}
                              {inWagon ? 'Loaded in Wagon' : isLed ? 'Tied on Rope' : 'In Pen'}
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              onClick={() => props.onToggleLeadAnimal(item.id)}
                              className={`px-2.5 py-1.5 rounded text-xs font-medium cursor-pointer ${
                                isLed ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/12 text-stone-100 hover:bg-white/20'
                              }`}
                            >
                              {isLed ? 'Release' : 'Tie Rope'}
                            </button>
                            {wagonSlots > 0 && (
                              <button
                                onClick={() => props.onToggleWagonAnimal(item.id)}
                                disabled={!canLoad}
                                className={`px-2.5 py-1.5 rounded text-xs font-semibold ${
                                  !canLoad
                                    ? 'bg-white/5 text-stone-500 cursor-not-allowed'
                                    : inWagon
                                      ? 'bg-emerald-400 text-stone-950 hover:bg-emerald-300 cursor-pointer'
                                      : 'bg-sky-500/80 text-stone-950 hover:bg-sky-400 cursor-pointer'
                                }`}
                              >
                                {inWagon ? 'Unload' : 'Load Wagon'}
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </>
          )}

          {/* 4B2. HOMESTEAD DOG KENNEL (4 CAGES) */}
          {isKennel && (() => {
            const dogs = hud.livestock.filter((a) => a.species === 'dog');
            const sleepingSet = new Set(hud.dogSleepingIds ?? []);
            const rawMeat = hud.inventory.meat ?? 0;
            const fishCount = hud.inventory.fish ?? 0;
            const eggCount = hud.inventory.eggs ?? 0;
            const dogBuySilver = getAnimalMarketPriceSilver(LIVESTOCK_DEFS.dog.buySilver, 'dog', hud.animalMarket);
            return (
              <div className="space-y-4">
                {!hud.kennelBuilt ? (
                  <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/10">
                    <div>
                      <div className="font-semibold text-sm text-amber-300">Build 4-Cage Dog Kennel</div>
                      <p className="text-xs text-stone-400 mt-0.5">
                        Houses up to {KENNEL_MAX_DOGS} guard dogs. Dogs roam the farm by day and enter their cages to sleep at night.
                      </p>
                    </div>
                    <button
                      onClick={() => props.onBuildKennel?.()}
                      disabled={hud.gold < KENNEL_BUILD_COST}
                      className={`px-4 py-2 rounded text-xs font-semibold tabular-nums cursor-pointer whitespace-nowrap ${
                        hud.gold >= KENNEL_BUILD_COST
                          ? 'bg-amber-400 text-stone-950 hover:bg-amber-300'
                          : 'bg-white/5 text-stone-500 cursor-not-allowed'
                      }`}
                    >
                      Build · {KENNEL_BUILD_COST}g
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10 text-xs tabular-nums">
                      <div>
                        <span className="text-stone-400">Kennel Cages: </span>
                        <strong className="text-amber-300">{dogs.length} / {KENNEL_MAX_DOGS}</strong>
                        <span className="text-stone-500 mx-2">·</span>
                        <span className="text-stone-400">Diet Stock: </span>
                        <strong className="text-stone-200">{rawMeat} Raw Meat · {fishCount} Fish · {eggCount} Eggs</strong>
                      </div>
                      {dogs.length < KENNEL_MAX_DOGS && (
                        <button
                          type="button"
                          onClick={() => props.onBuyLivestock('dog', Math.random() < 0.5 ? 'male' : 'female')}
                          disabled={totalPurseSilver < dogBuySilver}
                          className={`px-3 py-1.5 rounded text-xs font-bold cursor-pointer whitespace-nowrap ${
                            totalPurseSilver >= dogBuySilver
                              ? 'bg-emerald-400 hover:bg-emerald-300 text-stone-950'
                              : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          Adopt Dog · {formatMoney(dogBuySilver)}
                        </button>
                      )}
                    </div>

                    {dogs.length === 0 ? (
                      <p className="text-xs text-stone-400 py-4">
                        Your 4 cages are empty. Adopt a dog above or at Freya&apos;s Livestock Dealer.
                      </p>
                    ) : (
                      <div className="space-y-2">
                        {dogs.map((dog, idx) => {
                          const sleeping = sleepingSet.has(dog.id);
                          const growPct = dog.stage === 'adult' ? 100 : Math.round(dog.ageProgress * 100);
                          return (
                            <div
                              key={dog.id}
                              className="p-3 rounded border border-white/10 flex flex-wrap items-center justify-between gap-2.5"
                              style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)' }}
                            >
                              <div>
                                <div className="flex items-center gap-2 text-sm font-semibold">
                                  <span>Cage #{idx + 1} · {dog.stage === 'adult' ? 'Guard Dog' : 'Puppy'}</span>
                                  <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold uppercase ${
                                    sleeping
                                      ? 'bg-indigo-500/20 text-indigo-200 border border-indigo-400/40'
                                      : 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/40'
                                  }`}>
                                    {sleeping ? 'Sleeping' : 'Roaming Farm'}
                                  </span>
                                </div>
                                <div className="text-[11px] text-stone-400 mt-0.5 tabular-nums">
                                  Hunger {Math.round(dog.hunger ?? 60)}% · Growth {growPct}% · Power {Math.round((dog.fedPower ?? 0) * 100)}%
                                </div>
                              </div>
                              <div className="flex flex-wrap gap-1.5">
                                {([
                                  ['raw_meat', 'Raw Meat'],
                                  ['cooked_meat', 'Cooked'],
                                  ['fish', 'Fish'],
                                  ['egg', 'Egg'],
                                ] as const).map(([pref, label]) => (
                                  <button
                                    key={pref}
                                    type="button"
                                    onClick={() => props.onFeedDog?.(dog.id, pref)}
                                    className="px-2 py-1 rounded bg-white/10 hover:bg-amber-400 hover:text-stone-950 text-[11px] font-semibold cursor-pointer transition-colors"
                                  >
                                    Feed {label}
                                  </button>
                                ))}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </>
                )}
              </div>
            );
          })()}

          {/* 4C. HOMESTEAD CHICKEN COOP ONLY */}
          {isCoop && (
            <>
              {!hud.coopBuilt ? (
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/10">
                  <div>
                    <div className="font-semibold text-sm text-amber-300">Build Chicken Coop</div>
                    <p className="text-xs text-stone-400 mt-0.5">Raise Chickens &amp; Turkeys for eggs and hatching chicks.</p>
                  </div>
                  <button
                    onClick={props.onBuildCoop}
                    disabled={hud.gold < COOP_BUILD_COST}
                    className={`px-4 py-2 rounded text-xs font-semibold tabular-nums cursor-pointer ${
                      hud.gold >= COOP_BUILD_COST ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                    }`}
                  >
                    Build · {COOP_BUILD_COST}g
                  </button>
                </div>
              ) : (
                <>
                  <div className="space-y-3 pb-4 border-b border-white/10">
                    <div className="grid grid-cols-3 gap-4 text-xs tabular-nums">
                      <div>
                        <div className="text-stone-400">Birds · T{hud.coopTier} {COOP_UPGRADES[hud.coopTier].name}</div>
                        <div className="text-sm font-semibold mt-0.5">{hud.coopBirds.length}/{hud.coopMaxBirds}</div>
                      </div>
                      <div>
                        <div className="text-stone-400">Water / Feed Barrels</div>
                        <div className="text-sm font-semibold mt-0.5 text-sky-200">
                          {hud.coopWater}/{hud.coopBarrelMax}% · {hud.coopFeed}/{hud.coopBarrelMax}%
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-stone-400">Nest Eggs</div>
                          <div className="text-sm font-semibold mt-0.5 text-amber-300">{hud.coopEggs}/{hud.coopMaxEggs}</div>
                        </div>
                        <button
                          onClick={props.onCollectCoopEggs}
                          disabled={hud.coopEggs <= 0}
                          className={`px-2.5 py-1.5 rounded text-xs font-semibold cursor-pointer ${
                            hud.coopEggs > 0 ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          Gather
                        </button>
                      </div>
                    </div>
                    {props.onGiveStaffFund && (
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/8 text-xs">
                        <div className="min-w-0">
                          <span className="font-semibold text-amber-200">Worker Feed Fund:</span>{' '}
                          <span className="text-emerald-300 font-bold tabular-nums">{formatMoney(hud.staffFundSilver)}</span>
                          <span className="text-stone-400 ml-1.5 text-[11px]">(Give money for hired help to buy feed)</span>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          {[5, 20].map((amt) => (
                            <button
                              key={amt}
                              type="button"
                              onClick={() => props.onGiveStaffFund?.(amt)}
                              disabled={hud.gold < amt}
                              className={`px-2.5 py-1 rounded text-[11px] font-bold tabular-nums cursor-pointer ${
                                hud.gold >= amt ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                              }`}
                            >
                              +{amt}g
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                    {/* Straw Egg Basket beside the coop */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-white/8 text-xs">
                      <div className="min-w-0">
                        <div className="font-semibold text-amber-200 tabular-nums">
                          Straw Egg Basket {hud.eggBasketBuilt ? `· ${hud.eggBasketCount}/${BASKET_MAX_ITEMS} eggs` : '· Not Placed'}
                        </div>
                        <p className="text-[11px] text-stone-400">
                          Hired help collects eggs and places them in this straw basket (max {BASKET_MAX_ITEMS}).
                        </p>
                      </div>
                      {hud.eggBasketBuilt ? (
                        <button
                          type="button"
                          onClick={props.onCollectEggBasket}
                          disabled={hud.eggBasketCount <= 0}
                          className={`px-3 py-1.5 rounded text-xs font-bold cursor-pointer whitespace-nowrap ${
                            hud.eggBasketCount > 0 ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          Collect ({hud.eggBasketCount})
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={props.onBuyEggBasket}
                          disabled={hud.gold < EGG_BASKET_COST}
                          className={`px-3 py-1.5 rounded text-xs font-bold tabular-nums cursor-pointer whitespace-nowrap ${
                            hud.gold >= EGG_BASKET_COST ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          Buy · {EGG_BASKET_COST}g
                        </button>
                      )}
                    </div>
                    {props.onUpgradeCoop && (
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-white/8 text-xs">
                        <div className="min-w-0">
                          <div className="font-semibold text-stone-200">
                            Chicken Coop Structure · Tier {hud.coopTier}
                          </div>
                          <p className="text-[11px] text-stone-400 tabular-nums">
                            Capacity {hud.coopMaxBirds} birds · Max {hud.coopMaxEggs} eggs · Barrels {hud.coopBarrelMax}%
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setManageStructure('coop')}
                          className="px-3 py-1.5 rounded text-xs font-semibold bg-white/10 hover:bg-white/20 text-amber-200 border border-amber-400/30 whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Manage / Upgrade Structure
                        </button>
                      </div>
                    )}
                  </div>
                  <div className="divide-y divide-white/8 border-b border-white/10">
                    {(['chicken', 'turkey'] as BirdSpecies[]).map((sp) => {
                      const def = BIRD_DEFS[sp];
                      const trend = hud.animalMarket?.[sp];
                      const buySilver = getAnimalMarketPriceSilver(def.buySilver, sp, hud.animalMarket);
                      const adultSilver = getAnimalMarketPriceSilver(def.sellAdultSilver, sp, hud.animalMarket);
                      const can = hud.coopBirds.length < hud.coopMaxBirds && totalPurseSilver >= buySilver;
                      return (
                        <div key={sp} className="flex items-center justify-between py-3 gap-3">
                          <div>
                            <div className="flex flex-wrap items-center gap-1.5 text-sm font-medium">
                              <span>{def.babyName} · {formatMoney(buySilver)}</span>
                              <MarketTrendBadge entry={trend} />
                            </div>
                            <p className="text-xs text-stone-400">{def.description} · Adult {formatMoney(adultSilver)}</p>
                          </div>
                          <div className="flex gap-1.5">
                            <button
                              onClick={() => props.onBuyCoopBird(sp, 'male')}
                              disabled={!can}
                              className={`px-3 py-1.5 rounded text-xs font-semibold cursor-pointer ${
                                can ? 'bg-sky-400 text-stone-950' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                              }`}
                            >
                              Buy ♂
                            </button>
                            <button
                              onClick={() => props.onBuyCoopBird(sp, 'female')}
                              disabled={!can}
                              className={`px-3 py-1.5 rounded text-xs font-semibold cursor-pointer ${
                                can ? 'bg-emerald-400 text-stone-950' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                              }`}
                            >
                              Buy ♀
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  {hud.coopBirds.length > 0 && (
                    <div className="space-y-1.5">
                      <div className="text-xs font-semibold text-stone-300">Your Flock</div>
                      <div className="divide-y divide-white/8 border-t border-b border-white/10">
                        {hud.coopBirds.map((b) => {
                          const def = BIRD_DEFS[b.species];
                          const trend = hud.animalMarket?.[b.species];
                          const baseSilver = b.stage === 'adult' ? def.sellAdultSilver : def.sellBabySilver;
                          const marketSilver = getAnimalMarketPriceSilver(baseSilver, b.species, hud.animalMarket);
                          const sellSilver = Math.max(1, Math.round(marketSilver * 0.8));
                          return (
                            <div key={b.id} className="flex items-center justify-between py-2 text-xs tabular-nums gap-2">
                              <span className="flex flex-wrap items-center gap-1.5">
                                <span>
                                  {b.stage === 'adult' ? def.name : def.babyName} {b.sex === 'male' ? '♂' : '♀'} ·{' '}
                                  {b.stage === 'adult' ? 'Adult' : `${Math.round(b.ageProgress * 100)}%`} · {formatAnimalAge(b.ageDays)}
                                </span>
                                <MarketTrendBadge entry={trend} />
                              </span>
                              <div className="flex items-center gap-1.5 shrink-0">
                                {b.stage === 'adult' ? (
                                  <>
                                    {props.onPluckCoopBird && (
                                      <button
                                        onClick={() => props.onPluckCoopBird?.(b.id)}
                                        className="px-2.5 py-1 rounded bg-orange-500/85 hover:bg-orange-400 text-stone-950 font-semibold cursor-pointer"
                                      >
                                        Pluck (+{b.species === 'turkey' ? 2 : 1})
                                      </button>
                                    )}
                                    <button
                                      onClick={() => props.onSellCoopBird(b.id)}
                                      className="px-2.5 py-1 rounded bg-white/12 hover:bg-white/20 text-stone-100 cursor-pointer"
                                    >
                                      Sell {formatMoney(sellSilver)}
                                    </button>
                                  </>
                                ) : (
                                  <span className="text-[11px] text-amber-300/90 px-2 py-1 rounded bg-amber-500/10 border border-amber-400/25">
                                    Young · Grow to sell
                                  </span>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </>
              )}
            </>
          )}

          {/* 4D. OWNABLE 30,000g MEAD HALL TAVERN, UPSTAIRS INN & STAFF */}
          {isTavern && (
            <>
              {!hud.ownsTavern ? (
                <div className="space-y-4 py-4">
                  <div>
                    <h3 className="font-display text-lg text-amber-300">Buy the Mead Hall Tavern</h3>
                    <p className="text-sm text-stone-300 mt-1 leading-relaxed">
                      Turn your farm harvests, meat, eggs, and fjord fish into steady endgame wealth. Visiting boat travelers and evening villagers automatically buy stocked Ale ({TAVERN_PRICES.aleSell}g) and Meals ({TAVERN_PRICES.foodSell}g).
                    </p>
                  </div>
                  <button
                    onClick={props.onBuyTavern}
                    disabled={hud.gold < TAVERN_BUY_COST}
                    className={`w-full py-3 rounded text-sm font-bold tabular-nums cursor-pointer ${
                      hud.gold >= TAVERN_BUY_COST ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                    }`}
                  >
                    Purchase Tavern · {TAVERN_BUY_COST.toLocaleString()}g
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Tavern Sub-Tabs */}
                  <div className="flex gap-1.5 pb-2 border-b border-white/10">
                    {(
                      [
                        ['bar', 'Bar & Storage'],
                        ['inn', `Upstairs Inn${hud.tavernInnBuilt ? ' (4)' : ''}`],
                        ['staff', `Staff & Payroll${hud.employees.length > 0 ? ` (${hud.employees.length})` : ''}`],
                      ] as const
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        onClick={() => setTavernSection(id)}
                        className={`px-3 py-1.5 rounded text-xs font-semibold cursor-pointer whitespace-nowrap ${
                          tavernSection === id
                            ? 'bg-amber-400 text-stone-950'
                            : 'bg-white/5 text-stone-300 hover:bg-white/10'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  {/* SUB-TAB 1: BAR & UPGRADABLE STORAGE */}
                  {tavernSection === 'bar' && (
                    <>
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
                        <div className="text-xs space-y-0.5 tabular-nums">
                          <div className="text-stone-400">Tavern &amp; Inn Till Ready</div>
                          <div className="text-lg font-bold text-amber-300">{formatMoney(Math.round(hud.tavernGoldBank * SILVER_PER_GOLD))}</div>
                          <div className="text-stone-400">
                            {hud.tavernTotalServed} guests served · {hud.visitorBoatHere ? 'Boat visitors in town!' : 'Regular village trade'}
                          </div>
                        </div>
                        <button
                          onClick={props.onCollectTavernGold}
                          disabled={hud.tavernGoldBank <= 0}
                          className={`px-4 py-2.5 rounded text-xs font-bold cursor-pointer ${
                            hud.tavernGoldBank > 0 ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          Collect Till
                        </button>
                      </div>

                      <div className="divide-y divide-white/8 border-b border-white/10">
                        <div className="flex flex-wrap items-center justify-between py-3 gap-3">
                          <div>
                            <div className="text-sm font-medium tabular-nums">Ale Kegs · {hud.tavernAle}/{hud.tavernMaxStock}</div>
                            <p className="text-xs text-stone-400">Sells for {formatMoney(TAVERN_PRICES.aleSell)} per mug</p>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={props.onBrewTavernAle}
                              className="px-3 py-1.5 rounded bg-emerald-500 hover:bg-emerald-400 text-stone-950 text-xs font-semibold cursor-pointer"
                            >
                              Brew (+3 · 2 Grain)
                            </button>
                            <button
                              onClick={() => props.onStockTavern('ale', 4)}
                              disabled={totalPurseSilver < TAVERN_PRICES.aleBuy * 4 || hud.tavernAle >= hud.tavernMaxStock}
                              className={`px-3 py-1.5 rounded text-xs font-semibold tabular-nums cursor-pointer ${
                                totalPurseSilver >= TAVERN_PRICES.aleBuy * 4 && hud.tavernAle < hud.tavernMaxStock
                                  ? 'bg-amber-400 text-stone-950 hover:bg-amber-300'
                                  : 'bg-white/5 text-stone-500 cursor-not-allowed'
                              }`}
                            >
                              Buy ×4 · {formatMoney(TAVERN_PRICES.aleBuy * 4)}
                            </button>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between py-3 gap-3">
                          <div>
                            <div className="text-sm font-medium tabular-nums">Warm Meals · {hud.tavernFood}/{hud.tavernMaxStock}</div>
                            <p className="text-xs text-stone-400">Sells for {formatMoney(TAVERN_PRICES.foodSell)} per plate</p>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={props.onCookTavernFood}
                              className="px-3 py-1.5 rounded bg-emerald-500 hover:bg-emerald-400 text-stone-950 text-xs font-semibold cursor-pointer"
                            >
                              Cook (+3 · Meat/Fish/Eggs)
                            </button>
                            <button
                              onClick={() => props.onStockTavern('food', 4)}
                              disabled={totalPurseSilver < TAVERN_PRICES.foodBuy * 4 || hud.tavernFood >= hud.tavernMaxStock}
                              className={`px-3 py-1.5 rounded text-xs font-semibold tabular-nums cursor-pointer ${
                                totalPurseSilver >= TAVERN_PRICES.foodBuy * 4 && hud.tavernFood < hud.tavernMaxStock
                                  ? 'bg-amber-400 text-stone-950 hover:bg-amber-300'
                                  : 'bg-white/5 text-stone-500 cursor-not-allowed'
                              }`}
                            >
                              Buy ×4 · {formatMoney(TAVERN_PRICES.foodBuy * 4)}
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Tiered Storage Upgrade (100 -> 250 -> 500 -> 1,000) */}
                      {(() => {
                        const cur = TAVERN_STORAGE_TIERS[Math.min(TAVERN_STORAGE_TIERS.length - 1, hud.tavernStorageTier ?? 0)];
                        const next = TAVERN_STORAGE_TIERS[(hud.tavernStorageTier ?? 0) + 1];
                        const canAfford = next ? hud.gold >= next.costGold && (hud.inventory.wood ?? 0) >= next.costWood : false;
                        return (
                          <div className="p-3 rounded border border-white/10 bg-white/[0.03] flex flex-wrap items-center justify-between gap-3">
                            <div className="text-xs">
                              <div className="font-semibold text-stone-100">
                                Cellar Storage: {cur.label} ({cur.maxStock} Food &amp; {cur.maxStock} Ale)
                              </div>
                              <div className="text-stone-400 mt-0.5 tabular-nums">
                                {next
                                  ? `Next: ${next.label} (${next.maxStock} ea) · ${next.costGold.toLocaleString()}g + ${next.costWood} Timber (have ${hud.inventory.wood ?? 0})`
                                  : 'Maximum storage capacity unlocked'}
                              </div>
                            </div>
                            {next && (
                              <button
                                onClick={props.onUpgradeTavernStorage}
                                disabled={!canAfford}
                                className={`px-3 py-1.5 rounded text-xs font-bold cursor-pointer whitespace-nowrap ${
                                  canAfford ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                                }`}
                              >
                                Upgrade
                              </button>
                            )}
                          </div>
                        );
                      })()}
                    </>
                  )}

                  {/* SUB-TAB 2: UPSTAIRS INN (30,000g EXPANSION & 4 FURNISHABLE ROOMS) */}
                  {tavernSection === 'inn' && (
                    <>
                      {!hud.tavernInnBuilt ? (
                        <div className="space-y-3 py-3">
                          <h4 className="font-display text-base text-amber-300">Build the 2nd-Floor Inn</h4>
                          <p className="text-xs text-stone-300 leading-relaxed">
                            Add a staircase and 4 guest rooms above the Tavern. Visiting travelers and boat guests check in for 1–56 days (up to 2 months) and pay nightly rent automatically into your till. Customize beds and furnishings to raise each room&apos;s rate.
                          </p>
                          <button
                            onClick={props.onBuildTavernInn}
                            disabled={hud.gold < TAVERN_INN_UPGRADE_COST}
                            className={`w-full py-2.5 rounded text-xs font-bold tabular-nums cursor-pointer ${
                              hud.gold >= TAVERN_INN_UPGRADE_COST
                                ? 'bg-amber-400 text-stone-950 hover:bg-amber-300'
                                : 'bg-white/5 text-stone-500 cursor-not-allowed'
                            }`}
                          >
                            Construct Upstairs Inn · {TAVERN_INN_UPGRADE_COST.toLocaleString()}g
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          <p className="text-[11px] text-stone-400">
                            Higher quality beds and furnishings raise each room&apos;s nightly rent. Hire a Barkeep in Staff &amp; Payroll to boost automatic check-ins.
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {(hud.innRooms ?? []).map((room) => {
                              const rate = computeInnRoomRate(room);
                              return (
                                <div key={room.id} className="p-3 rounded border border-white/10 bg-white/[0.03] space-y-2.5 text-xs">
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="font-semibold text-stone-100">{room.name}</span>
                                    <span className="text-amber-300 font-bold tabular-nums">{rate}g / night</span>
                                  </div>
                                  <div className={`px-2 py-1 rounded text-[11px] tabular-nums ${room.guest ? 'bg-emerald-500/15 text-emerald-200 border border-emerald-400/25' : 'bg-white/5 text-stone-400'}`}>
                                    {room.guest
                                      ? `${room.guest.guestName} · ${room.guest.daysLeft}/${room.guest.totalDays}d left (${room.guest.source})`
                                      : 'Vacant · Waiting for guest'}
                                  </div>
                                  <div className="space-y-1">
                                    <div className="text-[10px] text-stone-400 uppercase tracking-wide">Bed Quality</div>
                                    <div className="grid grid-cols-2 gap-1">
                                      {(['straw', 'timber', 'crafted', 'exotic'] as InnBedTier[]).map((bt) => {
                                        const def = INN_BED_DEFS[bt];
                                        const active = room.bed === bt;
                                        return (
                                          <button
                                            key={bt}
                                            onClick={() => props.onFurnishInnRoom(room.id, { bed: bt })}
                                            disabled={active || hud.gold < def.cost}
                                            className={`px-1.5 py-1 rounded text-[10px] font-semibold cursor-pointer tabular-nums ${
                                              active
                                                ? 'bg-emerald-500/25 text-emerald-200 border border-emerald-400/35 cursor-default'
                                                : hud.gold >= def.cost
                                                  ? 'bg-white/10 hover:bg-amber-400/90 hover:text-stone-950 text-stone-200'
                                                  : 'bg-white/5 text-stone-500 cursor-not-allowed'
                                            }`}
                                          >
                                            {active ? `${def.label}` : `${def.label} · ${def.cost}g`}
                                          </button>
                                        );
                                      })}
                                    </div>
                                  </div>
                                  <div className="space-y-1">
                                    <div className="text-[10px] text-stone-400 uppercase tracking-wide">Room Furnishings</div>
                                    <div className="flex flex-wrap gap-1">
                                      {(Object.keys(INN_DECOR_DEFS) as InnDecorKey[]).map((dk) => {
                                        const def = INN_DECOR_DEFS[dk];
                                        const owned = room[dk];
                                        return (
                                          <button
                                            key={dk}
                                            onClick={() => props.onFurnishInnRoom(room.id, { decor: dk })}
                                            disabled={owned || hud.gold < def.cost}
                                            className={`px-1.5 py-1 rounded text-[10px] font-semibold cursor-pointer tabular-nums ${
                                              owned
                                                ? 'bg-amber-400/20 text-amber-200 border border-amber-400/30 cursor-default'
                                                : hud.gold >= def.cost
                                                  ? 'bg-white/10 hover:bg-white/20 text-stone-200'
                                                  : 'bg-white/5 text-stone-500 cursor-not-allowed'
                                            }`}
                                          >
                                            {owned ? `✓ ${def.label}` : `+ ${def.label} (${def.cost}g)`}
                                          </button>
                                        );
                                      })}
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </>
                  )}

                  {/* SUB-TAB 3: EMPLOYEE MANAGEMENT & MONTHLY PAYROLL */}
                  {tavernSection === 'staff' && (
                    <div className="space-y-3 text-xs">
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        <div className="p-2.5 rounded border border-white/10 bg-white/[0.03] tabular-nums">
                          <div className="text-[10px] text-stone-400">Monthly Payroll</div>
                          <div className="font-bold text-amber-300">{hud.monthlyPayroll.toLocaleString()}g / mo</div>
                        </div>
                        <div className="p-2.5 rounded border border-white/10 bg-white/[0.03] tabular-nums">
                          <div className="text-[10px] text-stone-400">Earl Taxes</div>
                          <div className="font-bold text-stone-200">{hud.ownsSkagenTitle ? '0g' : `${hud.monthlyTaxRate}g / mo`}</div>
                        </div>
                        <div className="p-2.5 rounded border border-white/10 bg-white/[0.03] tabular-nums col-span-2 sm:col-span-1">
                          <div className="text-[10px] text-stone-400">Wages Owed</div>
                          <div className={`font-bold ${hud.wagesOwed > 0 ? 'text-red-300' : 'text-emerald-300'}`}>
                            {hud.wagesOwed > 0 ? `${hud.wagesOwed.toLocaleString()}g` : 'Paid in Full'}
                          </div>
                        </div>
                      </div>

                      {hud.wagesOwed > 0 && (
                        <button
                          onClick={props.onPayEmployeeWages}
                          disabled={hud.gold < hud.wagesOwed}
                          className={`w-full py-2 rounded text-xs font-bold cursor-pointer tabular-nums ${
                            hud.gold >= hud.wagesOwed ? 'bg-emerald-500 hover:bg-emerald-400 text-stone-950' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          Pay Overdue Wages · {hud.wagesOwed.toLocaleString()}g
                        </button>
                      )}

                      {/* Staff Feed Allowance Fund & Homestead Baskets */}
                      <div className="p-3 rounded border border-white/10 bg-white/[0.03] space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <div className="font-semibold text-stone-100">Staff Feed &amp; Supply Fund</div>
                            <div className="text-[11px] text-stone-400 tabular-nums">
                              Help buys feed ({formatMoney(MARKET_PRICES.feedBuy)} each) into animal barrels and fills water free from the well.
                            </div>
                          </div>
                          <div className="text-right tabular-nums">
                            <div className="text-[10px] text-stone-400">Balance</div>
                            <div className={`font-bold ${hud.staffFundSilver >= MARKET_PRICES.feedBuy ? 'text-emerald-300' : 'text-amber-300'}`}>
                              {formatMoney(hud.staffFundSilver)}
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {[5, 20, 50].map((amt) => (
                            <button
                              key={amt}
                              type="button"
                              onClick={() => props.onGiveStaffFund?.(amt)}
                              disabled={hud.gold < amt}
                              className={`px-2.5 py-1.5 rounded text-[11px] font-bold tabular-nums cursor-pointer ${
                                hud.gold >= amt ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                              }`}
                            >
                              Give +{amt}g
                            </button>
                          ))}
                          <button
                            type="button"
                            onClick={() => props.onWithdrawStaffFund?.()}
                            disabled={hud.staffFundSilver <= 0}
                            className={`px-2.5 py-1.5 rounded text-[11px] font-semibold cursor-pointer ${
                              hud.staffFundSilver > 0 ? 'bg-white/12 text-stone-100 hover:bg-white/20' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                            }`}
                          >
                            Withdraw
                          </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-white/10">
                          <div className="flex items-center justify-between gap-2 p-2 rounded bg-black/25 border border-white/8">
                            <div className="min-w-0">
                              <div className="font-semibold text-stone-100 truncate">Crop Basket</div>
                              <div className="text-[10px] text-stone-400 tabular-nums">
                                {hud.cropBasketBuilt ? `${hud.cropBasketTotal}/${BASKET_MAX_ITEMS} crops` : 'Not placed (crops only)'}
                              </div>
                            </div>
                            {hud.cropBasketBuilt ? (
                              <button
                                type="button"
                                onClick={props.onCollectCropBasket}
                                disabled={hud.cropBasketTotal <= 0}
                                className={`px-2.5 py-1 rounded text-[11px] font-bold cursor-pointer ${
                                  hud.cropBasketTotal > 0 ? 'bg-emerald-400 text-stone-950 hover:bg-emerald-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                                }`}
                              >
                                Collect
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={props.onBuyCropBasket}
                                disabled={hud.gold < CROP_BASKET_COST}
                                className={`px-2.5 py-1 rounded text-[11px] font-bold cursor-pointer tabular-nums ${
                                  hud.gold >= CROP_BASKET_COST ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                                }`}
                              >
                                {CROP_BASKET_COST}g
                              </button>
                            )}
                          </div>
                          <div className="flex items-center justify-between gap-2 p-2 rounded bg-black/25 border border-white/8">
                            <div className="min-w-0">
                              <div className="font-semibold text-stone-100 truncate">Straw Egg Basket</div>
                              <div className="text-[10px] text-stone-400 tabular-nums">
                                {hud.eggBasketBuilt ? `${hud.eggBasketCount}/${BASKET_MAX_ITEMS} eggs` : 'Not placed (by coop)'}
                              </div>
                            </div>
                            {hud.eggBasketBuilt ? (
                              <button
                                type="button"
                                onClick={props.onCollectEggBasket}
                                disabled={hud.eggBasketCount <= 0}
                                className={`px-2.5 py-1 rounded text-[11px] font-bold cursor-pointer ${
                                  hud.eggBasketCount > 0 ? 'bg-emerald-400 text-stone-950 hover:bg-emerald-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                                }`}
                              >
                                Collect
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={props.onBuyEggBasket}
                                disabled={hud.gold < EGG_BASKET_COST}
                                className={`px-2.5 py-1 rounded text-[11px] font-bold cursor-pointer tabular-nums ${
                                  hud.gold >= EGG_BASKET_COST ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                                }`}
                              >
                                {EGG_BASKET_COST}g
                              </button>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Single Worker Broker Notice for Farmhands & Tenders */}
                      <div className="p-3 rounded border border-amber-400/30 bg-amber-500/10 space-y-1">
                        <div className="font-semibold text-amber-200">
                          Hire Farmhands &amp; Livestock Tenders via Halvor Only
                        </div>
                        <p className="text-[11px] text-stone-300">
                          Meet <span className="font-semibold text-stone-100">Halvor</span> (Village Elder &amp; Labor Broker, south on Kingsroad) to find Farmhands &amp; Livestock Tenders. Fee: <span className="text-amber-300 font-semibold">200g per worker</span> · Salary: <span className="text-amber-300 font-semibold">50g/month</span>.
                        </p>
                        <div className="text-[10.5px] text-stone-400 tabular-nums">
                          Current Farmhands: {(hud.employees ?? []).filter((e) => e.role === 'farmhand').length}/2 · Livestock Tenders: {(hud.employees ?? []).filter((e) => e.role === 'tender').length}/2
                        </div>
                      </div>

                      {hud.ownsTavern && hud.reputation >= EMPLOYEE_UNLOCK_REPUTATION && (() => {
                        const def = EMPLOYEE_DEFS.barkeep;
                        const count = (hud.employees ?? []).filter((e) => e.role === 'barkeep').length;
                        const blocked = count >= 1 || hud.gold < def.signFee;
                        return (
                          <div className="flex flex-wrap items-center justify-between gap-2 py-2.5 border-y border-white/10">
                            <div>
                              <div className="font-semibold text-stone-100">
                                {def.name} <span className="text-stone-400 font-normal">({count}/1)</span>
                              </div>
                              <p className="text-[11px] text-stone-400">{def.description}</p>
                              <div className="text-[10.5px] text-amber-300 tabular-nums mt-0.5">
                                Sign Fee: {def.signFee}g · Salary: {def.monthlySalary}g/month
                              </div>
                            </div>
                            <button
                              onClick={() => props.onHireEmployee('barkeep')}
                              disabled={blocked}
                              className={`px-3 py-1.5 rounded text-xs font-bold cursor-pointer whitespace-nowrap ${
                                !blocked ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                              }`}
                            >
                              {count >= 1 ? 'Max Hired' : `Hire · ${def.signFee}g`}
                            </button>
                          </div>
                        );
                      })()}

                      {(hud.employees ?? []).length > 0 && (
                        <div className="space-y-1.5">
                          <div className="text-[10.5px] uppercase tracking-wide text-stone-400 font-semibold">Current Staff</div>
                          {(hud.employees ?? []).map((emp) => (
                            <div key={emp.id} className="flex items-center justify-between gap-2 px-2.5 py-2 rounded bg-white/[0.03] border border-white/8">
                              <div>
                                <span className="font-semibold text-stone-100">{emp.name}</span>
                                <span className="text-stone-400 ml-1.5">· {EMPLOYEE_DEFS[emp.role].name}</span>
                                <span className={`ml-2 text-[10px] font-semibold ${emp.active ? 'text-emerald-300' : 'text-red-300'}`}>
                                  {emp.active ? 'Working' : 'Stopped (Unpaid)'}
                                </span>
                              </div>
                              <button
                                onClick={() => props.onFireEmployee(emp.id)}
                                className="px-2 py-1 rounded bg-white/10 hover:bg-red-500/80 text-[10px] font-semibold text-stone-200 hover:text-white cursor-pointer"
                              >
                                Dismiss
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </>
          )}

          {/* 5. HOMESTEAD CABIN (STORAGE, VAULT & FURNITURE) ONLY */}
          {isHouse && houseSection === 'storage' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div className="flex justify-between text-xs mb-1.5 tabular-nums">
                    <span className="text-stone-300 font-medium">
                      House Chests ({hud.houseItems.filter((i) => i.type === 'chest').length})
                    </span>
                    <span className="text-stone-100">{hud.safeHouseUsed}/{hud.safeHouseMax}</span>
                  </div>
                  <div className="h-2 rounded-sm bg-black/45 overflow-hidden">
                    <div className="h-full bg-emerald-400 transition-all duration-150" style={{ width: `${stashPct}%` }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1.5 tabular-nums">
                    <span className="text-stone-300 font-medium">Bag / Ship Cargo</span>
                    <span className="text-stone-100">{hud.cargoUsed}/{hud.cargoMax}</span>
                  </div>
                  <div className="h-2 rounded-sm bg-black/45 overflow-hidden">
                    <div className="h-full bg-amber-400 transition-all duration-150" style={{ width: `${bagPct}%` }} />
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 py-3 border-t border-b border-white/10">
                <div className="text-xs tabular-nums">
                  <span className="text-stone-400">Gold Vault:</span>{' '}
                  <strong className="text-amber-300">{hud.houseGoldVault.toLocaleString()}g</strong>
                  <span className="text-stone-500 mx-2">·</span>
                  <span className="text-stone-400">Pocket:</span>{' '}
                  <CoinDisplay gold={hud.gold} silver={hud.silver} size="xs" className="align-middle" />
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    onClick={() => props.onDepositGold(100)}
                    disabled={hud.gold <= 0}
                    className={`px-2.5 py-1.5 rounded text-xs font-medium cursor-pointer ${
                      hud.gold > 0 ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                    }`}
                  >
                    +100g
                  </button>
                  <button
                    onClick={() => props.onDepositGold(hud.gold)}
                    disabled={hud.gold <= 0}
                    className={`px-2.5 py-1.5 rounded text-xs font-medium cursor-pointer ${
                      hud.gold > 0 ? 'bg-white/12 text-stone-100 hover:bg-white/20' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                    }`}
                  >
                    Deposit All
                  </button>
                  <button
                    onClick={() => props.onWithdrawGold(hud.houseGoldVault)}
                    disabled={hud.houseGoldVault <= 0}
                    className={`px-2.5 py-1.5 rounded text-xs font-medium cursor-pointer ${
                      hud.houseGoldVault > 0 ? 'bg-white/12 text-stone-100 hover:bg-white/20' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                    }`}
                  >
                    Take All
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-stone-300">Stored Goods</span>
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      window.dispatchEvent(new CustomEvent('fjordfall:open-transfer', { detail: 'chest' }));
                    }}
                    className="px-2.5 py-1.5 rounded text-xs font-semibold bg-sky-500/20 border border-sky-400/40 text-sky-200 hover:bg-sky-500/30 cursor-pointer"
                  >
                    Open Full Transfer (Weapons, Food &amp; Supplies)
                  </button>
                  <button
                    onClick={props.onDepositAll}
                    disabled={!hasAnyBagGoods || hud.safeHouseUsed >= hud.safeHouseMax}
                    className={`flex items-center gap-1 px-3 py-1.5 rounded text-xs font-semibold cursor-pointer ${
                      hasAnyBagGoods && hud.safeHouseUsed < hud.safeHouseMax
                        ? 'bg-emerald-400 text-stone-950 hover:bg-emerald-300'
                        : 'bg-white/5 text-stone-500 cursor-not-allowed'
                    }`}
                  >
                    <ArrowDownToLine className="w-3.5 h-3.5" />
                    <span>Store All</span>
                  </button>
                </div>
              </div>

              <div className="divide-y divide-white/8 border-t border-b border-white/10">
                {STASH_ITEMS.map(({ id, label }) => {
                  const inBag = hud.inventory[id] ?? 0;
                  const inStash = hud.safeHouse[id] ?? 0;
                  const canStore = inBag > 0 && (inStash > 0 || hud.safeHouseUsed < hud.safeHouseMax);
                  const canTake = inStash > 0 && (inBag > 0 || hud.inventorySlotsUsed < hud.inventorySlotsMax);
                  return (
                    <div key={id} className="flex items-center justify-between py-2.5 gap-3">
                      <div className="min-w-0 text-sm">
                        <span className="font-medium">{label}</span>
                        <span className="text-xs text-stone-400 ml-2 tabular-nums">
                          Bag {inBag} · Chest {inStash}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center justify-end gap-1 shrink-0">
                        <button
                          onClick={() => props.onDeposit(id, 1)}
                          disabled={!canStore}
                          className={`flex items-center gap-0.5 px-2 py-1.5 rounded text-[11px] font-semibold cursor-pointer ${
                            canStore ? 'bg-emerald-500/85 text-stone-950 hover:bg-emerald-400' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          <ArrowDownToLine className="w-3 h-3" />
                          <span>1</span>
                        </button>
                        <button
                          onClick={() => props.onDeposit(id, inBag)}
                          disabled={!canStore}
                          className={`px-2 py-1.5 rounded text-[11px] font-bold cursor-pointer ${
                            canStore ? 'bg-emerald-400 text-stone-950 hover:bg-emerald-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          All
                        </button>
                        <button
                          onClick={() => props.onWithdraw(id, 1)}
                          disabled={!canTake}
                          className={`flex items-center gap-0.5 px-2 py-1.5 rounded text-[11px] font-semibold cursor-pointer ${
                            canTake ? 'bg-amber-500/85 text-stone-950 hover:bg-amber-400' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          <ArrowUpFromLine className="w-3 h-3" />
                          <span>1</span>
                        </button>
                        <button
                          onClick={() => props.onWithdraw(id, inStash)}
                          disabled={!canTake}
                          className={`px-2 py-1.5 rounded text-[11px] font-bold cursor-pointer ${
                            canTake ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          All
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 text-xs font-semibold text-emerald-300">Crop Seeds</div>
              <div className="divide-y divide-white/8 border-t border-b border-white/10">
                {CROP_TYPES_LIST.map((ct) => {
                  const inBag = hud.inventory.seedsByCrop?.[ct] ?? 0;
                  const inStash = hud.safeHouse.seedsByCrop?.[ct] ?? 0;
                  const canStore =
                    inBag > 0 && (inStash > 0 || hud.safeHouseUsed < hud.safeHouseMax) && Boolean(props.onDepositSeed);
                  const canTake =
                    inStash > 0 && (inBag > 0 || hud.inventorySlotsUsed < hud.inventorySlotsMax) && Boolean(props.onWithdrawSeed);
                  return (
                    <div key={`hseed_${ct}`} className="flex items-center justify-between py-2 gap-3">
                      <div className="min-w-0 text-sm">
                        <span className="font-medium">{CROP_DEFS[ct].seedName}</span>
                        <span className="text-xs text-stone-400 ml-2 tabular-nums">
                          Bag {inBag} · Chest {inStash}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center justify-end gap-1 shrink-0">
                        <button
                          onClick={() => props.onDepositSeed?.(ct, 1)}
                          disabled={!canStore}
                          className={`flex items-center gap-0.5 px-2 py-1.5 rounded text-[11px] font-semibold cursor-pointer ${
                            canStore ? 'bg-emerald-500/85 text-stone-950 hover:bg-emerald-400' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          <ArrowDownToLine className="w-3 h-3" />
                          <span>1</span>
                        </button>
                        <button
                          onClick={() => props.onDepositSeed?.(ct, inBag)}
                          disabled={!canStore}
                          className={`px-2 py-1.5 rounded text-[11px] font-bold cursor-pointer ${
                            canStore ? 'bg-emerald-400 text-stone-950 hover:bg-emerald-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          All
                        </button>
                        <button
                          onClick={() => props.onWithdrawSeed?.(ct, 1)}
                          disabled={!canTake}
                          className={`flex items-center gap-0.5 px-2 py-1.5 rounded text-[11px] font-semibold cursor-pointer ${
                            canTake ? 'bg-amber-500/85 text-stone-950 hover:bg-amber-400' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          <ArrowUpFromLine className="w-3 h-3" />
                          <span>1</span>
                        </button>
                        <button
                          onClick={() => props.onWithdrawSeed?.(ct, inStash)}
                          disabled={!canTake}
                          className={`px-2 py-1.5 rounded text-[11px] font-bold cursor-pointer ${
                            canTake ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          All
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 text-xs font-semibold text-amber-300">Misc &amp; Exotics</div>
              <div className="divide-y divide-white/8 border-t border-b border-white/10">
                {MISC_STASH_ITEMS.map(({ key, label }) => {
                  const inBag = hud[key] ?? 0;
                  const inStash = hud.safeHouse[key] ?? 0;
                  const canStore = inBag > 0 && (inStash > 0 || hud.safeHouseUsed < hud.safeHouseMax) && Boolean(props.onDepositMisc);
                  const canTake = inStash > 0 && (inBag > 0 || hud.inventorySlotsUsed < hud.inventorySlotsMax) && Boolean(props.onWithdrawMisc);
                  return (
                    <div key={`hmisc_${key}`} className="flex items-center justify-between py-2 gap-3">
                      <div className="min-w-0 text-sm">
                        <span className="font-medium">{label}</span>
                        <span className="text-xs text-stone-400 ml-2 tabular-nums">
                          Bag {inBag} · Chest {inStash}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center justify-end gap-1 shrink-0">
                        <button
                          onClick={() => props.onDepositMisc?.(key, 1)}
                          disabled={!canStore}
                          className={`flex items-center gap-0.5 px-2 py-1.5 rounded text-[11px] font-semibold cursor-pointer ${
                            canStore ? 'bg-emerald-500/85 text-stone-950 hover:bg-emerald-400' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          <ArrowDownToLine className="w-3 h-3" />
                          <span>1</span>
                        </button>
                        <button
                          onClick={() => props.onDepositMisc?.(key, inBag)}
                          disabled={!canStore}
                          className={`px-2 py-1.5 rounded text-[11px] font-bold cursor-pointer ${
                            canStore ? 'bg-emerald-400 text-stone-950 hover:bg-emerald-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          All
                        </button>
                        <button
                          onClick={() => props.onWithdrawMisc?.(key, 1)}
                          disabled={!canTake}
                          className={`flex items-center gap-0.5 px-2 py-1.5 rounded text-[11px] font-semibold cursor-pointer ${
                            canTake ? 'bg-amber-500/85 text-stone-950 hover:bg-amber-400' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          <ArrowUpFromLine className="w-3 h-3" />
                          <span>1</span>
                        </button>
                        <button
                          onClick={() => props.onWithdrawMisc?.(key, inStash)}
                          disabled={!canTake}
                          className={`px-2 py-1.5 rounded text-[11px] font-bold cursor-pointer ${
                            canTake ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          All
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 text-xs font-semibold text-sky-300">Pond Fry / Fingerlings</div>
              <div className="divide-y divide-white/8 border-t border-b border-white/10">
                {FISH_SPECIES_LIST.map((sp) => {
                  const inBag = hud.inventory.fingerlingsBySpecies?.[sp] ?? 0;
                  const inStash = hud.safeHouse.fingerlingsBySpecies?.[sp] ?? 0;
                  const canStore = inBag > 0 && (inStash > 0 || hud.safeHouseUsed < hud.safeHouseMax) && Boolean(props.onDepositFry);
                  const canTake = inStash > 0 && (inBag > 0 || hud.inventorySlotsUsed < hud.inventorySlotsMax) && Boolean(props.onWithdrawFry);
                  return (
                    <div key={`hfry_${sp}`} className="flex items-center justify-between py-2 gap-3">
                      <div className="min-w-0 text-sm">
                        <span className="font-medium">{FISH_DEFS[sp].fingerlingName}</span>
                        <span className="text-xs text-stone-400 ml-2 tabular-nums">
                          Bag {inBag} · Chest {inStash}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center justify-end gap-1 shrink-0">
                        <button
                          onClick={() => props.onDepositFry?.(sp, 1)}
                          disabled={!canStore}
                          className={`flex items-center gap-0.5 px-2 py-1.5 rounded text-[11px] font-semibold cursor-pointer ${
                            canStore ? 'bg-emerald-500/85 text-stone-950 hover:bg-emerald-400' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          <ArrowDownToLine className="w-3 h-3" />
                          <span>1</span>
                        </button>
                        <button
                          onClick={() => props.onDepositFry?.(sp, inBag)}
                          disabled={!canStore}
                          className={`px-2 py-1.5 rounded text-[11px] font-bold cursor-pointer ${
                            canStore ? 'bg-emerald-400 text-stone-950 hover:bg-emerald-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          All
                        </button>
                        <button
                          onClick={() => props.onWithdrawFry?.(sp, 1)}
                          disabled={!canTake}
                          className={`flex items-center gap-0.5 px-2 py-1.5 rounded text-[11px] font-semibold cursor-pointer ${
                            canTake ? 'bg-amber-500/85 text-stone-950 hover:bg-amber-400' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          <ArrowUpFromLine className="w-3 h-3" />
                          <span>1</span>
                        </button>
                        <button
                          onClick={() => props.onWithdrawFry?.(sp, inStash)}
                          disabled={!canTake}
                          className={`px-2 py-1.5 rounded text-[11px] font-bold cursor-pointer ${
                            canTake ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          All
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {isHouse && houseSection === 'furniture' && (
            <>
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
                <div>
                  <div className="text-sm font-semibold">
                    Extra Storage Chests Cost {EXTRA_CHEST_COST.toLocaleString()}g
                  </div>
                  <p className="text-xs text-stone-400 mt-0.5 tabular-nums">
                    Each placed chest adds +{EXTRA_CHEST_BONUS} capacity inside your house.
                  </p>
                </div>
                <button
                  onClick={() => {
                    onClose();
                    if (hud.insideHouse) props.onExitHouse();
                    else props.onEnterHouse();
                  }}
                  className="px-3.5 py-2 rounded bg-white/12 hover:bg-white/20 text-xs font-semibold whitespace-nowrap cursor-pointer"
                >
                  {hud.insideHouse ? 'Exit Cabin' : 'Enter Cabin'}
                </button>
              </div>

              {hud.ownedHouseFurniture.length > 0 && (
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-emerald-300">Ready to Place</div>
                  <div className="flex flex-wrap gap-2">
                    {Array.from(new Set(hud.ownedHouseFurniture)).map((type) => {
                      const count = hud.ownedHouseFurniture.filter((f) => f === type).length;
                      return (
                        <button
                          key={type}
                          onClick={() => {
                            onClose();
                            props.onStartPlacingFurniture(type);
                          }}
                          className="px-3 py-1.5 rounded bg-emerald-400 text-stone-950 hover:bg-emerald-300 text-xs font-bold cursor-pointer"
                        >
                          Place {HOUSE_FURNITURE_DEFS[type].name} ({count})
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="divide-y divide-white/8 border-t border-b border-white/10">
                {(Object.keys(HOUSE_FURNITURE_DEFS) as HouseFurnitureType[]).map((type) => {
                  const def = HOUSE_FURNITURE_DEFS[type];
                  const canBuy = hud.gold >= def.cost;
                  return (
                    <div key={type} className="flex items-center justify-between py-3 gap-3">
                      <div className="min-w-0">
                        <div className="text-sm font-medium">{def.name}</div>
                        <p className="text-xs text-stone-400 mt-0.5">{def.description}</p>
                      </div>
                      <button
                        onClick={() => props.onBuyFurniture(type)}
                        disabled={!canBuy}
                        className={`px-3.5 py-1.5 rounded text-xs font-semibold tabular-nums whitespace-nowrap shrink-0 cursor-pointer ${
                          canBuy ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                        }`}
                      >
                        Buy · {def.cost.toLocaleString()}g
                      </button>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {/* 6. SIGRID'S HARBOR (SHIPYARD, CREW, ISLANDS) ONLY */}
          {isHarbor && harborTab === 'shipyard' && (
            <>
              {nextShip && (
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/10">
                  <div>
                    <div className="font-semibold text-sm text-amber-300">
                      {!hud.hasShip ? `Buy First Boat: ${nextShip.name}` : `Upgrade Class: ${nextShip.name}`}
                    </div>
                    <p className="text-xs text-stone-400 mt-0.5 tabular-nums">
                      {nextShip.maxCrew} Crew · {nextShip.maxCargo} Cargo · {nextShip.maxHp} Hull HP · {nextShip.description}
                    </p>
                  </div>
                  <button
                    onClick={props.onBuyOrUpgradeShip}
                    disabled={hud.gold < nextShip.cost}
                    className={`px-4 py-2 rounded text-xs font-semibold tabular-nums whitespace-nowrap shrink-0 cursor-pointer ${
                      hud.gold >= nextShip.cost ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                    }`}
                  >
                    {!hud.hasShip ? 'Buy' : 'Upgrade'} · {nextShip.cost.toLocaleString()}g
                  </button>
                </div>
              )}

              {hud.hasShip && (
                <div className="py-4 border-b border-white/10 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="text-sm font-semibold text-amber-200">
                        {hud.shipName} Refits &amp; Upgrades
                      </div>
                      <p className="text-xs text-stone-400 tabular-nums">
                        Hull {hud.shipHp}/{hud.shipMaxHp} · Crew {hud.crew.shield + hud.crew.berserker + hud.crew.archer + hud.crew.horseman}/{hud.maxCrew} · Cargo {hud.cargoMax}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 text-[11px] font-medium tabular-nums text-stone-300">
                      <span>Gold <span className="text-amber-300 font-semibold">{hud.gold.toLocaleString()}g</span></span>
                      <span>Wood <span className="text-amber-200 font-semibold">{hud.inventory.wood ?? 0}</span></span>
                      <span>Ore <span className="text-sky-200 font-semibold">{hud.inventory.ore ?? 0}</span></span>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {SHIP_UPGRADE_KEYS.map((key) => {
                      const def = SHIP_UPGRADE_DEFS[key];
                      const lv =
                        key === 'hull'
                          ? hud.shipHullUpgrade
                          : key === 'cargo'
                            ? hud.shipCargoUpgrade
                            : key === 'sail'
                              ? hud.shipSailUpgrade
                              : hud.shipCrewUpgrade;
                      const maxed = lv >= def.tiers.length;
                      const next = maxed ? null : def.tiers[lv];
                      const woodHave = hud.inventory.wood ?? 0;
                      const oreHave = hud.inventory.ore ?? 0;
                      const canAfford = Boolean(
                        next && hud.gold >= next.gold && woodHave >= next.wood && oreHave >= next.ore,
                      );
                      const Icon =
                        key === 'hull'
                          ? Shield
                          : key === 'cargo'
                            ? Package
                            : key === 'sail'
                              ? Wind
                              : Users;
                      return (
                        <div
                          key={key}
                          className="rounded-lg border border-white/10 bg-white/[0.03] p-3 flex flex-col justify-between gap-2.5"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-start gap-2">
                              <div className="mt-0.5 rounded-md bg-amber-400/15 p-1.5 text-amber-300">
                                <Icon className="w-3.5 h-3.5" />
                              </div>
                              <div>
                                <div className="text-xs font-semibold text-stone-100">{def.name}</div>
                                <div className="text-[11px] text-stone-400 leading-snug mt-0.5">{def.description}</div>
                              </div>
                            </div>
                            <span className="text-[10.5px] font-semibold tabular-nums text-amber-300 shrink-0">
                              {lv}/{def.tiers.length}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            {def.tiers.map((_, idx) => (
                              <div
                                key={idx}
                                className={`h-1.5 flex-1 rounded-full ${
                                  idx < lv ? 'bg-amber-400' : 'bg-white/10'
                                }`}
                              />
                            ))}
                          </div>
                          {maxed ? (
                            <div className="text-[11px] font-semibold text-emerald-300">Fully Upgraded</div>
                          ) : next ? (
                            <div className="flex items-center justify-between gap-2 pt-0.5">
                              <div className="text-[10.5px] tabular-nums space-y-0.5">
                                <div className="font-semibold text-emerald-300">{next.label}</div>
                                <div className="flex flex-wrap gap-x-2 text-stone-400">
                                  <span className={hud.gold >= next.gold ? 'text-amber-200' : 'text-rose-300'}>{next.gold}g</span>
                                  <span className={woodHave >= next.wood ? 'text-stone-300' : 'text-rose-300'}>{next.wood} Wood</span>
                                  <span className={oreHave >= next.ore ? 'text-stone-300' : 'text-rose-300'}>{next.ore} Ore</span>
                                </div>
                              </div>
                              <button
                                onClick={() => props.onBuyShipUpgrade?.(key)}
                                disabled={!canAfford}
                                className={`px-3 py-1.5 rounded text-[11px] font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                                  canAfford
                                    ? 'bg-amber-400 text-stone-950 hover:bg-amber-300'
                                    : 'bg-white/5 text-stone-500 cursor-not-allowed'
                                }`}
                              >
                                Upgrade
                              </button>
                            </div>
                          ) : null}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="divide-y divide-white/8 border-b border-white/10">
                {hud.hasShip && missingHp > 0 && (
                  <div className="flex items-center justify-between py-3 gap-3">
                    <div>
                      <div className="text-sm font-medium">Repair Hull &amp; Heal</div>
                      <p className="text-xs text-stone-400 tabular-nums">
                        Hull {hud.shipHp}/{hud.shipMaxHp} · Health {hud.hp}/{hud.maxHp}
                      </p>
                    </div>
                    <button
                      onClick={props.onRepairShip}
                      disabled={totalPurseSilver < repairCostSilver}
                      className={`px-3.5 py-2 rounded text-xs font-semibold tabular-nums cursor-pointer ${
                        totalPurseSilver >= repairCostSilver ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                      }`}
                    >
                      Repair · {formatMoney(repairCostSilver)}
                    </button>
                  </div>
                )}
                <div className="flex flex-wrap items-center justify-between py-3 gap-3">
                  <div>
                    <div className="text-sm font-medium text-stone-100">
                      Ship Repair Parts{' '}
                      <span className="text-xs text-stone-400 tabular-nums">(Owned: {hud.shipRepairParts ?? 0})</span>
                    </div>
                    <p className="text-xs text-stone-400">
                      Spare timber &amp; iron nails to patch pirate battle damage at sea (+{SHIP_REPAIR_PART_HP} Hull HP each).
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {hud.hasShip && missingHp > 0 && (hud.shipRepairParts ?? 0) > 0 && (
                      <button
                        type="button"
                        onClick={() => props.onUseShipRepairPart?.()}
                        className="px-3 py-2 rounded text-xs font-semibold bg-emerald-400 text-stone-950 hover:bg-emerald-300 cursor-pointer"
                      >
                        Use Part
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => props.onBuyShipRepairPart?.()}
                      disabled={hud.gold < SHIP_REPAIR_PART_COST_GOLD}
                      className={`px-3.5 py-2 rounded text-xs font-semibold tabular-nums cursor-pointer ${
                        hud.gold >= SHIP_REPAIR_PART_COST_GOLD ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                      }`}
                    >
                      Buy · {SHIP_REPAIR_PART_COST_GOLD}g
                    </button>
                  </div>
                </div>
                <div className="py-3 space-y-2">
                  <div className="text-sm font-medium text-amber-200 flex items-center gap-1.5">
                    <Hammer className="w-3.5 h-3.5" />
                    <span>Carpenter&apos;s Home Furniture</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {(Object.keys(HOUSE_FURNITURE_DEFS) as HouseFurnitureType[])
                      .filter((type) => type !== 'amber_brazier')
                      .map((type) => {
                        const def = HOUSE_FURNITURE_DEFS[type];
                        const count = (hud.ownedHouseFurniture ?? []).filter((f) => f === type).length;
                        const canBuy = hud.gold >= def.cost;
                        return (
                          <div key={type} className="flex items-center justify-between gap-2 px-2.5 py-2 rounded border border-white/10 bg-white/[0.03] text-xs">
                            <div className="min-w-0">
                              <div className="font-semibold text-stone-100 truncate">
                                {def.name} {count > 0 && <span className="text-[10px] text-stone-400">({count})</span>}
                              </div>
                              <div className="text-[10px] text-stone-400 truncate">{def.description}</div>
                            </div>
                            <button
                              type="button"
                              disabled={!canBuy}
                              onClick={() => props.onBuyFurniture(type)}
                              className={`px-2.5 py-1 rounded text-[11px] font-semibold tabular-nums shrink-0 cursor-pointer ${
                                canBuy ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                              }`}
                            >
                              {def.cost}g
                            </button>
                          </div>
                        );
                      })}
                  </div>
                </div>
                {(() => {
                  const horseTrend = hud.animalMarket?.horse;
                  const workHorseSilver = getAnimalMarketPriceSilver(HORSE_PRICE_SILVER, 'horse', hud.animalMarket);
                  const oxTrend = hud.animalMarket?.ox;
                  const oxSilver = getAnimalMarketPriceSilver(OX_PRICE_SILVER, 'ox', hud.animalMarket);
                  const warTrend = hud.animalMarket?.warhorse;
                  const warHorseSilver = getAnimalMarketPriceSilver(WARHORSE_PRICE_SILVER, 'warhorse', hud.animalMarket);
                  const horseOnlyCount = hud.horses.filter((h) => h.tier !== 'ox').length;
                  const oxCount = hud.horses.filter((h) => h.tier === 'ox').length;
                  return (
                    <>
                      <div className="flex flex-wrap items-center justify-between py-3 gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5 text-sm font-medium">
                            <span>Working Horse</span>
                            <MarketTrendBadge entry={horseTrend} />
                            <span className="text-xs text-stone-400 tabular-nums">({horseOnlyCount}/{MAX_STABLE_HORSES})</span>
                          </div>
                          <p className="text-xs text-stone-400">Supports 2 saddlebags, travel, wagon pulling &amp; breeding foals</p>
                        </div>
                        {!hud.horseStableBuilt ? (
                          <span className="text-[11px] text-amber-300/90 font-semibold whitespace-nowrap">Build Stable First</span>
                        ) : horseOnlyCount >= MAX_STABLE_HORSES ? (
                          <span className="text-xs text-emerald-300 font-medium">Stable Full</span>
                        ) : (
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              onClick={() => props.onBuyHorse('work', 'male')}
                              disabled={totalPurseSilver < workHorseSilver}
                              className={`px-2.5 py-2 rounded text-xs font-semibold tabular-nums whitespace-nowrap cursor-pointer ${
                                totalPurseSilver >= workHorseSilver ? 'bg-sky-300 text-stone-950 hover:bg-sky-200' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                              }`}
                            >
                              ♂ {formatMoney(workHorseSilver)}
                            </button>
                            <button
                              onClick={() => props.onBuyHorse('work', 'female')}
                              disabled={totalPurseSilver < workHorseSilver}
                              className={`px-2.5 py-2 rounded text-xs font-semibold tabular-nums whitespace-nowrap cursor-pointer ${
                                totalPurseSilver >= workHorseSilver ? 'bg-rose-300 text-stone-950 hover:bg-rose-200' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                              }`}
                            >
                              ♀ {formatMoney(workHorseSilver)}
                            </button>
                          </div>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center justify-between py-3 gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5 text-sm font-medium text-emerald-200">
                            <span>Draft Ox</span>
                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/20 border border-emerald-400/40 text-emerald-200">
                              -10% vs Horse
                            </span>
                            <MarketTrendBadge entry={oxTrend} />
                            <span className="text-xs text-stone-400 tabular-nums">({oxCount}/{MAX_OX_HITCH_SLOTS})</span>
                          </div>
                          <p className="text-xs text-stone-400">Heavy horned draft beast · tied at your homestead Ox Hitch Pole (no stable needed)</p>
                        </div>
                        {oxCount >= MAX_OX_HITCH_SLOTS ? (
                          <span className="text-xs text-emerald-300 font-medium">Hitch Pole Full</span>
                        ) : (
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              onClick={() => props.onBuyHorse('ox', 'male')}
                              disabled={totalPurseSilver < oxSilver}
                              className={`px-2.5 py-2 rounded text-xs font-semibold tabular-nums whitespace-nowrap cursor-pointer ${
                                totalPurseSilver >= oxSilver ? 'bg-emerald-300 text-stone-950 hover:bg-emerald-200' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                              }`}
                            >
                              ♂ {formatMoney(oxSilver)}
                            </button>
                            <button
                              onClick={() => props.onBuyHorse('ox', 'female')}
                              disabled={totalPurseSilver < oxSilver}
                              className={`px-2.5 py-2 rounded text-xs font-semibold tabular-nums whitespace-nowrap cursor-pointer ${
                                totalPurseSilver >= oxSilver ? 'bg-amber-300 text-stone-950 hover:bg-amber-200' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                              }`}
                            >
                              ♀ {formatMoney(oxSilver)}
                            </button>
                          </div>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center justify-between py-3 gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5 text-sm font-medium text-amber-200">
                            <span>Warhorse / Earl&apos;s Steed</span>
                            <MarketTrendBadge entry={warTrend} />
                          </div>
                          <p className="text-xs text-stone-400">Larger, faster armored battle mount for raids &amp; charges</p>
                        </div>
                        {!hud.horseStableBuilt ? (
                          <span className="text-[11px] text-amber-300/90 font-semibold whitespace-nowrap">Build Stable First</span>
                        ) : horseOnlyCount >= MAX_STABLE_HORSES ? (
                          <span className="text-xs text-emerald-300 font-medium">Stable Full</span>
                        ) : (
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              onClick={() => props.onBuyHorse('war', 'male')}
                              disabled={totalPurseSilver < warHorseSilver}
                              className={`px-2.5 py-2 rounded text-xs font-semibold tabular-nums whitespace-nowrap cursor-pointer ${
                                totalPurseSilver >= warHorseSilver ? 'bg-sky-400 text-stone-950 hover:bg-sky-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                              }`}
                            >
                              ♂ {formatMoney(warHorseSilver)}
                            </button>
                            <button
                              onClick={() => props.onBuyHorse('war', 'female')}
                              disabled={totalPurseSilver < warHorseSilver}
                              className={`px-2.5 py-2 rounded text-xs font-semibold tabular-nums whitespace-nowrap cursor-pointer ${
                                totalPurseSilver >= warHorseSilver ? 'bg-rose-400 text-stone-950 hover:bg-rose-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                              }`}
                            >
                              ♀ {formatMoney(warHorseSilver)}
                            </button>
                          </div>
                        )}
                      </div>
                      {props.onBuyFoal && (() => {
                        const foalSilver = getAnimalMarketPriceSilver(FOAL_PRICE_SILVER, 'horse', hud.animalMarket);
                        const warFoalSilver = getAnimalMarketPriceSilver(WAR_FOAL_PRICE_SILVER, 'warhorse', hud.animalMarket);
                        return (
                          <>
                            <div className="flex flex-wrap items-center justify-between py-3 gap-3">
                              <div>
                                <div className="flex flex-wrap items-center gap-1.5 text-sm font-medium text-amber-100">
                                  <span>Horse Foal (Young)</span>
                                  <MarketTrendBadge entry={horseTrend} />
                                </div>
                                <p className="text-xs text-stone-400">Buy young to raise, breed &amp; sell grown horses (+15%)</p>
                              </div>
                              {!hud.horseStableBuilt ? (
                                <span className="text-[11px] text-amber-300/90 font-semibold whitespace-nowrap">Build Stable First</span>
                              ) : horseOnlyCount >= MAX_STABLE_HORSES ? (
                                <span className="text-xs text-emerald-300 font-medium">Stable Full</span>
                              ) : (
                                <div className="flex items-center gap-1.5 shrink-0">
                                  <button
                                    onClick={() => props.onBuyFoal?.('work', 'male')}
                                    disabled={totalPurseSilver < foalSilver}
                                    className={`px-2.5 py-2 rounded text-xs font-semibold tabular-nums whitespace-nowrap cursor-pointer ${
                                      totalPurseSilver >= foalSilver ? 'bg-sky-200 text-stone-950 hover:bg-sky-100' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                                    }`}
                                  >
                                    ♂ {formatMoney(foalSilver)}
                                  </button>
                                  <button
                                    onClick={() => props.onBuyFoal?.('work', 'female')}
                                    disabled={totalPurseSilver < foalSilver}
                                    className={`px-2.5 py-2 rounded text-xs font-semibold tabular-nums whitespace-nowrap cursor-pointer ${
                                      totalPurseSilver >= foalSilver ? 'bg-rose-200 text-stone-950 hover:bg-rose-100' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                                    }`}
                                  >
                                    ♀ {formatMoney(foalSilver)}
                                  </button>
                                </div>
                              )}
                            </div>
                            <div className="flex flex-wrap items-center justify-between py-3 gap-3">
                              <div>
                                <div className="flex flex-wrap items-center gap-1.5 text-sm font-medium text-amber-200">
                                  <span>Warhorse Foal (Young)</span>
                                  <MarketTrendBadge entry={warTrend} />
                                </div>
                                <p className="text-xs text-stone-400">Raise into a prized battle mount</p>
                              </div>
                              {!hud.horseStableBuilt ? (
                                <span className="text-[11px] text-amber-300/90 font-semibold whitespace-nowrap">Build Stable First</span>
                              ) : horseOnlyCount >= MAX_STABLE_HORSES ? (
                                <span className="text-xs text-emerald-300 font-medium">Stable Full</span>
                              ) : (
                                <div className="flex items-center gap-1.5 shrink-0">
                                  <button
                                    onClick={() => props.onBuyFoal?.('war', 'male')}
                                    disabled={totalPurseSilver < warFoalSilver}
                                    className={`px-2.5 py-2 rounded text-xs font-semibold tabular-nums whitespace-nowrap cursor-pointer ${
                                      totalPurseSilver >= warFoalSilver ? 'bg-sky-300 text-stone-950 hover:bg-sky-200' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                                    }`}
                                  >
                                    ♂ {formatMoney(warFoalSilver)}
                                  </button>
                                  <button
                                    onClick={() => props.onBuyFoal?.('war', 'female')}
                                    disabled={totalPurseSilver < warFoalSilver}
                                    className={`px-2.5 py-2 rounded text-xs font-semibold tabular-nums whitespace-nowrap cursor-pointer ${
                                      totalPurseSilver >= warFoalSilver ? 'bg-rose-300 text-stone-950 hover:bg-rose-200' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                                    }`}
                                  >
                                    ♀ {formatMoney(warFoalSilver)}
                                  </button>
                                </div>
                              )}
                            </div>
                          </>
                        );
                      })()}
                    </>
                  );
                })()}
              </div>
            </>
          )}

          {isHarbor && harborTab === 'crew' && (
            !hud.hasShip ? (
              <p className="text-sm text-stone-300 py-8 text-center">
                Buy a <strong className="text-amber-300">Skiff ({SHIP_TIERS[0].cost.toLocaleString()}g)</strong> under Boats &amp; Mount first to hire crew.
              </p>
            ) : (
              <div className="divide-y divide-white/8 border-t border-b border-white/10">
                <div className="flex justify-between text-xs text-stone-400 pb-2 tabular-nums">
                  <span>{hud.shipName} Crew</span>
                  <span>{crewTotal}/{hud.maxCrew}</span>
                </div>
                {(Object.keys(MERC_DEFS) as MercType[]).map((t) => {
                  const def = MERC_DEFS[t];
                  const canBuy = crewTotal < hud.maxCrew && hud.gold >= def.cost;
                  return (
                    <div key={t} className="flex items-center justify-between py-3 gap-3">
                      <div>
                        <div className="text-sm font-medium">
                          {def.name} <span className="text-xs text-stone-400 tabular-nums">· {hud.crew[t]} hired</span>
                        </div>
                        <p className="text-xs text-stone-400">{def.role}</p>
                      </div>
                      <button
                        onClick={() => props.onHireMerc(t)}
                        disabled={!canBuy}
                        className={`px-3.5 py-1.5 rounded text-xs font-semibold tabular-nums cursor-pointer ${
                          canBuy ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                        }`}
                      >
                        Hire · {def.cost}g
                      </button>
                    </div>
                  );
                })}
              </div>
            )
          )}

          {isHarbor && harborTab === 'realm' && (
            <>
              {hud.totalTaxReady > 0 && (
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <span className="text-xs text-stone-300 tabular-nums">
                    Taxes ready: <strong className="text-amber-300">{hud.totalTaxReady}g</strong>
                  </span>
                  <button
                    onClick={() => props.onCollectTax()}
                    className="px-3.5 py-1.5 rounded bg-amber-400 text-stone-950 text-xs font-semibold hover:bg-amber-300 cursor-pointer"
                  >
                    Collect All
                  </button>
                </div>
              )}
              <div className="divide-y divide-white/8 border-t border-b border-white/10">
                {ISLAND_DEFS.map((def) => {
                  const s = hud.islands[def.id];
                  const owned = s.owner === 'player';
                  const fortCost = s.fortLevel === 0 ? 120 : 224;
                  return (
                    <div key={def.id} className="flex items-center justify-between py-3 gap-3">
                      <div>
                        <div className="text-sm font-medium">
                          {def.name}{' '}
                          <span className="text-xs text-stone-400">
                            · {owned ? 'Yours' : s.owner === 'kingdom' ? 'Kingdom' : 'Rival'}
                          </span>
                        </div>
                        <p className="text-xs text-stone-400 tabular-nums">
                          {owned
                            ? def.isHome
                              ? 'Home homestead, village stores & hunting woods'
                              : `${def.taxPerMin}g/min · ${Math.floor(s.taxBank)}g banked`
                            : `${s.chestsLeft} chests · ${def.taxPerMin}g/min`}
                        </p>
                      </div>
                      {owned && !def.isHome && s.fortLevel < 2 && (
                        <button
                          onClick={() => props.onFortify(def.id)}
                          disabled={hud.gold < fortCost}
                          className={`px-3 py-1.5 rounded text-xs font-semibold tabular-nums cursor-pointer ${
                            hud.gold >= fortCost ? 'bg-white/15 text-stone-100 hover:bg-white/25' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          Walls · {fortCost}g
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>

        {/* Minimal Footer */}
        <div className="flex items-center justify-end px-5 py-3 border-t border-white/10 shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded bg-white/10 hover:bg-white/20 text-xs font-semibold text-stone-100 transition-colors cursor-pointer"
          >
            Back to Game
          </button>
        </div>
      </div>

      {/* Manage / Upgrade Structure Sub-Menu */}
      {manageStructure && (() => {
        const isPenS = manageStructure === 'pen';
        const isPondS = manageStructure === 'pond';
        const curTier = isPenS ? hud.penTier : isPondS ? hud.pondTier : hud.coopTier;
        const label = isPenS ? 'Animal Pen' : isPondS ? 'Fish Pond' : 'Chicken Coop';
        const nextTier = curTier < 4 ? ((curTier + 1) as 2 | 3 | 4) : null;
        const nextDef = nextTier
          ? isPenS
            ? PEN_UPGRADES[nextTier]
            : isPondS
              ? POND_UPGRADES[nextTier]
              : COOP_UPGRADES[nextTier]
          : null;
        const canAfford = nextDef ? totalPurseSilver >= nextDef.costGold * SILVER_PER_GOLD : false;
        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
            <div className="w-full max-w-md rounded-xl border border-amber-400/35 bg-[#12161c] p-5 text-stone-100 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                <div>
                  <h3 className="text-base font-bold text-amber-200">{label} Management</h3>
                  <p className="text-xs text-stone-400">Current Structure: Tier {curTier} / 4</p>
                </div>
                <button
                  type="button"
                  onClick={() => setManageStructure(null)}
                  className="p-1.5 rounded bg-white/10 hover:bg-white/20 text-stone-300 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="rounded-lg bg-white/5 border border-white/10 p-3 text-xs space-y-1">
                {isPenS && (
                  <>
                    <div>Livestock Capacity: <span className="font-semibold text-amber-200">{hud.penMaxAnimals}</span></div>
                    <div>Feed &amp; Water Barrels: <span className="font-semibold text-amber-200">{hud.penBarrelMax}%</span></div>
                  </>
                )}
                {isPondS && (
                  <>
                    <div>Fish Capacity: <span className="font-semibold text-sky-200">{hud.pondFish.length} / {hud.pondMaxFish}</span></div>
                    <div>Growth Speed: <span className="font-semibold text-sky-200">{hud.pondGrowthMult}x</span></div>
                    <div>Feed Barrel Max: <span className="font-semibold text-sky-200">{hud.pondBarrelMax}%</span></div>
                    {hud.pondBuilt && hud.pondFish.length < hud.pondMaxFish && props.onStockCaughtFish && (
                      <div className="pt-2 mt-2 border-t border-white/10 space-y-1.5">
                        <div className="text-[11px] font-semibold text-sky-200">
                          Release Caught Fish (Ocean &amp; Fresh) into Pond
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {FISH_SPECIES_LIST.filter((sp) => (hud.inventory.fishBySpecies?.[sp] ?? 0) > 0).length === 0 ? (
                            <span className="text-[11px] text-stone-400">
                              No caught fish in bag yet. Catch ocean fish while sailing or off the pier.
                            </span>
                          ) : (
                            FISH_SPECIES_LIST.filter((sp) => (hud.inventory.fishBySpecies?.[sp] ?? 0) > 0).map((sp) => {
                              const def = FISH_DEFS[sp];
                              const count = hud.inventory.fishBySpecies?.[sp] ?? 0;
                              const isOcean = OCEAN_FISH_SPECIES.includes(sp);
                              return (
                                <button
                                  key={sp}
                                  type="button"
                                  onClick={() => props.onStockCaughtFish?.(sp)}
                                  className={`px-2 py-1 rounded text-[11px] font-semibold cursor-pointer flex items-center gap-1 border ${
                                    isOcean
                                      ? 'bg-sky-500/20 hover:bg-sky-500/35 text-sky-100 border-sky-400/45'
                                      : 'bg-teal-500/20 hover:bg-teal-500/35 text-teal-100 border-teal-400/40'
                                  }`}
                                >
                                  <span>{def.name} (×{count})</span>
                                  {isOcean && <span className="text-[9.5px] text-amber-200">Ocean</span>}
                                </button>
                              );
                            })
                          )}
                        </div>
                      </div>
                    )}
                  </>
                )}
                {!isPenS && !isPondS && (
                  <>
                    <div>Bird Capacity: <span className="font-semibold text-amber-200">{hud.coopMaxBirds}</span></div>
                    <div>Egg Basket Max: <span className="font-semibold text-amber-200">{hud.coopMaxEggs}</span></div>
                    <div>Feed &amp; Water Barrels: <span className="font-semibold text-amber-200">{hud.coopBarrelMax}%</span></div>
                  </>
                )}
                {(() => {
                  const plotCount = hud.farmPlotCount ?? BASE_FARM_PLOTS;
                  const maxPlots = hud.maxFarmPlots ?? MAX_FARM_PLOTS;
                  const plotCostGold = getFarmPlotUpgradeCostGold(plotCount);
                  const canExpand = plotCount < maxPlots && totalPurseSilver >= plotCostGold * SILVER_PER_GOLD;
                  return (
                    <div className="pt-2 mt-2 border-t border-white/10 flex items-center justify-between gap-2">
                      <div>
                        <div className="text-[11px] text-stone-200 font-semibold tabular-nums">
                          Farm Crop Plots: {plotCount} / {maxPlots}
                        </div>
                        <div className="text-[10px] text-stone-400">
                          Every upgrade adds +{FARM_PLOTS_PER_UPGRADE} plots (max {maxPlots})
                        </div>
                      </div>
                      {props.onUpgradeFarmPlots && plotCount < maxPlots && (
                        <button
                          type="button"
                          disabled={!canExpand}
                          onClick={props.onUpgradeFarmPlots}
                          className={`px-2.5 py-1.5 rounded text-[11px] font-bold whitespace-nowrap cursor-pointer ${
                            canExpand
                              ? 'bg-emerald-400 hover:bg-emerald-300 text-stone-950'
                              : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          +{Math.min(FARM_PLOTS_PER_UPGRADE, maxPlots - plotCount)} Plots · {plotCostGold}g
                        </button>
                      )}
                    </div>
                  );
                })()}
              </div>
              {nextDef && nextTier ? (
                <div className="rounded-lg border border-amber-400/25 bg-amber-950/20 p-3.5 space-y-2.5">
                  <div className="text-xs font-bold text-amber-200">
                    Next Upgrade: Tier {nextTier} · {nextDef.name}
                  </div>
                  <p className="text-[11px] text-stone-300 leading-relaxed">
                    {nextDef.description}
                    {(hud.farmPlotCount ?? BASE_FARM_PLOTS) < (hud.maxFarmPlots ?? MAX_FARM_PLOTS)
                      ? ` · Also unlocks +${FARM_PLOTS_PER_UPGRADE} farm plots (up to ${hud.maxFarmPlots ?? MAX_FARM_PLOTS}).`
                      : ''}
                  </p>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-xs font-bold tabular-nums" style={{ color: '#FFD700' }}>
                      Cost: {nextDef.costGold.toLocaleString()}g
                    </span>
                    <button
                      type="button"
                      disabled={!canAfford}
                      onClick={() =>
                        setConfirmUpgrade({
                          kind: manageStructure,
                          label,
                          tier: nextTier,
                          costGold: nextDef.costGold,
                        })
                      }
                      className={`px-3.5 py-2 rounded text-xs font-bold cursor-pointer ${
                        canAfford ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                      }`}
                    >
                      Upgrade to Tier {nextTier}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-xs text-emerald-300 font-semibold text-center py-2">
                  Structure is at Maximum Tier (Tier 4)!
                </div>
              )}
              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={() => setManageStructure(null)}
                  className="px-4 py-1.5 rounded bg-white/10 hover:bg-white/20 text-xs font-semibold cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Explicit Confirmation Popup before Spending Upgrade Gold */}
      {confirmUpgrade && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-xl border border-amber-400/50 bg-[#141920] p-5 text-stone-100 shadow-2xl space-y-4">
            <h4 className="text-base font-bold text-amber-200">Confirm Structure Upgrade</h4>
            <p className="text-sm text-stone-200 leading-relaxed">
              Upgrade <span className="font-semibold">{confirmUpgrade.label}</span> to{' '}
              <span className="font-semibold">Tier {confirmUpgrade.tier}</span> for{' '}
              <span className="font-bold tabular-nums" style={{ color: '#FFD700' }}>
                {confirmUpgrade.costGold.toLocaleString()}g
              </span>
              ?
            </p>
            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setConfirmUpgrade(null)}
                className="px-4 py-2 rounded bg-white/10 hover:bg-white/20 text-xs font-semibold text-stone-200 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  const kind = confirmUpgrade.kind;
                  setConfirmUpgrade(null);
                  if (kind === 'pen') props.onUpgradePen?.();
                  else if (kind === 'pond') props.onUpgradePond?.();
                  else props.onUpgradeCoop?.();
                }}
                className="px-4 py-2 rounded bg-amber-400 hover:bg-amber-300 text-xs font-bold text-stone-950 cursor-pointer"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
