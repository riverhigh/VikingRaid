import { useState } from 'react';
import { Anchor, Coins, Crown, Landmark, Shield, Sparkles, Store, Swords, X } from 'lucide-react';
import { CoinDisplay } from './CoinDisplay';
import {
  BAKERY_ITEMS,
  BakeryItemId,
  BlueprintId,
  DAYS_PER_MONTH,
  EARL_CHALLENGE_REPUTATION,
  EARL_RAID_DURATION_MAX_DAYS,
  EARL_RAID_DURATION_MIN_DAYS,
  EARL_RAID_MIN_AGE,
  EARL_RAID_REQ_STATS,
  EARL_TASKS,
  EarlTaskDef,
  EARLSHIP_PEOPLE_DISTRIBUTION_GOLD,
  EMPLOYEE_DEFS,
  EMPLOYEE_UNLOCK_REPUTATION,
  EmployeeRole,
  ENLIST_ARMOR_BONUS,
  ENLIST_STARTER_KITS,
  EnlistKitId,
  EXOTIC_GOODS,
  ExoticItemId,
  FORGE_BLUEPRINTS,
  formatMoney,
  getBlueprintMerchantPrice,
  getThreatColorInfo,
  GOD_SEED_ORIK_SELL_GOLD,
  HudSnapshot,
  MARKET_PRICES,
  MAX_DAILY_TRAINING_TOTAL,
  MAX_MERCHANT_BLUEPRINTS,
  MERCHANT_STAPLE_ITEMS,
  migrateWeaponRarity,
  NpcId,
  SILVER_PER_GOLD,
  SMITH_APPRENTICESHIP_COST,
  SMITH_APPRENTICESHIP_FULL_COST,
  TORVALD_TIMBER_QTY,
  VILLAGE_NPCS,
  WEAPON_RARITY_DEFS,
  WORKER_BROKER_NPC_ID,
} from '../game/types';

function getEarlTaskProgressClient(hud: HudSnapshot, task: EarlTaskDef): number {
  const inv = hud.inventory;
  switch (task.kind) {
    case 'wood': return inv.wood;
    case 'ore': return inv.ore;
    case 'fish': return inv.fish;
    case 'crops': return inv.crops;
    case 'hides': return inv.hides;
    case 'meat': return inv.meat;
    case 'eggs': return inv.eggs ?? 0;
    case 'plunder': return inv.plunder;
    case 'exotic_spice': return hud.exoticSpices ?? 0;
    case 'sky_ingot': return hud.exoticIngots ?? 0;
    case 'cooked_food':
      return Object.values(hud.cookedFoods ?? {}).reduce((sum, n) => sum + (n ?? 0), 0);
    case 'rare_fish': {
      const bySp = inv.fishBySpecies ?? {};
      return (bySp.char ?? 0) + (bySp.pike ?? 0) + (bySp.sturgeon ?? 0) + (bySp.moonfin ?? 0);
    }
    case 'hunts':
      return hud.activeEarlTaskId === task.id
        ? Math.max(0, (hud.huntsWon ?? 0) - (hud.earlTaskStartCount ?? 0))
        : 0;
    case 'raids':
      return hud.activeEarlTaskId === task.id
        ? Math.max(0, ((hud.raidsWon ?? 0) + (hud.earlRaidsCompleted ?? 0)) - (hud.earlTaskStartCount ?? 0))
        : 0;
  }
}

interface NpcDialogModalProps {
  hud: HudSnapshot;
  npcId: NpcId;
  onClose: () => void;
  onFulfillRequest: () => void;
  onOpenVillageTab: (tab: HudSnapshot['initialTab']) => void;
  onBuyMerchant: (kind: ExoticItemId) => void;
  onBuyMerchantStaple?: (id: 'firewood' | 'rations') => void;
  onBuyMerchantOre?: () => void;
  onBuyMerchantGear?: (offerId: string) => void;
  onBuyBlueprint?: (blueprintId: BlueprintId) => void;
  onSellMerchant: (kind: 'plunder' | 'exotic_spice') => void;
  onPayTax: () => void;
  onClaimEarlship: () => void;
  onChallengeEarl: () => void;
  onEnlist?: (kit?: EnlistKitId) => void;
  onClaimEnlistKit?: (kit: EnlistKitId) => void;
  onJoinEarlParty?: () => void;
  onDepartEarlRaid?: () => void;
  onOpenCharacter?: () => void;
  onHireEmployee?: (role: EmployeeRole, preferredName?: string) => void;
  onPayEmployeeWages?: () => void;
  onGiveStaffFund?: (goldAmount: number) => void;
  onWithdrawStaffFund?: () => void;
  onAcceptEarlTask?: (taskId: string) => void;
  onCompleteEarlTask?: () => void;
  onAbandonEarlTask?: () => void;
  onBuyBakeryItem?: (itemId: BakeryItemId, eatNow?: boolean) => boolean | void;
  onRentHunterStorage?: () => void;
  onDepositHunterStorage?: (kind: 'meat' | 'hides', qty: number) => void;
  onWithdrawHunterStorage?: (kind: 'meat' | 'hides', qty: number) => void;
  onSellGodSeed?: () => void;
  onAcceptOlafHorseTask?: () => void;
  onAcceptBramWagonTask?: () => void;
  onClaimIngridGift?: (itemId: BakeryItemId) => void;
  onDeliverTorvaldTimber?: () => void;
  onAcceptMarenAleTask?: () => void;
  onAcceptOrikAleWagon?: () => void;
  onBuyTimber?: (qty: number) => void;
  onSellTimber?: (qty: number) => void;
}

export function NpcDialogModal({
  hud,
  npcId,
  onClose,
  onFulfillRequest,
  onOpenVillageTab,
  onBuyMerchant,
  onBuyMerchantStaple,
  onBuyMerchantOre,
  onBuyMerchantGear,
  onBuyBlueprint,
  onSellMerchant,
  onPayTax,
  onClaimEarlship,
  onChallengeEarl,
  onEnlist,
  onClaimEnlistKit,
  onJoinEarlParty,
  onDepartEarlRaid,
  onOpenCharacter,
  onHireEmployee,
  onPayEmployeeWages,
  onGiveStaffFund,
  onWithdrawStaffFund,
  onAcceptEarlTask,
  onCompleteEarlTask,
  onAbandonEarlTask,
  onBuyBakeryItem,
  onRentHunterStorage,
  onDepositHunterStorage,
  onWithdrawHunterStorage,
  onSellGodSeed,
  onAcceptOlafHorseTask,
  onAcceptBramWagonTask,
  onClaimIngridGift,
  onDeliverTorvaldTimber,
  onAcceptMarenAleTask,
  onAcceptOrikAleWagon,
  onBuyTimber,
  onSellTimber,
}: NpcDialogModalProps) {
  const [selectedKit, setSelectedKit] = useState<EnlistKitId>('sword');
  const [bakeryMsg, setBakeryMsg] = useState<{ text: string; ok: boolean } | null>(null);
  const npc = VILLAGE_NPCS.find((n) => n.id === npcId);
  if (!npc) return null;

  const isEarl = npcId === 'earl_hakon';
  const isCaptain = npcId === 'captain_olaf';
  const issuedKit = hud.enlistKit ? ENLIST_STARTER_KITS.find((k) => k.id === hud.enlistKit) : null;
  const chosenKit = ENLIST_STARTER_KITS.find((k) => k.id === selectedKit) ?? ENLIST_STARTER_KITS[1];
  const totalStats = {
    str: hud.stats.str + hud.statBonuses.str,
    def: hud.stats.def + hud.statBonuses.def,
    spd: hud.stats.spd + hud.statBonuses.spd,
    dex: hud.stats.dex + hud.statBonuses.dex,
    int: (hud.stats.int ?? 10) + (hud.statBonuses.int ?? 0),
  };
  const raidChecks = [
    { label: 'Enlisted', ok: hud.enlisted, text: hud.enlisted ? 'Yes' : 'No' },
    { label: 'Age', ok: hud.age >= EARL_RAID_MIN_AGE, text: `${hud.age}/${EARL_RAID_MIN_AGE}` },
    { label: 'STR', ok: totalStats.str >= EARL_RAID_REQ_STATS.str, text: `${totalStats.str}/${EARL_RAID_REQ_STATS.str}` },
    { label: 'DEF', ok: totalStats.def >= EARL_RAID_REQ_STATS.def, text: `${totalStats.def}/${EARL_RAID_REQ_STATS.def}` },
    { label: 'SPD', ok: totalStats.spd >= EARL_RAID_REQ_STATS.spd, text: `${totalStats.spd}/${EARL_RAID_REQ_STATS.spd}` },
    { label: 'DEX', ok: totalStats.dex >= EARL_RAID_REQ_STATS.dex, text: `${totalStats.dex}/${EARL_RAID_REQ_STATS.dex}` },
    { label: 'INT', ok: totalStats.int >= (EARL_RAID_REQ_STATS.int ?? 10), text: `${totalStats.int}/${EARL_RAID_REQ_STATS.int ?? 10}` },
  ];
  const threatInfo = getThreatColorInfo(hud.playerLevel, npc.level);
  const raidEligible = raidChecks.every((c) => c.ok);
  const canDepartRaid = raidEligible && hud.joinedEarlParty && hud.earlRaidCooldownDays <= 0;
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

  const exoticPrice = (baseCost: number) =>
    Math.max(32, Math.round(baseCost * (1.5 - hud.merchantPriceMult * 0.5)));
  const spiceSellUnit = Math.round(185 * Math.max(1.0, hud.merchantPriceMult));
  const plunderSellUnit = Math.max(
    MARKET_PRICES.plunderSell,
    Math.round(MARKET_PRICES.plunderSell * Math.max(1.1, hud.merchantPriceMult + 0.18)),
  );

  const showChallengeEarl =
    !hud.ownsSkagenTitle &&
    !hud.earlDefeated &&
    (hud.earlChallengeActive || hud.reputation >= EARL_CHALLENGE_REPUTATION);

  const canChallengeEarl =
    showChallengeEarl &&
    hud.reputation >= EARL_CHALLENGE_REPUTATION &&
    !hud.earlChallengeActive;

  const showClaimEarl =
    !hud.ownsSkagenTitle &&
    hud.earlDefeated &&
    hud.taxOwed <= 0 &&
    hud.gold >= EARLSHIP_PEOPLE_DISTRIBUTION_GOLD;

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
                  : npcId === 'soren'
                    ? { label: 'Open Shipbuilder & Carpenter', tab: 'shipyard' }
                    : null;

  const dialogGreeting =
    npcId === 'halvor' && hud.tutorialStage === 'dock_elder'
      ? 'My deepest condolences on your father’s passing. He was loved by every soul in Skagen. Follow the lit torch path west to your family farm, step inside the cabin, and get some rest.'
      : isEarl && hud.welcomeDialogSpeaker === 'earl_hakon'
        ? 'Welcome to Skagen’s hall. Your father stood by this town through bitter winters and was respected by all. Speak with my wife, Lady Freydis, beside me — she has set aside a welcome gift for you.'
        : npcId === 'earl_wife' && hud.welcomeDialogSpeaker === 'earl_wife'
          ? 'Your father was dear to all of Skagen, and we are glad to have you home. Please accept this purse of 50g 50s from me to help you rebuild the farm.'
          : isCaptain && hud.welcomeDialogSpeaker === 'captain_olaf_horse'
            ? 'I am deeply sorry about your father’s passing — he was one of Skagen’s finest. Forgive me for asking so soon, but one of the Earl’s horses bolted and ran straight down to the docks! Please, go find it, ride it back into the Earl’s Stable beside the hall, and I will personally train your mind and stride.'
            : npcId === 'bram' && hud.welcomeDialogSpeaker === 'bram_wagon'
              ? 'Hey friend! Could you do me a big favor? My hands are full right now — please drive my ox wagon pulled by 4 oxen and loaded with 4 big cows down to the docks. I’ll pay you 3 carrot seeds, 3 pumpkins, and 100 silver!'
              : npcId === 'astrid' && hud.welcomeDialogSpeaker === 'astrid_intro'
                ? 'Hey! Wait a moment — are you new in town? I’ve never seen you before! I run Skagen’s Market Stall here by the harbor, selling seeds, crops, and farm supplies. Here, take 2 jars of Blessed Sand for your crops — sprinkle it on any growing plant to shave 10 days off its harvest time! And if you like baked food, go visit Ingrid at the Bakery.'
                : npcId === 'bjorn' && hud.welcomeDialogSpeaker === 'bjorn_intro'
                  ? 'Over here, newcomer! I’m Bjorn the Butcher — if you ever like to hunt, bring any raw meat straight to my stall and I’ll buy it from you. And if you want proper weapons for the hunt, go see Torvald at the Blacksmith forge.'
                  : npcId === 'ingrid' && hud.welcomeDialogSpeaker === 'ingrid_intro'
                    ? 'So you’re the new face in town! I really liked your dad — he was always kind to everyone at the bakery. Welcome to Skagen! Pick ANY baked good you like and I’ll give you 20 of them on the house!'
                    : npcId === 'torvald' && hud.welcomeDialogSpeaker === 'torvald_intro'
                      ? `Welcome to Skagen’s forge, lad! I knew your father well — good man. Bring me ${TORVALD_TIMBER_QTY} Timbers to stoke the furnace, and as a welcome gift I’ll take 30% off your first weapon purchase. I’ll also teach you blacksmithing for ${SMITH_APPRENTICESHIP_COST.toLocaleString()}g instead of ${SMITH_APPRENTICESHIP_FULL_COST.toLocaleString()}g because I knew your dad.`
                      : npcId === 'maren' && hud.welcomeDialogSpeaker === 'maren_intro'
                        ? 'Hey there, newcomer! I’m Maren — I run the Skagen Tavern. Drop by for warm ale and hearty food anytime! Could you help me with a favor? Go meet Orik at the Docks and collect 4 barrels of ale. He’ll load them onto a wagon with 1 ox to haul straight back here.'
                        : npcId === 'orik' && hud.welcomeDialogSpeaker === 'orik_intro'
                          ? 'Ah — you must be his boy. I’m Orik, the sea merchant. I’m truly sorry about your father… he was a very good friend of mine. Listen well to the tide of the ocean: if you want rare, valuable fish, sail out into the deep ocean. The fish swimming right around these shallow docks fetch far lesser value. Now then, I’ve loaded 4 barrels of ale for Maren onto that 1-ox wagon right beside the pier!'
                          : npc.greeting;

  return (
    <div
      className="fixed inset-0 z-40 flex items-end justify-center pb-[max(0.625rem,env(safe-area-inset-bottom))] pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] pt-[max(0.75rem,env(safe-area-inset-top))]"
      style={{ backgroundColor: 'rgba(8, 12, 16, 0.38)' }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-[min(86vw,920px)] rounded-xl border border-amber-400/25 text-[#f2ede4] overflow-hidden shadow-2xl max-h-[78dvh] flex flex-col"
        style={{ backgroundColor: 'rgba(14, 19, 25, 0.96)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-white/10 shrink-0 bg-white/[0.02]">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 min-w-0">
            <h2 className="font-display text-base sm:text-lg text-[#f5efe4] tracking-wide flex items-center gap-2 flex-wrap">
              <span className="whitespace-nowrap">{npc.name}</span>
              <span
                className="font-sans text-[10px] font-bold px-1.5 py-0.5 rounded border tabular-nums"
                style={{
                  color: threatInfo.hex,
                  borderColor: `${threatInfo.hex}66`,
                  backgroundColor: 'rgba(0, 0, 0, 0.35)',
                }}
              >
                Lv. {npc.level}
              </span>
              {npc.isTraveling && <Store className="w-3.5 h-3.5 text-teal-300" />}
              {isEarl && <Landmark className="w-3.5 h-3.5 text-amber-300" />}
            </h2>
            <span className="text-[11px] text-stone-400">· {npc.role}</span>
            {npc.wealthLabel && (
              <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-amber-300 whitespace-nowrap">
                <Coins className="w-3 h-3" />
                {npc.wealthLabel}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded hover:bg-white/10 text-stone-300 cursor-pointer shrink-0"
            aria-label="Close conversation"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-4 py-3 space-y-3 min-h-0 flex-1 overflow-y-auto viking-scroll">
          <p className="text-xs sm:text-sm text-stone-100 leading-relaxed whitespace-normal">&ldquo;{dialogGreeting}&rdquo;</p>
          {isCaptain && hud.welcomeDialogSpeaker === 'captain_olaf_horse' && (
            <div className="p-3.5 rounded border border-amber-400/45 bg-amber-950/25 space-y-2.5 text-xs text-amber-100">
              <div className="font-display text-sm font-bold text-amber-200">
                Task: Return the Runaway Horse
              </div>
              <p className="text-[11px] text-stone-200 leading-relaxed">
                Go down to the <strong className="text-amber-200">Docks</strong>, mount the Earl&apos;s chestnut runaway horse, and ride it physically back to the <strong className="text-amber-200">Earl&apos;s Stable</strong> (east side of the Great Hall).
              </p>
              <div className="text-[11px] text-emerald-300 font-semibold">
                One-time Reward: +3 Intelligence &amp; +3 Speed
              </div>
              <button
                type="button"
                onClick={() => {
                  onAcceptOlafHorseTask?.();
                  onClose();
                }}
                className="w-full py-2 rounded bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-xs cursor-pointer"
              >
                Accept &amp; Go to the Docks
              </button>
            </div>
          )}
          {npcId === 'bram' && hud.welcomeDialogSpeaker === 'bram_wagon' && (
            <div className="p-3.5 rounded border border-amber-400/45 bg-amber-950/25 space-y-2.5 text-xs text-amber-100">
              <div className="font-display text-sm font-bold text-amber-200">
                Favor: Drive the 4-Ox Cow Wagon to the Docks
              </div>
              <p className="text-[11px] text-stone-200 leading-relaxed">
                Drive Bram&apos;s wagon pulled by <strong className="text-amber-200">4 oxen</strong> and loaded with <strong className="text-amber-200">4 big cows</strong> down the Kingsroad to the Skagen Docks.
              </p>
              <div className="text-[11px] text-emerald-300 font-semibold">
                Pay: 3 Carrot Seeds · 3 Pumpkins · 100s
              </div>
              <button
                type="button"
                onClick={() => {
                  onAcceptBramWagonTask?.();
                  onClose();
                }}
                className="w-full py-2 rounded bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-xs cursor-pointer"
              >
                Help Bram · Go to the Ox Wagon
              </button>
            </div>
          )}
          {npcId === 'astrid' && hud.welcomeDialogSpeaker === 'astrid_intro' && (
            <div className="p-3 rounded border border-emerald-400/45 bg-emerald-950/25 space-y-1 text-xs text-emerald-100">
              <div className="font-semibold text-emerald-200">Received: +2 Blessed Sand</div>
              <p className="text-[11px] text-stone-200 leading-relaxed">
                Apply Blessed Sand to any growing plant on your farm to instantly remove <strong>10 days</strong> from its harvest time.
              </p>
            </div>
          )}
          {npcId === 'ingrid' && hud.welcomeDialogSpeaker === 'ingrid_intro' && (
            <div className="p-3.5 rounded border border-amber-400/45 bg-amber-950/25 space-y-2 text-xs text-amber-100">
              <div className="font-display text-sm font-bold text-amber-200">
                Welcome Bonus: Pick +20 Baked Goods
              </div>
              <div className="grid grid-cols-1 gap-1.5">
                {BAKERY_ITEMS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onClaimIngridGift?.(item.id);
                      onClose();
                    }}
                    className="w-full px-3 py-2 rounded border border-amber-400/35 bg-black/35 hover:bg-amber-400/20 text-left flex items-center justify-between gap-2 cursor-pointer transition-colors"
                  >
                    <span className="font-semibold text-amber-100">{item.name}</span>
                    <span className="text-[11px] font-bold text-emerald-300 tabular-nums shrink-0">+20 Free</span>
                  </button>
                ))}
              </div>
            </div>
          )}
          {npcId === 'torvald' && hud.townWelcomeStage === 'torvald_timber' && (
            <div className="p-3.5 rounded border border-amber-400/45 bg-amber-950/25 space-y-2.5 text-xs text-amber-100">
              <div className="font-display text-sm font-bold text-amber-200">
                Task: Deliver {TORVALD_TIMBER_QTY} Timbers to Torvald
              </div>
              <p className="text-[11px] text-stone-200 leading-relaxed">
                Progress: <strong className="text-amber-300 tabular-nums">{Math.min(hud.inventory.wood, TORVALD_TIMBER_QTY)}/{TORVALD_TIMBER_QTY} Wood</strong> · Reward: <span className="text-emerald-300 font-semibold">+25g &amp; +150 Rep</span>
              </p>
              <div className="text-[11px] text-emerald-200">
                Welcome Perks: <strong>-30% off</strong> your first weapon · Apprenticeship <strong>{SMITH_APPRENTICESHIP_COST.toLocaleString()}g</strong> (was {SMITH_APPRENTICESHIP_FULL_COST.toLocaleString()}g)
              </div>
              <button
                type="button"
                disabled={hud.inventory.wood < TORVALD_TIMBER_QTY}
                onClick={() => {
                  onDeliverTorvaldTimber?.();
                  onClose();
                }}
                className={`w-full py-2 rounded font-bold text-xs cursor-pointer ${
                  hud.inventory.wood >= TORVALD_TIMBER_QTY
                    ? 'bg-amber-400 hover:bg-amber-300 text-stone-950'
                    : 'bg-white/10 text-stone-500 cursor-not-allowed'
                }`}
              >
                {hud.inventory.wood >= TORVALD_TIMBER_QTY
                  ? `Turn In ${TORVALD_TIMBER_QTY} Timber`
                  : `Need ${TORVALD_TIMBER_QTY - hud.inventory.wood} More Wood`}
              </button>
            </div>
          )}
          {npcId === 'maren' && hud.welcomeDialogSpeaker === 'maren_intro' && (
            <div className="p-3.5 rounded border border-amber-400/45 bg-amber-950/25 space-y-2.5 text-xs text-amber-100">
              <div className="font-display text-sm font-bold text-amber-200">
                Task: Collect 4 Barrels of Ale from Orik
              </div>
              <p className="text-[11px] text-stone-200 leading-relaxed">
                Meet <strong className="text-amber-200">Orik</strong> down at the <strong className="text-amber-200">Docks</strong> for his first visit, collect <strong>4 barrels of ale</strong> loaded on a <strong>1-ox wagon</strong>, and drive them back to the Tavern.
              </p>
              <button
                type="button"
                onClick={() => {
                  onAcceptMarenAleTask?.();
                  onClose();
                }}
                className="w-full py-2 rounded bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-xs cursor-pointer"
              >
                Accept · Meet Orik at the Docks
              </button>
            </div>
          )}
          {npcId === 'orik' && hud.welcomeDialogSpeaker === 'orik_intro' && (
            <div className="p-3.5 rounded border border-teal-400/45 bg-teal-950/30 space-y-2.5 text-xs text-teal-100">
              <div className="font-display text-sm font-bold text-teal-200">
                Ocean Tide Tip &amp; Ale Wagon Ready
              </div>
              <p className="text-[11px] text-stone-200 leading-relaxed">
                Shore/pier fish fetch lesser value. Sail out into the <strong className="text-teal-200">deep ocean</strong> with the tide to catch rare, high-value fish!
              </p>
              <button
                type="button"
                onClick={() => {
                  onAcceptOrikAleWagon?.();
                  onClose();
                }}
                className="w-full py-2 rounded bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-xs cursor-pointer"
              >
                Load &amp; Take 1-Ox Ale Wagon to Tavern
              </button>
            </div>
          )}
          {npcId === 'earl_wife' && hud.welcomeDialogSpeaker === 'earl_wife' && (
            <div className="p-3 rounded border border-amber-400/45 bg-amber-950/25 flex items-center gap-2.5 text-xs text-amber-100">
              <Coins className="w-4 h-4 text-amber-300 shrink-0" />
              <span>
                <strong className="text-amber-300">Welcome Gift Received:</strong> +50g 50s added to your purse.
              </span>
            </div>
          )}
          {isEarl && hud.weekendFeastActive && (
            <div className="p-2.5 rounded border border-amber-400/40 bg-amber-950/25 text-[11px] text-amber-100">
              <strong className="text-amber-300">Weekend Feast Active!</strong>{' '}
              {hud.feastClaimedToday
                ? 'You already claimed today’s feast. Return tomorrow morning!'
                : 'Walk to the roast pig spit in the center of the hall to claim 6 Roasted Pork & 6 Bottles of Ale (+25% DMG for 24h).'}
            </div>
          )}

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

          {/* INGRID: East-Road Village Bakery (6 Freshly Baked Goods) */}
          {npcId === 'ingrid' && hud.welcomeDialogSpeaker !== 'ingrid_intro' && (() => {
            const totalPurseSilver = hud.gold * SILVER_PER_GOLD + hud.silver;
            const slotsFull = hud.inventorySlotsUsed >= hud.inventorySlotsMax;
            return (
              <div className="space-y-3 pt-3 border-t border-white/10">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-display font-bold text-sm text-amber-200 flex items-center gap-1.5">
                    <Store className="w-4 h-4 text-amber-300" />
                    <span>East-Road Bakery</span>
                  </span>
                  <div className="flex items-center gap-2">
                    <span className={`text-[10.5px] font-semibold tabular-nums ${slotsFull ? 'text-rose-300' : 'text-stone-300'}`}>
                      Bag {hud.inventorySlotsUsed}/{hud.inventorySlotsMax}
                    </span>
                    <CoinDisplay gold={hud.gold} silver={hud.silver} size="xs" />
                  </div>
                </div>
                <p className="text-[11px] text-stone-300">
                  Freshly baked goods pack right into your bag for the road or sea — or enjoy one warm right here. (Existing items stack even when slots are full.)
                </p>
                {bakeryMsg && (
                  <div
                    className={`px-2.5 py-1.5 rounded border text-[11px] font-semibold ${
                      bakeryMsg.ok
                        ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200'
                        : 'border-rose-400/40 bg-rose-500/15 text-rose-200'
                    }`}
                  >
                    {bakeryMsg.text}
                  </div>
                )}
                <div className="divide-y divide-white/8 border-t border-b border-white/10">
                  {BAKERY_ITEMS.map((item) => {
                    const canAfford = totalPurseSilver >= item.priceSilver;
                    const inBag = hud.bakeryItems?.[item.id] ?? 0;
                    const canPack = canAfford && (inBag > 0 || !slotsFull);
                    return (
                      <div key={item.id} className="flex items-center justify-between gap-2.5 py-2.5">
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-semibold text-stone-100">{item.name}</span>
                            {inBag > 0 && (
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-400/30 tabular-nums">
                                Bag ×{inBag}
                              </span>
                            )}
                          </div>
                          <p className="text-[10.5px] text-stone-400 mt-0.5 leading-snug tabular-nums">
                            {item.description} (+{item.hungerRestore} Hunger{item.thirstRestore > 0 ? `, +${item.thirstRestore} Thirst` : ''}, +{item.hpRestore} HP{item.vigorSeconds > 0 ? `, ${item.vigorSeconds}s Vigor` : ''})
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              if (!canAfford) {
                                setBakeryMsg({ text: `Need ${formatMoney(item.priceSilver)} for ${item.name}.`, ok: false });
                                return;
                              }
                              if (inBag === 0 && slotsFull) {
                                setBakeryMsg({ text: `Bag full (${hud.inventorySlotsUsed}/${hud.inventorySlotsMax} slots) — eat or stow items first.`, ok: false });
                                return;
                              }
                              const res = onBuyBakeryItem?.(item.id, false);
                              if (res !== false) {
                                setBakeryMsg({ text: `Added ${item.name} to your bag!`, ok: true });
                              } else {
                                setBakeryMsg({ text: `Could not add ${item.name} (check bag space or coins).`, ok: false });
                              }
                            }}
                            disabled={!canPack}
                            className={`px-2.5 py-1.5 rounded text-[11px] font-semibold tabular-nums whitespace-nowrap cursor-pointer ${
                              canPack
                                ? 'bg-amber-400 text-stone-950 hover:bg-amber-300'
                                : 'bg-white/5 text-stone-500 cursor-not-allowed'
                            }`}
                          >
                            {!canPack && canAfford ? 'Bag Full' : `Bag · ${formatMoney(item.priceSilver)}`}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              const res = onBuyBakeryItem?.(item.id, true);
                              if (res !== false) {
                                setBakeryMsg({ text: `Bought & ate ${item.name}!`, ok: true });
                              } else {
                                setBakeryMsg({ text: `Need ${formatMoney(item.priceSilver)} for ${item.name}.`, ok: false });
                              }
                            }}
                            disabled={!canAfford}
                            className={`px-2 py-1.5 rounded text-[11px] font-semibold border whitespace-nowrap cursor-pointer ${
                              canAfford
                                ? 'border-amber-300/45 text-amber-200 hover:bg-amber-400/15'
                                : 'border-white/10 text-stone-500 cursor-not-allowed'
                            }`}
                          >
                            Eat
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })()}

          {/* CAPTAIN OLAF: Barracks Enlistment & Training Yard Briefing */}
          {isCaptain && (
            <div className="space-y-3 pt-3 border-t border-white/10">
              <div className="p-3 rounded border border-sky-400/35 bg-sky-500/10 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-sky-200 flex items-center gap-1.5">
                    <Shield className="w-3.5 h-3.5" /> Garrison Status
                  </span>
                  <span className={hud.enlisted ? 'text-emerald-300 font-bold' : 'text-amber-300 font-semibold'}>
                    {hud.enlisted ? 'Enlisted Recruit' : 'Civilian'}
                  </span>
                </div>
                <p className="text-[11px] text-stone-300 leading-relaxed">
                  Army drills build <strong className="text-sky-200">Weapon Mastery XP</strong>, <strong className="text-emerald-200">Formation XP</strong> (stamina recovery &amp; Shield Wall readiness), and Garrison Reputation ({MAX_DAILY_TRAINING_TOTAL} drills/day). Hunt, delve caves, and complete contracts to earn Level XP and 10–30 Stat Points.
                </p>
                <div className="flex items-center justify-between px-2.5 py-1.5 rounded bg-black/25 border border-white/10 text-[11px] tabular-nums">
                  <span className="text-stone-300">Monthly Salary ({hud.rankInfo.title})</span>
                  <span className={hud.enlisted ? 'font-bold text-emerald-300' : 'text-amber-200'}>
                    {hud.enlisted ? `${hud.monthlySalary}g / mo` : '5g/mo (lowest) → 80g/mo (highest)'}
                  </span>
                </div>
                {!hud.enlisted && (
                  <div className="space-y-1.5 pt-1">
                    <div className="flex items-center justify-between text-[10.5px]">
                      <span className="font-semibold text-amber-200">Enlistment Perks · Choose ONE Kit Next</span>
                      <span className="text-sky-300 font-semibold">Includes +{ENLIST_ARMOR_BONUS} Armor</span>
                    </div>
                    <div className="grid grid-cols-1 gap-1 text-[10.5px] text-stone-300">
                      {ENLIST_STARTER_KITS.map((kit) => (
                        <div key={kit.id} className="px-2.5 py-1.5 rounded border border-white/10 bg-black/25 flex items-center justify-between gap-2">
                          <span className="font-semibold text-stone-100">{kit.title}</span>
                          <span className="text-[10px] text-stone-400">{kit.description}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {hud.enlisted && !hud.enlistKit && (
                  <div className="space-y-2 pt-1">
                    <div className="flex items-center justify-between text-[10.5px]">
                      <span className="font-semibold text-amber-200">Choose Your ONE Starter Weapon Kit</span>
                      <span className="text-sky-300 font-semibold">+{ENLIST_ARMOR_BONUS} Armor Active</span>
                    </div>
                    <div className="grid grid-cols-1 gap-1.5">
                      {ENLIST_STARTER_KITS.map((kit) => {
                        const active = selectedKit === kit.id;
                        return (
                          <button
                            key={kit.id}
                            type="button"
                            onClick={() => setSelectedKit(kit.id)}
                            className={`text-left px-2.5 py-2 rounded border transition-colors cursor-pointer ${
                              active
                                ? 'border-amber-400 bg-amber-500/20 text-amber-100'
                                : 'border-white/10 bg-black/25 hover:bg-white/10 text-stone-200'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-bold text-[11px]">{kit.title}</span>
                              <span className="text-[10px] font-semibold text-amber-300">
                                {active ? 'Selected' : 'Select'}
                              </span>
                            </div>
                            <p className="text-[10px] text-stone-300/90 mt-0.5">{kit.description}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
                {hud.enlisted && hud.enlistKit && (
                  <div className="flex items-center justify-between px-2.5 py-1.5 rounded bg-sky-950/40 border border-sky-400/25 text-[10.5px]">
                    <span className="text-stone-200">
                      Issued Kit: <strong className="text-amber-200">{issuedKit ? issuedKit.title : 'Garrison Issue'}</strong>
                    </span>
                    <span className="font-bold text-sky-300">+{hud.enlistArmorBonus} Armor</span>
                  </div>
                )}
                <div className="flex gap-2">
                  {!hud.enlisted ? (
                    <button
                      type="button"
                      onClick={() => onEnlist?.()}
                      className="flex-1 py-2.5 rounded bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-xs cursor-pointer"
                    >
                      Enlist in Garrison (+{ENLIST_ARMOR_BONUS} Armor &amp; Weapon Choice)
                    </button>
                  ) : !hud.enlistKit ? (
                    <button
                      type="button"
                      onClick={() => onClaimEnlistKit?.(selectedKit)}
                      className="flex-1 py-2.5 rounded bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-xs cursor-pointer"
                    >
                      Claim {chosenKit.shortLabel}
                    </button>
                  ) : (
                    <span className="flex-1 py-2 rounded text-center bg-emerald-500/15 border border-emerald-400/35 text-emerald-200 font-semibold text-xs">
                      Drilled Today: {hud.trainingSessionsToday}/{MAX_DAILY_TRAINING_TOTAL}
                    </span>
                  )}
                  {onOpenCharacter && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenCharacter();
                      }}
                      className="px-3 py-2 rounded bg-white/10 hover:bg-white/20 text-stone-100 font-semibold text-xs cursor-pointer whitespace-nowrap"
                    >
                      Stats &amp; Gear
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* EARL'S RAIDING PARTY (shown for both Earl Hakon & Captain Olaf) */}
          {(isEarl || isCaptain) && (
            <div className="space-y-2.5 pt-3 border-t border-white/10">
              <div
                className="p-3.5 rounded border space-y-2.5"
                style={{
                  borderColor: raidEligible ? 'rgba(52, 211, 153, 0.45)' : 'rgba(245, 158, 11, 0.35)',
                  backgroundColor: raidEligible ? 'rgba(18, 72, 54, 0.16)' : 'rgba(110, 68, 18, 0.12)',
                }}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-display font-bold text-sm text-amber-200 flex items-center gap-1.5">
                    <Anchor className="w-4 h-4 text-sky-300" />
                    <span>Earl&apos;s Raiding Party</span>
                  </span>
                  <span className="text-[10.5px] text-stone-300 tabular-nums">
                    ~{EARL_RAID_DURATION_MIN_DAYS}–{EARL_RAID_DURATION_MAX_DAYS}d voyage
                  </span>
                </div>
                <p className="text-[11px] text-stone-300 leading-relaxed">
                  Sail north with the Earl&apos;s warband on a month-long coastal raid for heavy gold, loot, exotic items, Reputation, and major combat XP.
                </p>
                <div className="grid grid-cols-3 gap-1.5 text-[10.5px] tabular-nums">
                  {raidChecks.map((c) => (
                    <div
                      key={c.label}
                      className={`px-2 py-1 rounded border text-center ${
                        c.ok
                          ? 'border-emerald-400/35 text-emerald-200 bg-emerald-500/10'
                          : 'border-white/10 text-stone-300 bg-black/25'
                      }`}
                    >
                      {c.label}: <strong>{c.text}</strong>
                    </div>
                  ))}
                </div>
                {!hud.joinedEarlParty ? (
                  <button
                    type="button"
                    disabled={!raidEligible}
                    onClick={() => onJoinEarlParty?.()}
                    className={`w-full py-2.5 rounded text-xs font-bold cursor-pointer ${
                      raidEligible
                        ? 'bg-emerald-400 hover:bg-emerald-300 text-stone-950'
                        : 'bg-white/5 text-stone-500 cursor-not-allowed'
                    }`}
                  >
                    {raidEligible ? "Join Earl's Raiding Party" : 'Requirements Not Met'}
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={!canDepartRaid}
                    onClick={() => onDepartEarlRaid?.()}
                    className={`w-full py-2.5 rounded text-xs font-bold tabular-nums cursor-pointer ${
                      canDepartRaid
                        ? 'bg-amber-400 hover:bg-amber-300 text-stone-950'
                        : 'bg-white/5 text-stone-500 cursor-not-allowed'
                    }`}
                  >
                    {hud.earlRaidCooldownDays > 0
                      ? `Warband Refitting (${hud.earlRaidCooldownDays}d left)`
                      : "Sail w/ Earl's Fleet (100 Men · 2 Ships)"}
                  </button>
                )}
              </div>
            </div>
          )}

          {/* EARL HAKON: Monthly Taxes, 20 Commissions, Standing & Earlship of Skagen */}
          {isEarl && (
            <div className="space-y-3 pt-3 border-t border-white/10">
              {/* Earl's 20 Commissions (150-360g Land / 420-700g Boat) */}
              {(() => {
                const activeTask = hud.activeEarlTaskId
                  ? EARL_TASKS.find((t) => t.id === hud.activeEarlTaskId) ?? null
                  : null;
                const completedSet = new Set(hud.completedEarlTaskIds ?? []);
                return (
                  <div className="p-3 rounded border border-amber-400/35 bg-amber-950/15 space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-display font-bold text-sm text-amber-200 flex items-center gap-1.5">
                        <Swords className="w-4 h-4 text-amber-300" />
                        <span>Earl&apos;s Commissions</span>
                      </span>
                      <span className="text-[10.5px] text-stone-300 tabular-nums">
                        {completedSet.size}/{EARL_TASKS.length} done
                      </span>
                    </div>
                    <p className="text-[10.5px] text-stone-300 leading-snug">
                      Hard contracts pay <strong className="text-amber-300">150–360g</strong>. Sea expeditions requiring a boat pay up to <strong className="text-sky-300">700g</strong>.
                    </p>

                    {activeTask && (() => {
                      const have = getEarlTaskProgressClient(hud, activeTask);
                      const ready = have >= activeTask.target;
                      const pct = Math.min(100, Math.round((have / activeTask.target) * 100));
                      return (
                        <div className="p-2.5 rounded border border-emerald-400/40 bg-emerald-950/20 space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <div className="text-xs font-bold text-amber-100 flex items-center gap-1.5 flex-wrap">
                                <span>Active: {activeTask.title}</span>
                                {activeTask.requiresBoat && (
                                  <span className="px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-200 text-[9px] font-semibold border border-sky-400/30">
                                    Boat
                                  </span>
                                )}
                              </div>
                              <p className="text-[10.5px] text-stone-300 mt-0.5">{activeTask.description}</p>
                            </div>
                            <span className="text-[11px] font-bold text-amber-300 tabular-nums shrink-0">
                              {activeTask.rewardGold}g
                            </span>
                          </div>
                          <div>
                            <div className="flex justify-between text-[10px] text-stone-300 mb-0.5 tabular-nums">
                              <span>Progress</span>
                              <span className={ready ? 'text-emerald-300 font-bold' : ''}>
                                {Math.min(have, activeTask.target)}/{activeTask.target}
                              </span>
                            </div>
                            <div className="h-1.5 rounded bg-black/50 overflow-hidden">
                              <div
                                className={`h-full transition-all ${ready ? 'bg-emerald-400' : 'bg-amber-400'}`}
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              disabled={!ready}
                              onClick={() => onCompleteEarlTask?.()}
                              className={`flex-1 py-1.5 rounded text-xs font-bold cursor-pointer ${
                                ready
                                  ? 'bg-emerald-400 hover:bg-emerald-300 text-stone-950'
                                  : 'bg-white/5 text-stone-500 cursor-not-allowed'
                              }`}
                            >
                              {ready ? `Turn In · +${activeTask.rewardGold}g` : 'In Progress'}
                            </button>
                            <button
                              type="button"
                              onClick={() => onAbandonEarlTask?.()}
                              className="px-2.5 py-1.5 rounded border border-white/15 text-[11px] text-stone-300 hover:bg-white/10 cursor-pointer"
                            >
                              Drop
                            </button>
                          </div>
                        </div>
                      );
                    })()}

                    <div className="max-h-52 overflow-y-auto viking-scroll divide-y divide-white/8 border border-white/10 rounded bg-black/25">
                      {EARL_TASKS.map((t) => {
                        const done = completedSet.has(t.id);
                        const isActive = hud.activeEarlTaskId === t.id;
                        const lockedRep = hud.reputation < (t.minRep ?? 0);
                        const lockedBoat = t.requiresBoat && !hud.hasShip;
                        const canAccept = !done && !isActive && !lockedRep && !lockedBoat;
                        return (
                          <div key={t.id} className={`flex items-center justify-between gap-2 px-2.5 py-2 text-[11px] ${lockedRep ? 'opacity-65' : ''}`}>
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className={`font-semibold truncate ${done ? 'text-emerald-300 line-through' : 'text-stone-100'}`}>
                                  {t.title}
                                </span>
                                <span
                                  className={`px-1.5 py-0.5 rounded text-[9px] font-semibold ${
                                    t.requiresBoat
                                      ? 'bg-sky-500/20 text-sky-200 border border-sky-400/30'
                                      : t.difficulty === 'Very Hard'
                                        ? 'bg-rose-500/20 text-rose-200 border border-rose-400/30'
                                        : 'bg-amber-500/20 text-amber-200 border border-amber-400/30'
                                  }`}
                                >
                                  {t.requiresBoat ? 'Boat' : t.difficulty}
                                </span>
                                {lockedRep && (
                                  <span className="px-1.5 py-0.5 rounded text-[9px] font-semibold bg-stone-700/70 text-stone-300 border border-white/10 tabular-nums">
                                    Req {(t.minRep ?? 0).toLocaleString()} Rep
                                  </span>
                                )}
                              </div>
                              <div className="text-[10px] text-stone-400 truncate mt-0.5">
                                {t.description}
                              </div>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <div className="text-right tabular-nums">
                                <div className="font-bold text-amber-300">{t.rewardGold}g</div>
                                <div className="text-[9.5px] text-sky-300">+{t.rewardRep} Rep</div>
                              </div>
                              {done ? (
                                <span className="text-[10px] font-semibold text-emerald-300 px-1.5">Done</span>
                              ) : isActive ? (
                                <span className="text-[10px] font-semibold text-amber-200 px-1.5">Active</span>
                              ) : (
                                <button
                                  type="button"
                                  disabled={!canAccept}
                                  onClick={() => onAcceptEarlTask?.(t.id)}
                                  className={`px-2 py-1 rounded text-[10px] font-bold cursor-pointer whitespace-nowrap ${
                                    canAccept
                                      ? t.requiresBoat
                                        ? 'bg-sky-400 hover:bg-sky-300 text-stone-950'
                                        : 'bg-amber-400 hover:bg-amber-300 text-stone-950'
                                      : 'bg-white/5 text-stone-500 cursor-not-allowed'
                                  }`}
                                >
                                  {lockedRep ? `${(t.minRep ?? 0).toLocaleString()} Rep` : lockedBoat ? 'Need Boat' : 'Accept'}
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })()}
              <div className="grid grid-cols-2 gap-2 text-xs tabular-nums">
                <div className="p-2.5 rounded border border-white/10 bg-white/[0.03]">
                  <div className="text-[10.5px] text-stone-400">Tax Month</div>
                  <div className="font-semibold text-stone-100 mt-0.5">
                    Month {hud.taxMonth} <span className="text-stone-500">(every {DAYS_PER_MONTH}d)</span>
                  </div>
                </div>
                <div className="p-2.5 rounded border border-white/10 bg-white/[0.03]">
                  <div className="text-[10.5px] text-stone-400">Monthly Rate</div>
                  <div className="font-semibold text-amber-300 mt-0.5">
                    {hud.ownsSkagenTitle ? '0g (Earl)' : `${hud.monthlyTaxRate}g / month`}
                  </div>
                </div>
                <div className="p-2.5 rounded border border-white/10 bg-white/[0.03]">
                  <div className="text-[10.5px] text-stone-400">Taxes Owed</div>
                  <div className={`font-semibold mt-0.5 ${hud.taxOwed > 0 ? 'text-red-300' : 'text-emerald-300'}`}>
                    {hud.taxOwed > 0 ? `${hud.taxOwed}g (${hud.taxDueDays}d left)` : 'Paid in Full'}
                  </div>
                </div>
                <div className="p-2.5 rounded border border-white/10 bg-white/[0.03]">
                  <div className="text-[10.5px] text-stone-400">Standing</div>
                  <div className="font-semibold text-sky-300 mt-0.5">
                    {hud.renown} Renown · {hud.taxPaidMonths} mo paid
                  </div>
                </div>
                <div className="p-2.5 rounded border border-white/10 bg-white/[0.03] col-span-2 flex items-center justify-between gap-2">
                  <div>
                    <div className="text-[10.5px] text-stone-400">Employee Payroll ({hud.employees.length} staff)</div>
                    <div className={`font-semibold mt-0.5 tabular-nums ${hud.wagesOwed > 0 ? 'text-red-300' : 'text-stone-200'}`}>
                      {hud.monthlyPayroll}g / month · {hud.wagesOwed > 0 ? `${hud.wagesOwed}g overdue` : 'Paid in Full'}
                    </div>
                  </div>
                  {hud.wagesOwed > 0 && onPayEmployeeWages && (
                    <button
                      onClick={onPayEmployeeWages}
                      disabled={hud.gold < hud.wagesOwed}
                      className={`px-3 py-1.5 rounded text-xs font-bold cursor-pointer ${
                        hud.gold >= hud.wagesOwed ? 'bg-emerald-500 text-stone-950 hover:bg-emerald-400' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                      }`}
                    >
                      Pay Wages
                    </button>
                  )}
                </div>
              </div>

              {!hud.ownsSkagenTitle ? (
                <>
                  <button
                    onClick={onPayTax}
                    disabled={hud.taxOwed <= 0 || hud.gold < hud.taxOwed}
                    className={`w-full py-2.5 rounded text-xs font-bold tabular-nums cursor-pointer ${
                      hud.taxOwed > 0 && hud.gold >= hud.taxOwed
                        ? 'bg-amber-400 hover:bg-amber-300 text-stone-950'
                        : 'bg-white/5 text-stone-500 cursor-not-allowed'
                    }`}
                  >
                    {hud.taxOwed > 0 ? `Pay Monthly Tax · ${hud.taxOwed}g` : 'No Taxes Currently Due'}
                  </button>

                  {showChallengeEarl && (
                    <div
                      className="p-3.5 rounded border border-rose-400/45 space-y-2"
                      style={{ backgroundColor: 'rgba(155, 38, 32, 0.14)' }}
                    >
                      <div className="flex items-center gap-1.5 font-display text-sm font-bold text-rose-200">
                        <Swords className="w-4 h-4 text-rose-300" />
                        <span>Challenge Earl Hakon</span>
                      </div>
                      <p className="text-xs text-stone-300 leading-relaxed">
                        Face Earl Hakon and his scaled Skagen garrison of Shield-Bearers, Berserkers, Archers, and Horsemen.
                      </p>
                      <div className="text-[11px] text-stone-300 tabular-nums">
                        Victory: +5,000g &amp; unlocks Claim Earlship ({EARLSHIP_PEOPLE_DISTRIBUTION_GOLD}g distributed to the people)
                      </div>
                      <button
                        onClick={() => {
                          onClose();
                          onChallengeEarl();
                        }}
                        disabled={!canChallengeEarl}
                        className={`w-full py-2 rounded text-xs font-bold tabular-nums cursor-pointer ${
                          canChallengeEarl
                            ? 'bg-rose-500 hover:bg-rose-400 text-white'
                            : 'bg-white/5 text-stone-500 cursor-not-allowed'
                        }`}
                      >
                        {hud.earlChallengeActive ? 'Challenge In Progress' : 'Challenge Earl Hakon'}
                      </button>
                    </div>
                  )}

                  {showClaimEarl && (
                    <div
                      className="p-3.5 rounded border border-amber-400/40 space-y-2"
                      style={{ backgroundColor: 'rgba(224, 174, 72, 0.08)' }}
                    >
                      <div className="flex items-center gap-1.5 font-display text-sm font-bold text-amber-300">
                        <Crown className="w-4 h-4" />
                        <span>Claim Earlship of Skagen</span>
                      </div>
                      <p className="text-xs text-stone-300 leading-relaxed">
                        Earl Hakon has yielded. Distribute <strong className="text-amber-200">{EARLSHIP_PEOPLE_DISTRIBUTION_GOLD}g</strong> to the people of Skagen to become the new Earl, waive monthly land taxes forever, and earn <strong className="text-amber-200">+260g</strong> monthly town tribute.
                      </p>
                      <button
                        onClick={onClaimEarlship}
                        className="w-full py-2 rounded text-xs font-bold tabular-nums cursor-pointer bg-amber-400 hover:bg-amber-300 text-stone-950"
                      >
                        Distribute {EARLSHIP_PEOPLE_DISTRIBUTION_GOLD}g &amp; Claim Earlship
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div
                  className="p-3.5 rounded border border-emerald-400/45 text-center space-y-1"
                  style={{ backgroundColor: 'rgba(52, 211, 153, 0.1)' }}
                >
                  <div className="flex items-center justify-center gap-1.5 font-display text-sm font-bold text-emerald-200">
                    <Crown className="w-4 h-4 text-amber-300" />
                    <span>Earl of Skagen</span>
                  </div>
                  <p className="text-xs text-stone-300">
                    You rule this trading town. Taxes are waived and monthly tribute flows to your purse.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* ORIK: EXOTIC GOODS ONLY (NO fish, feed, basic ore/wood, or fingerlings) */}
          {npc.isTraveling && (
            <div className="space-y-3 pt-3 border-t border-white/10">
              <div className="flex items-center justify-between text-xs text-stone-300 tabular-nums">
                <span className="flex items-center gap-1 text-teal-300 font-semibold">
                  <Sparkles className="w-3.5 h-3.5" /> Rotating Caravan Stock
                  {hud.merchantStock && (
                    <span className="text-[10px] text-stone-400 font-normal ml-1">
                      (Visit #{hud.merchantStock.visitNumber})
                    </span>
                  )}
                </span>
                <CoinDisplay gold={hud.gold} silver={hud.silver} size="xs" />
              </div>
              <div className="text-[11px] text-stone-400 tabular-nums">
                Sails out at dawn · Returns every 3 days · Sky-Iron Ingots: <strong className="text-sky-300">{hud.exoticIngots}</strong> · Spices: <strong className="text-amber-200">{hud.exoticSpices}</strong>
              </div>

              {/* Consistent Staple Supplies (always carried on every visit) */}
              <div className="space-y-1">
                <div className="text-[10.5px] font-semibold uppercase tracking-wide text-stone-400">Always-Stocked Staples</div>
                <div className="divide-y divide-white/8 border-t border-b border-white/10">
                  {MERCHANT_STAPLE_ITEMS.map((st) => {
                    const cost = Math.max(10, Math.round(st.baseCost * (1.35 - hud.merchantPriceMult * 0.35)));
                    const canBuy = hud.gold >= cost;
                    return (
                      <div key={st.id} className="flex items-center justify-between gap-2.5 py-2">
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-stone-100">{st.name}</div>
                          <p className="text-[10px] text-stone-400 leading-snug">{st.description}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onBuyMerchantStaple?.(st.id === 'firewood' ? 'firewood' : 'rations')}
                          disabled={!canBuy}
                          className={`px-3 py-1.5 rounded text-xs font-semibold tabular-nums whitespace-nowrap shrink-0 cursor-pointer ${
                            canBuy ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          {cost}g
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Rotating Ore & Exotic Goods */}
              <div className="space-y-1">
                <div className="text-[10.5px] font-semibold uppercase tracking-wide text-teal-300/90">Rotating Exotics &amp; Ore</div>
                <div className="divide-y divide-white/8 border-t border-b border-white/10">
                  {hud.merchantStock?.oreBundleAvailable && (
                    <div className="flex items-center justify-between gap-2.5 py-2.5">
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-stone-100">
                          Iron Ore Bundle (×{hud.merchantStock.oreBundleQty})
                        </div>
                        <p className="text-[10px] text-stone-400 mt-0.5">Fresh smeltery shipment on this caravan stop.</p>
                      </div>
                      {hud.merchantStock.oreBundleSold ? (
                        <span className="text-[11px] font-semibold text-stone-500 shrink-0">Sold Out</span>
                      ) : (() => {
                        const oreCost = Math.max(20, Math.round(hud.merchantStock.oreBundleCost * (1.35 - hud.merchantPriceMult * 0.35)));
                        const canBuy = hud.gold >= oreCost;
                        return (
                          <button
                            type="button"
                            onClick={() => onBuyMerchantOre?.()}
                            disabled={!canBuy}
                            className={`px-3 py-1.5 rounded text-xs font-semibold tabular-nums whitespace-nowrap shrink-0 cursor-pointer ${
                              canBuy ? 'bg-teal-400 text-stone-950 hover:bg-teal-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                            }`}
                          >
                            {oreCost}g
                          </button>
                        );
                      })()}
                    </div>
                  )}
                  {EXOTIC_GOODS.filter((item) =>
                    hud.merchantStock ? hud.merchantStock.exoticItemIds.includes(item.id) : item.id !== 'relic_saber' && item.id !== 'runic_scroll',
                  ).map((item) => {
                    const cost = exoticPrice(item.baseCost);
                    const ownedUnique =
                      (item.id === 'varangian_cloak' && hud.hasVarangianCloak) ||
                      (item.id === 'amber_brazier' && hud.ownedHouseFurniture.includes('amber_brazier'));
                    const canBuy = !ownedUnique && hud.gold >= cost;
                    return (
                      <div key={item.id} className="flex items-center justify-between gap-2.5 py-2.5">
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-100">
                            <span className="truncate">{item.name}</span>
                            <span className="text-[10px] text-teal-300/90 shrink-0">· {item.sellHint}</span>
                          </div>
                          <p className="text-[10.5px] text-stone-400 mt-0.5 leading-snug">{item.description}</p>
                        </div>
                        {ownedUnique ? (
                          <span className="text-[11px] font-semibold text-emerald-300 shrink-0">Owned</span>
                        ) : (
                          <button
                            onClick={() => onBuyMerchant(item.id)}
                            disabled={!canBuy}
                            className={`px-3 py-1.5 rounded text-xs font-semibold tabular-nums whitespace-nowrap shrink-0 cursor-pointer ${
                              canBuy
                                ? 'bg-teal-400 text-stone-950 hover:bg-teal-300'
                                : 'bg-white/5 text-stone-500 cursor-not-allowed'
                            }`}
                          >
                            {cost}g
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Rotating Weapons & Gear (Common -> Legendary; Mythical is NEVER sold) */}
              {hud.merchantStock && hud.merchantStock.gearOffers.length > 0 && (
                <div className="space-y-1.5 pt-2 border-t border-white/10">
                  <div className="text-[10.5px] font-semibold uppercase tracking-wide text-amber-200 flex items-center gap-1.5">
                    <Swords className="w-3.5 h-3.5" /> Rotating Arms &amp; Gear
                  </div>
                  <div className="divide-y divide-white/8 border-t border-b border-white/10">
                    {hud.merchantStock.gearOffers.map((offer) => {
                      const cost = Math.max(40, Math.round(offer.costGold * (1.35 - hud.merchantPriceMult * 0.35)));
                      const rDef = WEAPON_RARITY_DEFS[migrateWeaponRarity(offer.rarity)] ?? WEAPON_RARITY_DEFS.Common;
                      const canBuy = !offer.sold && hud.gold >= cost;
                      return (
                        <div key={offer.id} className="flex items-center justify-between gap-2 py-2">
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5 text-[11.5px] font-semibold text-stone-100">
                              <span className="truncate">{offer.name}</span>
                              <span className={`px-1.5 py-0.5 rounded border text-[8.5px] font-bold uppercase ${rDef.badgeClass}`}>
                                {offer.rarity}
                              </span>
                            </div>
                            <div className="text-[10px] text-stone-400 mt-0.5 tabular-nums">
                              {offer.weaponType.toUpperCase()} · {offer.damage} DMG
                            </div>
                          </div>
                          {offer.sold ? (
                            <span className="text-[10.5px] font-semibold text-stone-500 shrink-0">Sold</span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => onBuyMerchantGear?.(offer.id)}
                              disabled={!canBuy}
                              className={`px-2.5 py-1.5 rounded text-[11px] font-semibold tabular-nums whitespace-nowrap shrink-0 cursor-pointer ${
                                canBuy ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                              }`}
                            >
                              {cost.toLocaleString()}g
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Rotating Skill-Based Weapon Blueprints (NO fixed output tier/rank shown!) */}
              {(() => {
                const allMerchantBps = FORGE_BLUEPRINTS.filter((bp) => bp.merchantSold);
                const stockIds = hud.merchantStock?.blueprintIds ?? [];
                const rotatingBps = allMerchantBps.filter((bp) => stockIds.includes(bp.id));
                const ownedIds = hud.ownedBlueprintIds ?? [];
                const ownedCount = allMerchantBps.filter((bp) => ownedIds.includes(bp.id) || (bp.id === 'sunblade' && hud.hasRunicBlueprint)).length;
                return (
                  <div className="space-y-2 pt-2 border-t border-white/10">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-amber-200 flex items-center gap-1.5">
                        <Swords className="w-3.5 h-3.5" /> Rotating Blueprints
                      </span>
                      <span className="text-[11px] text-stone-300 tabular-nums">
                        Owned: <strong className="text-amber-300">{ownedCount}/{MAX_MERCHANT_BLUEPRINTS}</strong>
                      </span>
                    </div>
                    <p className="text-[10.5px] text-stone-400 leading-snug">
                      Output tier scales dynamically with your <strong className="text-amber-200">Blacksmithing Rank</strong> &amp; anvil performance (Common → Uncommon → Rare → Legendary → Mythical).
                    </p>
                    <div className="max-h-56 overflow-y-auto pr-1 divide-y divide-white/8 border-t border-b border-white/10">
                      {rotatingBps.map((bp) => {
                        const isOwned = ownedIds.includes(bp.id) || (bp.id === 'sunblade' && hud.hasRunicBlueprint);
                        const cost = getBlueprintMerchantPrice(bp.merchantCost ?? 240, hud.merchantPriceMult);
                        const canBuy = !isOwned && ownedCount < MAX_MERCHANT_BLUEPRINTS && hud.gold >= cost;
                        return (
                          <div key={bp.id} className="flex items-center justify-between gap-2 py-2">
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-1.5 text-[11.5px] font-semibold text-stone-100">
                                <span className="truncate">{bp.name}</span>
                              </div>
                              <div className="text-[10px] text-stone-400 mt-0.5 tabular-nums">
                                {bp.weaponType.toUpperCase()} · Base {bp.baseDamage} DMG · Smith Lv {bp.minSkill}
                              </div>
                            </div>
                            {isOwned ? (
                              <span className="text-[10.5px] font-semibold text-emerald-300 shrink-0">Owned</span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => onBuyBlueprint?.(bp.id)}
                                disabled={!canBuy}
                                className={`px-2.5 py-1.5 rounded text-[11px] font-semibold tabular-nums whitespace-nowrap shrink-0 cursor-pointer ${
                                  canBuy
                                    ? 'bg-amber-400 text-stone-950 hover:bg-amber-300'
                                    : 'bg-white/5 text-stone-500 cursor-not-allowed'
                                }`}
                              >
                                {cost.toLocaleString()}g
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })()}

              <div className="space-y-1">
                <div className="text-[11px] font-semibold text-stone-400">Sell Exotic Cargo to Orik</div>
                <div className="divide-y divide-white/8">
                  <div className="flex items-center justify-between py-2">
                    <div className="text-xs">
                      <span className="font-medium text-amber-200">God-Given Seed</span>
                      <span className="text-stone-400 ml-2 tabular-nums">({hud.godSeeds ?? 0})</span>
                      <div className="text-[9.5px] text-stone-400">Orik is the only merchant who buys this sacred seed.</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSellGodSeed?.()}
                      disabled={(hud.godSeeds ?? 0) <= 0}
                      className={`px-3 py-1.5 rounded text-xs font-semibold tabular-nums shrink-0 cursor-pointer ${
                        (hud.godSeeds ?? 0) > 0
                          ? 'bg-amber-400 text-stone-950 hover:bg-amber-300'
                          : 'bg-white/5 text-stone-500 cursor-not-allowed'
                      }`}
                    >
                      Sell · {GOD_SEED_ORIK_SELL_GOLD}g
                    </button>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <div className="text-xs">
                      <span className="font-medium text-stone-100">Saffron &amp; Silk Dyes</span>
                      <span className="text-stone-400 ml-2 tabular-nums">({hud.exoticSpices})</span>
                    </div>
                    <button
                      onClick={() => onSellMerchant('exotic_spice')}
                      disabled={hud.exoticSpices <= 0}
                      className={`px-3 py-1.5 rounded text-xs font-semibold tabular-nums cursor-pointer ${
                        hud.exoticSpices > 0
                          ? 'bg-amber-400 text-stone-950 hover:bg-amber-300'
                          : 'bg-white/5 text-stone-500 cursor-not-allowed'
                      }`}
                    >
                      Sell · {spiceSellUnit}g ea
                    </button>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <div className="text-xs">
                      <span className="font-medium text-stone-100">Raid Plunder Relics</span>
                      <span className="text-stone-400 ml-2 tabular-nums">({hud.inventory.plunder})</span>
                    </div>
                    <button
                      onClick={() => onSellMerchant('plunder')}
                      disabled={hud.inventory.plunder <= 0}
                      className={`px-3 py-1.5 rounded text-xs font-semibold tabular-nums cursor-pointer ${
                        hud.inventory.plunder > 0
                          ? 'bg-white/15 text-stone-100 hover:bg-white/25'
                          : 'bg-white/5 text-stone-500 cursor-not-allowed'
                      }`}
                    >
                      Sell · {plunderSellUnit}g ea
                    </button>
                  </div>
                </div>
              </div>
              <p className="text-[10.5px] text-stone-500">
                Regular fish, feed, timber, and ore are traded at Skagen&apos;s village stalls.
              </p>
            </div>
          )}

          {/* SINGLE WORKER BROKER (HALVOR) — 200g FINDER'S FEE · 50g/MO + FEED FUND */}
          {npcId === WORKER_BROKER_NPC_ID && onHireEmployee && (
            <div className="mt-3 p-3 rounded border border-emerald-400/30 bg-emerald-500/10 space-y-2.5 text-xs">
              <div>
                <div className="font-semibold text-emerald-200">
                  Labor Broker — Find Farmhands &amp; Livestock Tenders
                </div>
                <p className="text-[11px] text-stone-300 mt-0.5">
                  Pay Halvor a <span className="text-amber-300 font-semibold">200g finder&apos;s fee</span> per worker, then pay each worker <span className="text-amber-300 font-semibold">50g/month</span>. Unpaid workers stop working.
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(['farmhand', 'tender'] as EmployeeRole[]).map((role) => {
                  const def = EMPLOYEE_DEFS[role];
                  const count = hud.employees.filter((e) => e.role === role).length;
                  const disabled = count >= 2 || hud.gold < def.signFee;
                  return (
                    <button
                      key={role}
                      type="button"
                      onClick={() => onHireEmployee(role)}
                      disabled={disabled}
                      className={`px-2.5 py-1.5 rounded text-[11px] font-semibold cursor-pointer tabular-nums ${
                        !disabled ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                      }`}
                    >
                      {count >= 2
                        ? `${def.name} Max (2/2)`
                        : `Hire ${def.name} · ${def.signFee}g (${def.monthlySalary}g/mo)`}
                    </button>
                  );
                })}
              </div>

              {onGiveStaffFund && (
                <div className="pt-2 border-t border-emerald-400/20 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-amber-200">Staff Feed &amp; Supply Fund</span>
                    <span className={`font-bold tabular-nums ${hud.staffFundSilver >= MARKET_PRICES.feedBuy ? 'text-emerald-300' : 'text-amber-300'}`}>
                      {formatMoney(hud.staffFundSilver)}
                    </span>
                  </div>
                  <p className="text-[10.5px] text-stone-300">
                    Give your hired help money here to buy feed ({formatMoney(MARKET_PRICES.feedBuy)} each) for your animal barrels. Water is fetched free from the well.
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {[5, 20, 50].map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => onGiveStaffFund(amt)}
                        disabled={hud.gold < amt}
                        className={`px-2.5 py-1 rounded text-[11px] font-bold tabular-nums cursor-pointer ${
                          hud.gold >= amt ? 'bg-amber-400 text-stone-950 hover:bg-amber-300' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                        }`}
                      >
                        Give +{amt}g
                      </button>
                    ))}
                    {onWithdrawStaffFund && (
                      <button
                        type="button"
                        onClick={onWithdrawStaffFund}
                        disabled={hud.staffFundSilver <= 0}
                        className={`px-2.5 py-1 rounded text-[11px] font-semibold cursor-pointer ${
                          hud.staffFundSilver > 0 ? 'bg-white/15 text-stone-100 hover:bg-white/25' : 'bg-white/5 text-stone-500 cursor-not-allowed'
                        }`}
                      >
                        Withdraw
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* HUNTER'S CABIN STORAGE LOCKER (SVEN & BIRK — 10g every 28 days for Meat & Hides) */}
          {(npcId === 'hunter_sven' || npcId === 'hunter_birk') && onRentHunterStorage && (
            <div className="mt-3 p-3 rounded border border-amber-400/35 bg-amber-950/15 space-y-2.5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-amber-200">Hunter&apos;s Cabin Cold Locker</span>
                <span className="text-[10.5px] text-stone-300 tabular-nums">
                  {hud.hunterStorage.rented
                    ? hud.hunterStorage.overdue
                      ? 'Overdue (10g)'
                      : `${hud.hunterStorage.used}/${hud.hunterStorage.max} · ${hud.hunterStorage.daysLeft}d left`
                    : '10g / 28 days'}
                </span>
              </div>
              {(!hud.hunterStorage.rented || hud.hunterStorage.overdue) && (
                <button
                  type="button"
                  disabled={hud.gold < hud.hunterStorage.weeklyCost}
                  onClick={onRentHunterStorage}
                  className={`w-full py-2 rounded font-bold text-xs cursor-pointer ${
                    hud.gold >= hud.hunterStorage.weeklyCost
                      ? 'bg-amber-400 hover:bg-amber-300 text-stone-950'
                      : 'bg-white/5 text-stone-500 cursor-not-allowed'
                  }`}
                >
                  {hud.hunterStorage.overdue ? 'Pay Overdue Rent · 10g' : 'Rent Locker · 10g / 28 days'}
                </button>
              )}
              {hud.hunterStorage.rented && (
                <div className="space-y-1.5">
                  {(['meat', 'hides'] as const).map((kind) => {
                    const label = kind === 'meat' ? 'Raw Meat' : 'Animal Hides';
                    const bagQty = kind === 'meat' ? hud.inventory.meat : hud.inventory.hides;
                    const storedQty = kind === 'meat' ? hud.hunterStorage.meat : hud.hunterStorage.hides;
                    const canDep = !hud.hunterStorage.overdue && bagQty > 0 && hud.hunterStorage.used < hud.hunterStorage.max;
                    return (
                      <div key={kind} className="flex items-center justify-between gap-2 py-1 border-t border-white/10">
                        <div>
                          <div className="font-semibold text-stone-100">{label}</div>
                          <div className="text-[10px] text-stone-400 tabular-nums">
                            Bag: {bagQty} · Locker: {storedQty}
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            disabled={!canDep}
                            onClick={() => onDepositHunterStorage?.(kind, 1)}
                            className="px-2 py-1 rounded text-[10.5px] font-semibold bg-emerald-500/20 text-emerald-200 border border-emerald-400/35 disabled:opacity-35 cursor-pointer"
                          >
                            +1
                          </button>
                          <button
                            type="button"
                            disabled={!canDep}
                            onClick={() => onDepositHunterStorage?.(kind, bagQty)}
                            className="px-2 py-1 rounded text-[10.5px] font-semibold bg-emerald-500/20 text-emerald-200 border border-emerald-400/35 disabled:opacity-35 cursor-pointer"
                          >
                            Store All
                          </button>
                          <button
                            type="button"
                            disabled={storedQty <= 0}
                            onClick={() => onWithdrawHunterStorage?.(kind, 1)}
                            className="px-2 py-1 rounded text-[10.5px] font-semibold bg-white/10 text-stone-100 border border-white/20 disabled:opacity-35 cursor-pointer"
                          >
                            Take
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Forest-Edge Lumberjack Cabin: Erik & Tord — Buy & Sell Timber */}
          {(npcId === 'lumber_erik' || npcId === 'lumber_tord') && (
            <div className="pt-3 border-t border-white/10 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-amber-300">Timber &amp; Logging Yard</span>
                <span className="text-stone-400 tabular-nums">
                  Your Timber: {hud.inventory.wood ?? 0}
                </span>
              </div>
              <p className="text-[11px] text-stone-300 leading-relaxed">
                Seasoned pine &amp; oak logs hauled from the northern forest edge. Buy timber here directly (Blacksmith Torvald only buys timber—he doesn’t sell it).
              </p>
              <div className="grid grid-cols-3 gap-2">
                {[1, 5, 10].map((qty) => {
                  const totalCost = MARKET_PRICES.woodBuy * qty;
                  const purseSilver = hud.gold * SILVER_PER_GOLD + hud.silver;
                  const canAfford = purseSilver >= totalCost;
                  return (
                    <button
                      key={`buy_wood_${qty}`}
                      type="button"
                      disabled={!canAfford}
                      onClick={() => onBuyTimber?.(qty)}
                      className={`py-2 px-2 rounded text-[11px] font-bold tabular-nums cursor-pointer ${
                        canAfford
                          ? 'bg-emerald-500 hover:bg-emerald-400 text-stone-950'
                          : 'bg-white/5 text-stone-500 cursor-not-allowed'
                      }`}
                    >
                      Buy {qty} · {formatMoney(totalCost)}
                    </button>
                  );
                })}
              </div>
              <div className="grid grid-cols-2 gap-2">
                {[1, 5].map((qty) => {
                  const canSell = (hud.inventory.wood ?? 0) >= qty;
                  return (
                    <button
                      key={`sell_wood_${qty}`}
                      type="button"
                      disabled={!canSell}
                      onClick={() => onSellTimber?.(qty)}
                      className={`py-1.5 px-2 rounded text-[11px] font-semibold tabular-nums cursor-pointer ${
                        canSell
                          ? 'bg-amber-500/85 hover:bg-amber-400 text-stone-950'
                          : 'bg-white/5 text-stone-500 cursor-not-allowed'
                      }`}
                    >
                      Sell {qty} · +{formatMoney(MARKET_PRICES.woodSell * qty)}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-end gap-2 px-4 py-2.5 border-t border-white/10 shrink-0 bg-black/20 flex-wrap">
          {quickStore && (
            <button
              onClick={() => {
                onClose();
                onOpenVillageTab(quickStore.tab);
              }}
              className="px-4 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-bold cursor-pointer whitespace-nowrap"
            >
              {quickStore.label}
            </button>
          )}
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-stone-100 cursor-pointer whitespace-nowrap"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
