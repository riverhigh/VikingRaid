import { Coins, Crown, Landmark, Sparkles, Store, Swords, X } from 'lucide-react';
import {
  DAYS_PER_MONTH,
  EARL_CHALLENGE_REPUTATION,
  EARLSHIP_GOLD_COST,
  EARLSHIP_RENOWN_REQ,
  EXOTIC_GOODS,
  ExoticItemId,
  HudSnapshot,
  MARKET_PRICES,
  NpcId,
  REPUTATION_GAIN_MULT,
  VILLAGE_NPCS,
} from '../game/types';

interface NpcDialogModalProps {
  hud: HudSnapshot;
  npcId: NpcId;
  onClose: () => void;
  onFulfillRequest: () => void;
  onOpenVillageTab: (tab: HudSnapshot['initialTab']) => void;
  onBuyMerchant: (kind: ExoticItemId) => void;
  onSellMerchant: (kind: 'plunder' | 'exotic_spice') => void;
  onPayTax: () => void;
  onClaimEarlship: () => void;
  onChallengeEarl: () => void;
}

export function NpcDialogModal({
  hud,
  npcId,
  onClose,
  onFulfillRequest,
  onOpenVillageTab,
  onBuyMerchant,
  onSellMerchant,
  onPayTax,
  onClaimEarlship,
  onChallengeEarl,
}: NpcDialogModalProps) {
  const npc = VILLAGE_NPCS.find((n) => n.id === npcId);
  if (!npc) return null;

  const isEarl = npcId === 'earl_hakon';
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
    Math.max(40, Math.round(baseCost * (1.5 - hud.merchantPriceMult * 0.5)));
  const spiceSellUnit = Math.round(185 * Math.max(1.0, hud.merchantPriceMult));
  const plunderSellUnit = Math.max(
    MARKET_PRICES.plunderSell,
    Math.round(MARKET_PRICES.plunderSell * Math.max(1.1, hud.merchantPriceMult + 0.18)),
  );

  const canClaimEarl =
    !hud.ownsSkagenTitle &&
    hud.taxOwed <= 0 &&
    hud.renown >= EARLSHIP_RENOWN_REQ &&
    hud.gold >= EARLSHIP_GOLD_COST;

  const repPct = Math.max(
    0,
    Math.min(100, (hud.reputation / EARL_CHALLENGE_REPUTATION) * 100),
  );
  const canChallengeEarl =
    !hud.ownsSkagenTitle &&
    hud.reputation >= EARL_CHALLENGE_REPUTATION &&
    !hud.earlChallengeActive;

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
      style={{ backgroundColor: 'rgba(8, 12, 16, 0.76)' }}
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
              {isEarl && <Landmark className="w-4 h-4 text-amber-300" />}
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

          {/* EARL HAKON: Monthly Taxes, Standing & Earlship of Skagen */}
          {isEarl && (
            <div className="space-y-3 pt-3 border-t border-white/10">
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
              </div>

              {/* Reputation Progress & Source Log (1,000,000 Rep gates Earl Challenge) */}
              <div
                className="p-3 rounded border border-rose-400/35 space-y-2"
                style={{ backgroundColor: 'rgba(130, 32, 36, 0.14)' }}
              >
                <div className="flex items-center justify-between gap-2 text-xs tabular-nums">
                  <span className="font-semibold text-rose-200 flex items-center gap-1.5">
                    <Swords className="w-3.5 h-3.5 text-rose-300" />
                    <span>Reputation</span>
                  </span>
                  <span className="text-stone-200 font-semibold">
                    {hud.reputation.toLocaleString()} / {EARL_CHALLENGE_REPUTATION.toLocaleString()}
                  </span>
                </div>
                <div className="h-1.5 rounded-sm bg-black/55 overflow-hidden">
                  <div
                    className="h-full bg-rose-400 transition-all duration-150"
                    style={{ width: `${repPct}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[10.5px] text-stone-400">
                  <span>Earned from raids, defense, exotic trades &amp; requests</span>
                  <span className="tabular-nums shrink-0 text-stone-300">×{REPUTATION_GAIN_MULT}</span>
                </div>
                {hud.reputationLog.length > 0 && (
                  <div className="pt-1.5 border-t border-white/10 space-y-1">
                    <div className="text-[10px] font-semibold text-stone-400 uppercase tracking-wide">
                      Recent Reputation Log
                    </div>
                    {hud.reputationLog.slice(0, 5).map((entry, idx) => (
                      <div
                        key={`${entry.day}-${entry.source}-${idx}`}
                        className="flex items-center justify-between gap-2 text-[10.5px] tabular-nums text-stone-300"
                      >
                        <span className="truncate">{entry.source}</span>
                        <span className="shrink-0 text-emerald-300">
                          +{entry.amount.toLocaleString()} <span className="text-stone-500">· D{entry.day}</span>
                        </span>
                      </div>
                    ))}
                  </div>
                )}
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

                  <div
                    className="p-3.5 rounded border border-rose-400/45 space-y-2"
                    style={{ backgroundColor: 'rgba(155, 38, 32, 0.14)' }}
                  >
                    <div className="flex items-center gap-1.5 font-display text-sm font-bold text-rose-200">
                      <Swords className="w-4 h-4 text-rose-300" />
                      <span>Challenge Earl Hakon</span>
                    </div>
                    <p className="text-xs text-stone-300 leading-relaxed">
                      Face Earl Hakon and his scaled Skagen garrison of Shield-Bearers, Berserkers, Archers, and Horsemen to seize the town by force.
                    </p>
                    <div className="text-[11px] text-stone-300 tabular-nums">
                      Req: {EARL_CHALLENGE_REPUTATION.toLocaleString()} Reputation · Victory: Earlship + 5,000g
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
                      {hud.earlChallengeActive
                        ? 'Challenge In Progress'
                        : hud.reputation >= EARL_CHALLENGE_REPUTATION
                          ? 'Challenge Earl Hakon'
                          : `Need ${(EARL_CHALLENGE_REPUTATION - hud.reputation).toLocaleString()} More Rep`}
                    </button>
                  </div>

                  <div
                    className="p-3.5 rounded border border-amber-400/40 space-y-2"
                    style={{ backgroundColor: 'rgba(224, 174, 72, 0.08)' }}
                  >
                    <div className="flex items-center gap-1.5 font-display text-sm font-bold text-amber-300">
                      <Crown className="w-4 h-4" />
                      <span>Claim Earlship of Skagen</span>
                    </div>
                    <p className="text-xs text-stone-300 leading-relaxed">
                      Waives monthly land taxes forever and pays <strong className="text-amber-200">+260g</strong> monthly town tribute directly to you.
                    </p>
                    <div className="text-[11px] text-stone-300 tabular-nums">
                      Req: {EARLSHIP_GOLD_COST.toLocaleString()}g · {EARLSHIP_RENOWN_REQ} Renown · Taxes Paid
                    </div>
                    <button
                      onClick={onClaimEarlship}
                      disabled={!canClaimEarl}
                      className={`w-full py-2 rounded text-xs font-bold tabular-nums cursor-pointer ${
                        canClaimEarl
                          ? 'bg-amber-400 hover:bg-amber-300 text-stone-950'
                          : 'bg-white/5 text-stone-500 cursor-not-allowed'
                      }`}
                    >
                      Claim Earlship · {EARLSHIP_GOLD_COST.toLocaleString()}g
                    </button>
                  </div>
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
                  <Sparkles className="w-3.5 h-3.5" /> Exotic Goods Only
                </span>
                <span className="flex items-center gap-1 text-amber-300 font-semibold">
                  <Coins className="w-3.5 h-3.5" /> {hud.gold.toLocaleString()}g
                </span>
              </div>
              <div className="text-[11px] text-stone-400 tabular-nums">
                Departing in ~{Math.ceil(hud.merchantTimeLeft / 60)} min · Sky-Iron Ingots: <strong className="text-sky-300">{hud.exoticIngots}</strong> · Spices: <strong className="text-amber-200">{hud.exoticSpices}</strong>
              </div>

              <div className="divide-y divide-white/8 border-t border-b border-white/10">
                {EXOTIC_GOODS.map((item) => {
                  const cost = exoticPrice(item.baseCost);
                  const ownedUnique =
                    (item.id === 'runic_scroll' && hud.hasRunicBlueprint) ||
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

              <div className="space-y-1">
                <div className="text-[11px] font-semibold text-stone-400">Sell Exotic Cargo to Orik</div>
                <div className="divide-y divide-white/8">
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
