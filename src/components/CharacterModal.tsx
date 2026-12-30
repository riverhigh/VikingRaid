import { useEffect, useState } from 'react';
import { BookOpen, Check, Coins, Crown, Flame, Shield, Sparkles, Swords, X } from 'lucide-react';
import { CoinDisplay } from './CoinDisplay';
import {
  ARMOR_DEFS,
  BASE_FARM_PLOTS,
  MAX_FARM_PLOTS,
  ARMOR_STAT_BONUSES,
  BOOTS_DEFS,
  BootsId,
  CombatStatKey,
  computeRitualBackfireChance,
  EARL_RAID_MIN_AGE,
  EARL_RAID_REQ_STATS,
  FATHER_LETTER_DECODED_MESSAGE,
  FATHER_LETTER_LINES,
  FATHER_LETTER_POSTSCRIPT,
  formatStatBonusSummary,
  formationXpForNext,
  GAUNTLETS_DEFS,
  GauntletsId,
  GOD_SEED_ORIK_SELL_GOLD,
  GOD_SEED_WATERINGS_REQUIRED,
  HELMET_DEFS,
  HelmetId,
  HudSnapshot,
  MASTERY_KEYS,
  MASTERY_META,
  masteryXpForNext,
  MAX_DAILY_TRAINING_TOTAL,
  MAX_STAT_LEVEL,
  migrateWeaponRarity,
  NORSE_RITUAL_DEFS,
  NorseRitualId,
  SHRINE_BLESSING_DEFS,
  STAT_KEYS,
  STAT_META,
  WEAPON_RARITY_DEFS,
  WEAPON_STAT_BONUSES,
  WEAPONS,
} from '../game/types';

interface CharacterModalProps {
  hud: HudSnapshot;
  initialTab?: 'stats' | 'journal';
  onBuyOrEquipGear: (slot: 'helmet' | 'boots' | 'gauntlets', id: string) => void;
  onAllocateStat: (stat: CombatStatKey, amount?: number) => void;
  onCastRitual: (ritualId: NorseRitualId) => void;
  onDecodeFatherNote?: () => void;
  onClose: () => void;
}

export function CharacterModal({
  hud,
  initialTab = 'stats',
  onBuyOrEquipGear,
  onAllocateStat,
  onCastRitual,
  onDecodeFatherNote,
  onClose,
}: CharacterModalProps) {
  const [activeTab, setActiveTab] = useState<'stats' | 'journal'>(initialTab);
  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);
  const totalStats = {
    str: hud.stats.str + hud.statBonuses.str,
    def: hud.stats.def + hud.statBonuses.def,
    spd: hud.stats.spd + hud.statBonuses.spd,
    dex: hud.stats.dex + hud.statBonuses.dex,
    int: (hud.stats.int ?? 10) + (hud.statBonuses.int ?? 0),
  };

  const levelXpNeed = Math.max(1, hud.playerXpNext ?? 100);
  const levelXpPct = Math.max(0, Math.min(100, ((hud.playerXp ?? 0) / levelXpNeed) * 100));
  const focusCur = Math.round(hud.focus ?? 0);
  const focusMax = Math.max(1, Math.round(hud.maxFocus ?? 100));
  const focusPct = Math.max(0, Math.min(100, (focusCur / focusMax) * 100));
  const formLv = hud.formationLevel ?? 1;
  const formXp = hud.formationXp ?? 0;
  const formNeed = formationXpForNext(formLv);
  const formPct = Math.max(0, Math.min(100, (formXp / Math.max(1, formNeed)) * 100));
  const activeBlessing = hud.shrineBlessing ? SHRINE_BLESSING_DEFS[hud.shrineBlessing] : null;
  const unspentPoints = hud.statPoints ?? 0;

  const equippedCrafted = hud.equippedCraftedId
    ? hud.craftedWeapons.find((c) => c.id === hud.equippedCraftedId && c.weaponType === hud.weapon) ?? null
    : null;
  const rarityLabel = equippedCrafted ? WEAPON_RARITY_DEFS[migrateWeaponRarity(equippedCrafted.rarity)].label : null;

  const requirements = [
    { label: 'Enlisted at Barracks', ok: hud.enlisted, text: hud.enlisted ? 'Yes' : 'No' },
    { label: 'Age', ok: hud.age >= EARL_RAID_MIN_AGE, text: `${hud.age}/${EARL_RAID_MIN_AGE}` },
    { label: 'STR', ok: totalStats.str >= EARL_RAID_REQ_STATS.str, text: `${totalStats.str}/${EARL_RAID_REQ_STATS.str}` },
    { label: 'DEF', ok: totalStats.def >= EARL_RAID_REQ_STATS.def, text: `${totalStats.def}/${EARL_RAID_REQ_STATS.def}` },
    { label: 'SPD', ok: totalStats.spd >= EARL_RAID_REQ_STATS.spd, text: `${totalStats.spd}/${EARL_RAID_REQ_STATS.spd}` },
    { label: 'DEX', ok: totalStats.dex >= EARL_RAID_REQ_STATS.dex, text: `${totalStats.dex}/${EARL_RAID_REQ_STATS.dex}` },
    { label: 'INT', ok: totalStats.int >= (EARL_RAID_REQ_STATS.int ?? 10), text: `${totalStats.int}/${EARL_RAID_REQ_STATS.int ?? 10}` },
  ];
  const allMet = requirements.every((r) => r.ok);

  const slots: {
    slot: 'helmet' | 'boots' | 'gauntlets';
    title: string;
    currentId: string;
    ownedIds: string[];
    defs: Record<string, { id: string; name: string; cost: number; bonuses: Record<string, number | undefined>; description: string }>;
  }[] = [
    {
      slot: 'helmet',
      title: 'Helmet',
      currentId: hud.helmet,
      ownedIds: hud.ownedHelmets,
      defs: HELMET_DEFS as unknown as Record<string, { id: string; name: string; cost: number; bonuses: Record<string, number | undefined>; description: string }>,
    },
    {
      slot: 'boots',
      title: 'Boots',
      currentId: hud.boots,
      ownedIds: hud.ownedBoots,
      defs: BOOTS_DEFS as unknown as Record<string, { id: string; name: string; cost: number; bonuses: Record<string, number | undefined>; description: string }>,
    },
    {
      slot: 'gauntlets',
      title: 'Gauntlets',
      currentId: hud.gauntlets,
      ownedIds: hud.ownedGauntlets,
      defs: GAUNTLETS_DEFS as unknown as Record<string, { id: string; name: string; cost: number; bonuses: Record<string, number | undefined>; description: string }>,
    },
  ];

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(8, 12, 16, 0.78)' }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[92dvh] flex flex-col rounded-xl border border-white/15 text-[#f2ede4] overflow-hidden shadow-2xl"
        style={{ backgroundColor: 'rgba(16, 22, 29, 0.98)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <div>
            <h2 className="font-display text-xl text-amber-300 tracking-wide flex items-center gap-2">
              <Shield className="w-5 h-5" />
              <span>Character &amp; Combat Stats</span>
            </h2>
            <p className="text-xs text-stone-400 mt-0.5 tabular-nums">
              {hud.leaderName} · Age {hud.age} · {hud.enlisted ? 'Skagen Garrison Recruit' : 'Civilian'}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <CoinDisplay gold={hud.gold} silver={hud.silver} size="sm" />
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded hover:bg-white/10 text-stone-300 cursor-pointer"
              aria-label="Close character panel"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Clean 2-tab bar so Journal is unmistakable */}
        <div className="flex border-b border-white/10 bg-black/25 px-3 pt-2 gap-1.5">
          <button
            type="button"
            onClick={() => setActiveTab('stats')}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-t text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === 'stats'
                ? 'bg-[#10161d] text-amber-200 border border-b-0 border-white/15'
                : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Stats &amp; Gear</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('journal')}
            className={`relative flex items-center gap-1.5 px-3.5 py-2 rounded-t text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === 'journal'
                ? 'bg-[#10161d] text-amber-200 border border-b-0 border-white/15'
                : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Journal &amp; Key Items</span>
            {hud.fatherNoteRevealPending && !hud.fatherNoteDecoded && (
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            )}
          </button>
        </div>

        <div className="p-3.5 sm:p-4 space-y-4 min-h-0 flex-1 overflow-y-auto viking-scroll">
          {activeTab === 'stats' && (
          <>
          {/* Viking Rank Progression */}
          <div className="p-3.5 rounded-md border border-amber-400/30 bg-amber-500/[0.06] space-y-2.5">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <Crown className="w-4 h-4 text-amber-300 shrink-0" />
                  <span className="font-display text-base font-bold text-amber-200 tracking-wide">
                    {hud.rankInfo.title}
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-300/80">
                    Rank {hud.rankInfo.tierIndex + 1}/7
                  </span>
                </div>
                <p className="text-[11px] text-stone-300 mt-0.5">{hud.rankInfo.subtitle}</p>
              </div>
              {hud.rankInfo.nextTitle && (
                <span className="text-[10px] font-semibold text-stone-300 whitespace-nowrap tabular-nums">
                  {hud.rankInfo.nextProgressPct}% → {hud.rankInfo.nextTitle}
                </span>
              )}
            </div>

            <div className="text-[10.5px] text-amber-100/85 bg-black/25 rounded px-2.5 py-1.5 border border-white/10">
              {hud.rankInfo.perks}
            </div>
            <div className="flex items-center justify-between text-[11px] tabular-nums px-2.5 py-1.5 rounded border border-white/10 bg-white/[0.03]">
              <span className="text-stone-300 flex items-center gap-1.5">
                <Coins className="w-3.5 h-3.5 text-amber-300" />
                Garrison Salary
              </span>
              <span className={hud.enlisted ? 'font-bold text-emerald-300' : 'text-stone-400'}>
                {hud.enlisted ? `${hud.monthlySalary}g / month` : 'Enlist for 5g–80g / mo'}
              </span>
            </div>

            {hud.rankInfo.nextTitle && (
              <div className="space-y-1.5">
                <div className="h-1.5 w-full bg-white/10 rounded overflow-hidden">
                  <div
                    className="h-full bg-amber-400 transition-all duration-300"
                    style={{ width: `${Math.max(0, Math.min(100, hud.rankInfo.nextProgressPct))}%` }}
                  />
                </div>
                {hud.rankInfo.nextSummary && (
                  <p className="text-[10.5px] text-stone-400">{hud.rankInfo.nextSummary}</p>
                )}
                {hud.rankInfo.requirements.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 pt-0.5">
                    {hud.rankInfo.requirements.map((req, idx) => (
                      <div
                        key={idx}
                        className={`flex items-center justify-between gap-1.5 px-2 py-1 rounded text-[10px] border ${
                          req.met
                            ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200'
                            : 'border-white/10 bg-white/[0.02] text-stone-300'
                        }`}
                      >
                        <span className="flex items-center gap-1 min-w-0 truncate">
                          {req.met ? (
                            <Check className="w-3 h-3 text-emerald-300 shrink-0" />
                          ) : (
                            <span className="w-1.5 h-1.5 rounded-full bg-stone-500 shrink-0" />
                          )}
                          <span className="truncate">{req.label}</span>
                        </span>
                        {req.progress && (
                          <span className="tabular-nums text-[9.5px] opacity-85 shrink-0">{req.progress}</span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Level & XP Progression + Focus Pool */}
          <div className="p-3.5 rounded-md border border-sky-400/30 bg-sky-500/[0.06] space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display text-base font-bold text-white tabular-nums">
                    Level {hud.playerLevel}
                  </span>
                  {unspentPoints > 0 && (
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-400 text-stone-950 tabular-nums">
                      {unspentPoints} Stat Points
                    </span>
                  )}
                </div>
                <p className="text-[10.5px] text-stone-300 mt-0.5">
                  Earn XP from hunting, caves, bandits, raids &amp; contracts to gain 10–30 Stat Points per level.
                </p>
              </div>
              <span className="text-[10.5px] text-sky-200 font-semibold tabular-nums whitespace-nowrap">
                {hud.playerXp ?? 0}/{levelXpNeed} XP
              </span>
            </div>
            <div className="h-1.5 rounded-sm bg-black/60 overflow-hidden">
              <div
                className="h-full bg-sky-400 transition-all duration-200"
                style={{ width: `${levelXpPct}%` }}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-0.5">
              <div className="p-2 rounded border border-indigo-400/25 bg-black/25 space-y-1">
                <div className="flex items-center justify-between text-[10.5px] tabular-nums">
                  <span className="text-indigo-200 font-semibold">Focus / Mana</span>
                  <span className="text-stone-200">{focusCur}/{focusMax}</span>
                </div>
                <div className="h-1 rounded-sm bg-black/60 overflow-hidden">
                  <div className="h-full bg-indigo-400 transition-all duration-200" style={{ width: `${focusPct}%` }} />
                </div>
              </div>
              <div className="p-2 rounded border border-emerald-400/25 bg-black/25 space-y-1">
                <div className="flex items-center justify-between text-[10.5px] tabular-nums">
                  <span className="text-emerald-200 font-semibold">Formation Lv. {formLv}</span>
                  <span className="text-stone-300">{formXp}/{formNeed} XP</span>
                </div>
                <div className="h-1 rounded-sm bg-black/60 overflow-hidden">
                  <div className="h-full bg-emerald-400 transition-all duration-200" style={{ width: `${formPct}%` }} />
                </div>
              </div>
            </div>
            {activeBlessing && (
              <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded border border-amber-300/35 bg-amber-500/10 text-[10.5px]">
                <span className="flex items-center gap-1.5 text-amber-200 font-semibold">
                  <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                  <span>{activeBlessing.name}</span>
                </span>
                <span className="text-stone-200 tabular-nums whitespace-nowrap">
                  {hud.shrineBlessingDaysLeft}d left
                </span>
              </div>
            )}
          </div>

          {/* 5 Core Combat Stats (Manual Point Allocation) */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-stone-200 uppercase tracking-wide">Core Attributes</span>
              <span className="text-stone-400 tabular-nums">
                Army drills today: <strong className="text-amber-300">{hud.trainingSessionsToday}/{MAX_DAILY_TRAINING_TOTAL}</strong>
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {STAT_KEYS.map((key) => {
                const meta = STAT_META[key];
                const base = hud.stats[key] ?? 10;
                const bonus = hud.statBonuses[key] ?? 0;
                const canAdd1 = unspentPoints >= 1;
                const canAdd5 = unspentPoints >= 5;
                const milestone = Math.max(100, Math.ceil((base + 1) / 100) * 100);
                const fillPct = Number.isFinite(MAX_STAT_LEVEL)
                  ? Math.max(0, Math.min(100, (base / MAX_STAT_LEVEL) * 100))
                  : Math.max(0, Math.min(100, (base / milestone) * 100));
                return (
                  <div
                    key={key}
                    className="p-3 rounded border border-white/10 bg-white/[0.03] space-y-1.5"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs font-bold tracking-wide text-stone-100">
                        {meta.label}
                      </span>
                      <span className="text-sm font-bold tabular-nums text-white">
                        {base}
                        {bonus > 0 && (
                          <span className="ml-1 text-xs font-semibold text-amber-300">(+{bonus})</span>
                        )}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-sm bg-black/60 overflow-hidden">
                      <div
                        className="h-full transition-all duration-200"
                        style={{ width: `${fillPct}%`, backgroundColor: meta.barColor }}
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2 text-[10px] text-stone-400">
                      <span className="truncate">{meta.desc}</span>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          disabled={!canAdd1}
                          onClick={() => onAllocateStat(key, 1)}
                          className={`px-2 py-0.5 rounded font-bold text-[10px] tabular-nums transition-colors ${
                            canAdd1
                              ? 'bg-amber-400 hover:bg-amber-300 text-stone-950 cursor-pointer'
                              : 'bg-white/5 text-stone-600 cursor-not-allowed'
                          }`}
                        >
                          +1
                        </button>
                        {unspentPoints >= 5 && (
                          <button
                            type="button"
                            disabled={!canAdd5}
                            onClick={() => onAllocateStat(key, 5)}
                            className={`px-1.5 py-0.5 rounded font-bold text-[10px] tabular-nums transition-colors ${
                              canAdd5
                                ? 'bg-amber-500/25 hover:bg-amber-500/40 text-amber-200 border border-amber-400/40 cursor-pointer'
                                : 'bg-white/5 text-stone-600 cursor-not-allowed'
                            }`}
                          >
                            +5
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Norse Magic & Rituals (Unlocked via 28-Day Shrine Pilgrimage + Hidden Scroll; cast via Radial Weapon Dial) */}
          <div className="space-y-2.5 pt-2 border-t border-white/10">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-stone-200 uppercase tracking-wide flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-indigo-300" />
                <span>Norse Magic &amp; Rituals</span>
              </span>
              {hud.magicUnlocked ? (
                <span className="text-indigo-200 tabular-nums text-[10.5px]">
                  INT {totalStats.int} · Mana {focusCur}/{focusMax}
                </span>
              ) : (
                <span className="text-amber-200 tabular-nums text-[10.5px]">
                  Pilgrimage {hud.shrinePrayDays ?? 0}/28d
                </span>
              )}
            </div>
            {!hud.magicUnlocked ? (
              <div className="p-3 rounded border border-amber-400/25 bg-amber-950/15 space-y-1.5 text-[11px] text-stone-300">
                <div className="font-semibold text-amber-200">
                  {hud.magicScrollRevealed
                    ? 'Hidden Scroll Revealed!'
                    : 'Magic Sealed — Shrine Pilgrimage Required'}
                </div>
                <p className="leading-snug text-stone-300">
                  {hud.magicScrollRevealed
                    ? 'Travel to the far northern ruins (near x:-18, z:-166) and read the glowing Hidden Scroll to awaken Seiðr, Galdr, and Rune magic plus your Mana bar.'
                    : `Pray once per day at Spirit Shrines (${hud.shrinePrayDays ?? 0}/28 days completed). After 28 days, a clue reveals the Hidden Scroll that unlocks spells and your Mana bar.`}
                </p>
              </div>
            ) : (
              <>
                {(hud.runicWardTimer ?? 0) > 0 && (
                  <div className="px-2.5 py-1.5 rounded border border-indigo-400/35 bg-indigo-500/15 text-[10.5px] text-indigo-100 tabular-nums">
                    Runic Ward active ({Math.ceil(hud.runicWardTimer ?? 0)}s left — 35% damage reduction)
                  </div>
                )}
                <p className="text-[10.5px] text-indigo-200/85">
                  Cast spells directly from your <strong className="text-amber-200">Radial Weapon Dial</strong>. Intelligence expands Max Mana, boosts potency, and lowers backfire risk.
                </p>
                <div className="grid grid-cols-1 gap-1.5">
                  {(Object.keys(NORSE_RITUAL_DEFS) as NorseRitualId[]).map((rid) => {
                    const def = NORSE_RITUAL_DEFS[rid];
                    const backfirePct = Math.round(
                      computeRitualBackfireChance(totalStats.int, def.baseBackfirePct) * 100,
                    );
                    return (
                      <div
                        key={rid}
                        className="flex items-center justify-between gap-2.5 px-2.5 py-2 rounded border border-white/10 bg-white/[0.03]"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-xs font-bold text-stone-100">{def.name}</span>
                            <span className="text-[9.5px] px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-200 border border-indigo-400/30">
                              {def.school}
                            </span>
                          </div>
                          <p className="text-[10px] text-stone-400 mt-0.5">{def.description}</p>
                        </div>
                        <div className="text-right text-[9.5px] tabular-nums shrink-0 text-stone-400">
                          <div className="text-indigo-200 font-semibold">{def.focusCost} Mana</div>
                          <div className={backfirePct >= 25 ? 'text-rose-300' : backfirePct >= 12 ? 'text-amber-300' : 'text-emerald-300'}>
                            {backfirePct}% risk
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>

          {/* Weapon Mastery Tracks (Lv. 1–100) */}
          <div className="space-y-2.5 pt-2 border-t border-white/10">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-stone-200 uppercase tracking-wide">Weapon Mastery</span>
              <span className="text-stone-400 tabular-nums">Quiver: <strong className="text-amber-300">{hud.arrows}</strong> arrows</span>
            </div>
            <div className="grid grid-cols-1 gap-2">
              {MASTERY_KEYS.map((key) => {
                const meta = MASTERY_META[key];
                const lv = hud.mastery?.[key] ?? 1;
                const xp = hud.masteryXp?.[key] ?? 0;
                const need = masteryXpForNext(lv);
                const pct = Math.max(0, Math.min(100, (xp / Math.max(1, need)) * 100));
                const drilled = (hud.trainedMasteriesToday ?? []).includes(key);
                return (
                  <div
                    key={key}
                    className="p-2.5 rounded border border-white/10 bg-white/[0.03] space-y-1.5"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs font-bold tracking-wide text-stone-100">
                        {meta.label}
                        {drilled && (
                          <span className="ml-1.5 text-[9.5px] font-semibold text-emerald-300">· Drilled</span>
                        )}
                      </span>
                      <span className="text-xs font-bold tabular-nums text-amber-300">Lv. {lv}</span>
                    </div>
                    <div className="h-1.5 rounded-sm bg-black/60 overflow-hidden">
                      <div
                        className="h-full transition-all duration-200"
                        style={{ width: `${pct}%`, backgroundColor: meta.barColor }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[10px] text-stone-400 tabular-nums">
                      <span className="truncate pr-2">{meta.desc}</span>
                      <span className="shrink-0">{xp}/{need} XP</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Current Weapon & Armor Bonus Summary */}
          <div className="p-3 rounded border border-white/10 bg-white/[0.03] space-y-1.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-stone-300">
                <Swords className="w-3.5 h-3.5 text-amber-300" />
                <span>Weapon: <strong className="text-white">{equippedCrafted ? equippedCrafted.name : WEAPONS[hud.weapon].name}</strong>{rarityLabel ? ` (${rarityLabel})` : ''}</span>
              </span>
              <span className="text-amber-300 font-semibold tabular-nums">
                {formatStatBonusSummary(WEAPON_STAT_BONUSES[hud.weapon])}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-stone-300">
                <Shield className="w-3.5 h-3.5 text-sky-300" />
                <span>Armor: <strong className="text-white">{ARMOR_DEFS[hud.armor].name}</strong></span>
              </span>
              <span className="text-sky-300 font-semibold tabular-nums">
                {formatStatBonusSummary(ARMOR_STAT_BONUSES[hud.armor])}
              </span>
            </div>
            {hud.enlistArmorBonus > 0 && (
              <div className="flex items-center justify-between text-[11px] pt-0.5">
                <span className="text-stone-300 pl-5">Garrison Enlistment Armor</span>
                <span className="text-emerald-300 font-semibold tabular-nums">+{hud.enlistArmorBonus} DEF</span>
              </div>
            )}
          </div>

          {/* Earl's Raiding Party Gate */}
          <div
            className="p-3 rounded border space-y-2"
            style={{
              borderColor: allMet ? 'rgba(52, 211, 153, 0.4)' : 'rgba(245, 158, 11, 0.35)',
              backgroundColor: allMet ? 'rgba(16, 68, 52, 0.16)' : 'rgba(120, 74, 18, 0.12)',
            }}
          >
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-amber-200">Earl&apos;s Raiding Party Eligibility</span>
              <span className={`font-semibold ${allMet ? 'text-emerald-300' : 'text-amber-300'}`}>
                {hud.joinedEarlParty ? `Member (${hud.earlRaidsCompleted} raids)` : allMet ? 'Ready to Join' : 'Locked'}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1.5 text-[10.5px] tabular-nums">
              {requirements.map((req) => (
                <div
                  key={req.label}
                  className={`px-2 py-1 rounded border text-center ${
                    req.ok
                      ? 'border-emerald-400/35 text-emerald-200 bg-emerald-500/10'
                      : 'border-white/10 text-stone-300 bg-black/25'
                  }`}
                >
                  {req.label}: <strong>{req.text}</strong>
                </div>
              ))}
            </div>
          </div>

          {/* Wearable Gear: Helmet, Boots, Gauntlets */}
          <div className="space-y-3 pt-2 border-t border-white/10">
            <div className="text-xs font-semibold text-stone-200 uppercase tracking-wide">
              War Gear (+Stat Bonuses)
            </div>
            {slots.map(({ slot, title, currentId, ownedIds, defs }) => (
              <div key={slot} className="space-y-1.5">
                <div className="text-[11px] font-semibold text-stone-400">{title}</div>
                <div className="divide-y divide-white/8 border border-white/10 rounded bg-white/[0.02]">
                  {Object.values(defs)
                    .filter((item) => item.id !== 'none')
                    .map((item) => {
                      const owned = ownedIds.includes(item.id);
                      const equipped = currentId === item.id;
                      const canBuy = hud.gold >= item.cost;
                      return (
                        <div key={item.id} className="flex items-center justify-between gap-2 px-3 py-2">
                          <div className="min-w-0">
                            <div className="text-xs font-semibold text-stone-100 truncate">
                              {item.name}
                            </div>
                            <div className="text-[10.5px] text-amber-300 tabular-nums">
                              {formatStatBonusSummary(item.bonuses)}
                            </div>
                          </div>
                          {equipped ? (
                            <span className="px-2.5 py-1 rounded text-[10.5px] font-bold bg-emerald-500/20 text-emerald-200 border border-emerald-400/35 shrink-0">
                              Equipped
                            </span>
                          ) : owned ? (
                            <button
                              type="button"
                              onClick={() => onBuyOrEquipGear(slot, item.id as HelmetId & BootsId & GauntletsId)}
                              className="px-3 py-1 rounded text-[11px] font-semibold bg-white/15 hover:bg-white/25 text-white cursor-pointer shrink-0"
                            >
                              Equip
                            </button>
                          ) : (
                            <button
                              type="button"
                              disabled={!canBuy}
                              onClick={() => onBuyOrEquipGear(slot, item.id as HelmetId & BootsId & GauntletsId)}
                              className={`px-3 py-1 rounded text-[11px] font-bold tabular-nums shrink-0 ${
                                canBuy
                                  ? 'bg-amber-400 hover:bg-amber-300 text-stone-950 cursor-pointer'
                                  : 'bg-white/5 text-stone-500 cursor-not-allowed'
                              }`}
                            >
                              {item.cost}g
                            </button>
                          )}
                        </div>
                      );
                    })}
                </div>
              </div>
            ))}
          </div>
          </>
          )}

          {/* Journal & Key Items (permanently stored, cannot discard or sell) */}
          {activeTab === 'journal' && (
          <div className="space-y-3.5">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-amber-300" />
              <h3 className="font-display text-sm font-bold text-amber-200 tracking-wide">Journal &amp; Key Items</h3>
            </div>

            {/* Homestead & Journey Summary */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded border border-white/10 bg-black/25">
                <div className="text-[10px] text-stone-400 uppercase tracking-wider">Farm Crop Plots</div>
                <div className="font-bold text-emerald-200 mt-0.5 tabular-nums">
                  {hud.farmPlotCount ?? BASE_FARM_PLOTS} / {hud.maxFarmPlots ?? MAX_FARM_PLOTS}
                </div>
              </div>
              <div className="p-2.5 rounded border border-white/10 bg-black/25">
                <div className="text-[10px] text-stone-400 uppercase tracking-wider">Fish Pond</div>
                <div className="font-bold text-sky-200 mt-0.5 tabular-nums">
                  {hud.pondBuilt ? `T${hud.pondTier} · ${hud.pondFish.length}/${hud.pondMaxFish} fish` : 'Not built yet'}
                </div>
              </div>
              <div className="p-2.5 rounded border border-white/10 bg-black/25">
                <div className="text-[10px] text-stone-400 uppercase tracking-wider">Reputation / Renown</div>
                <div className="font-bold text-amber-200 mt-0.5 tabular-nums">
                  {Math.round(hud.reputation ?? 0)}
                </div>
              </div>
              <div className="p-2.5 rounded border border-white/10 bg-black/25">
                <div className="text-[10px] text-stone-400 uppercase tracking-wider">Calendar</div>
                <div className="font-bold text-stone-100 mt-0.5 tabular-nums">
                  {`Day ${hud.calendarDay} · Mo ${hud.calendarMonth} · Yr ${hud.calendarYear}`}
                </div>
              </div>
            </div>

            {hud.activeRequest && (
              <div className="p-3 rounded border border-amber-400/30 bg-amber-950/20 text-xs space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-amber-200">Active Request · {hud.activeRequest.npcName}</span>
                  <span className="text-[10px] text-amber-300 tabular-nums">
                    {hud.activeRequest.progress}/{hud.activeRequest.target}
                  </span>
                </div>
                <div className="text-[11px] text-stone-200">{hud.activeRequest.title}</div>
                <div className="text-[10px] text-stone-400 tabular-nums">
                  Reward: {hud.activeRequest.rewardGold}g · +{hud.activeRequest.rewardRenown} rep
                </div>
              </div>
            )}

            {((hud.xpBoostDaysLeft ?? 0) > 0 || (hud.aleBoostHoursLeft ?? 0) > 0) && (
              <div className="flex flex-wrap gap-2">
                {(hud.xpBoostDaysLeft ?? 0) > 0 && (
                  <div className="px-2.5 py-1 rounded border border-emerald-400/35 bg-emerald-950/30 text-[11px] text-emerald-200 flex items-center gap-1.5 tabular-nums">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
                    <span>God-Given XP Boost (+15%) · {hud.xpBoostDaysLeft}d left</span>
                  </div>
                )}
                {(hud.aleBoostHoursLeft ?? 0) > 0 && (
                  <div className="px-2.5 py-1 rounded border border-amber-400/35 bg-amber-950/30 text-[11px] text-amber-200 flex items-center gap-1.5 tabular-nums">
                    <Flame className="w-3.5 h-3.5 text-amber-300" />
                    <span>Feast Ale Damage Boost (+25%) · {hud.aleBoostHoursLeft}h left</span>
                  </div>
                )}
              </div>
            )}

            {((hud.godSeeds ?? 0) > 0 || hud.godSeedActivePlanted) && (
              <div className="p-3 rounded border border-emerald-400/30 bg-emerald-950/15 text-xs space-y-1">
                <div className="font-semibold text-emerald-200">
                  God-Given Seed {(hud.godSeeds ?? 0) > 0 ? `(×${hud.godSeeds})` : '(Planted)'}
                </div>
                <p className="text-[11px] text-stone-300 leading-relaxed">
                  Plant in any empty farm plot and water it {GOD_SEED_WATERINGS_REQUIRED} times to take root and grow. Yields once every 28-day month for 1 full year (13 months), granting +15% XP for 3 days per harvest. Cannot be sold to normal town shops — only Orik the Merchant buys it for {GOD_SEED_ORIK_SELL_GOLD} Gold.
                </p>
              </div>
            )}

            {(hud.blessedSand ?? 0) > 0 && (
              <div className="p-3 rounded border border-amber-400/30 bg-amber-950/15 text-xs space-y-1">
                <div className="font-semibold text-amber-200">
                  Blessed Sand (×{hud.blessedSand})
                </div>
                <p className="text-[11px] text-stone-300 leading-relaxed">
                  Sprinkle on any growing plant on your farm to instantly remove 10 in-game days from its harvest time.
                </p>
              </div>
            )}

            {hud.fatherNoteOwned ? (
              <div className="p-3.5 rounded border border-white/15 bg-black/30 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-xs font-bold text-stone-100">Father&apos;s Letter</span>
                  <span className="text-[10px] text-stone-400">Key Item</span>
                </div>
                {!hud.fatherNoteDecoded ? (
                  <>
                    <p className="text-xs text-stone-200 leading-relaxed font-serif">
                      {FATHER_LETTER_LINES.join(' ')}
                    </p>
                    <p className="text-xs text-stone-200 leading-relaxed font-serif pt-1">
                      {FATHER_LETTER_POSTSCRIPT}
                    </p>
                    {hud.fatherNoteRevealPending && (
                      <button
                        type="button"
                        onClick={() => onDecodeFatherNote?.()}
                        className="w-full py-2 rounded bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-bold cursor-pointer"
                      >
                        Re-examine Father&apos;s Letter
                      </button>
                    )}
                  </>
                ) : (
                  <div className="space-y-2">
                    <div className="space-y-0.5 text-xs text-stone-200 font-serif leading-snug">
                      {FATHER_LETTER_LINES.map((line, i) => (
                        <div key={i}>
                          <span className="text-amber-300 font-bold text-sm">{line.charAt(0)}</span>
                          <span>{line.slice(1)}</span>
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-stone-200 leading-relaxed font-serif pt-1">
                      {FATHER_LETTER_POSTSCRIPT}
                    </p>
                    <div className="pt-2 border-t border-amber-400/30 text-center">
                      <span className="font-display text-sm font-bold tracking-widest text-amber-300">
                        {FATHER_LETTER_DECODED_MESSAGE}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-[11px] text-stone-400">No key letters or notes recorded yet.</p>
            )}
          </div>
          )}
        </div>

        <div className="px-5 py-3 border-t border-white/10 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded bg-white/10 hover:bg-white/20 text-xs font-semibold text-stone-100 cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
