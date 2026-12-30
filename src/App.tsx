import { useEffect, useRef, useState } from 'react';
import {
  Anchor,
  Axe,
  Backpack,
  BookOpen,
  Box,
  ChevronDown,
  ChevronUp,
  Coins,
  Crown,
  Droplets,
  Fish,
  Flame,
  Footprints,
  Hammer,
  Hand,
  Home,
  Map as MapIcon,
  Moon,
  RotateCw,
  Settings,
  Shield,
  Smartphone,
  Sparkles,
  Sprout,
  Sun,
  Sunrise,
  Sunset,
  Swords,
  Users,
  Utensils,
  Volume2,
  VolumeX,
  Wind,
  X,
  Zap,
} from 'lucide-react';
import { CharacterModal } from './components/CharacterModal';
import { CoinDisplay } from './components/CoinDisplay';
import { CookingModal } from './components/CookingModal';
import { CraftMergeModal } from './components/CraftMergeModal';
import { DeathModal } from './components/DeathModal';
import { FatherChestModal } from './components/FatherChestModal';
import { InventoryModal } from './components/InventoryModal';
import { Minimap } from './components/Minimap';
import { NpcDialogModal } from './components/NpcDialogModal';
import { PierFishingModal } from './components/PierFishingModal';
import { RadialWeaponDial } from './components/RadialWeaponDial';
import { RaidSpoilsModal } from './components/RaidSpoilsModal';
import { SettingsModal } from './components/SettingsModal';
import { TaskBoardModal } from './components/TaskBoardModal';
import { TavernMenuModal } from './components/TavernMenuModal';
import { TransferModal } from './components/TransferModal';
import { VillageModal } from './components/VillageModal';
import { VirtualJoystick } from './components/VirtualJoystick';
import { FjordfallEngine } from './game/engine';
import {
  ARROW_TYPE_DEFS,
  ARROW_TYPE_LIST,
  BattleFormation,
  BattleOrder,
  CROP_DEFS,
  CROP_TYPES_LIST,
  DEFAULT_GAME_SETTINGS,
  EARL_TASKS,
  FISHING_ROD_MAX_USES,
  formatMoney,
  GameSettings,
  HOUSE_FURNITURE_DEFS,
  HudSnapshot,
  ISLAND_DEFS,
  MAX_HITCHED_HORSES,
  migrateWeaponRarity,
  SAVE_STORAGE_KEY,
  SHRINE_BLESSING_DEFS,
  SpecialArrowType,
  WEAPON_RARITY_DEFS,
  WeaponId,
  WEAPONS,
} from './game/types';

export default function App() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<FjordfallEngine | null>(null);
  const [hud, setHud] = useState<HudSnapshot | null>(null);
  const [showMap, setShowMap] = useState(true);
  const [statusCollapsed, setStatusCollapsed] = useState(false);
  const [mercsOpen, setMercsOpen] = useState(false);
  const [runEnabled, setRunEnabled] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [characterOpen, setCharacterOpen] = useState(false);
  const [characterTab, setCharacterTab] = useState<'stats' | 'journal'>('stats');
  const [inventoryOpen, setInventoryOpen] = useState(false);
  const [craftOpen, setCraftOpen] = useState(false);
  const [transferTarget, setTransferTarget] = useState<'chest' | 'wagon' | null>(null);
  const [taskBoardOpen, setTaskBoardOpen] = useState(false);
  const [fatherChestOpen, setFatherChestOpen] = useState(false);
  const [hunterStorageOpen, setHunterStorageOpen] = useState(false);
  const [confirmNewGame, setConfirmNewGame] = useState(false);
  const [settings, setSettings] = useState<GameSettings>(DEFAULT_GAME_SETTINGS);
  const [bootError, setBootError] = useState<string | null>(null);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;
    let engine: FjordfallEngine | null = null;
    try {
      engine = new FjordfallEngine(el, (snap) => setHud(snap));
      engineRef.current = engine;
      setSettings(engine.getSettings());
    } catch (err) {
      console.error('Failed to start Fjordfall:', err);
      setBootError(err instanceof Error ? err.message : 'Unable to initialize 3D view.');
      return;
    }
    const onOpenTransfer = (e: Event) => {
      const detail = (e as CustomEvent<'chest' | 'wagon'>).detail;
      if (detail === 'chest' || detail === 'wagon') setTransferTarget(detail);
    };
    const onOpenTaskBoard = () => setTaskBoardOpen(true);
    const onOpenFatherChest = () => setFatherChestOpen(true);
    const onOpenHunterStorage = () => setHunterStorageOpen(true);
    const tryLockLandscape = () => {
      try {
        const ori = window.screen?.orientation as (ScreenOrientation & { lock?: (o: string) => Promise<void> }) | undefined;
        ori?.lock?.('landscape')?.catch?.(() => {});
      } catch {
        // unsupported in some desktop/iOS browsers
      }
    };
    tryLockLandscape();
    window.addEventListener('pointerdown', tryLockLandscape, { once: true, passive: true });
    window.addEventListener('fjordfall:open-transfer', onOpenTransfer);
    window.addEventListener('fjordfall:open-task-board', onOpenTaskBoard);
    window.addEventListener('fjordfall:open-father-chest', onOpenFatherChest);
    window.addEventListener('fjordfall:open-hunter-storage', onOpenHunterStorage);
    return () => {
      window.removeEventListener('pointerdown', tryLockLandscape);
      window.removeEventListener('fjordfall:open-transfer', onOpenTransfer);
      window.removeEventListener('fjordfall:open-task-board', onOpenTaskBoard);
      window.removeEventListener('fjordfall:open-father-chest', onOpenFatherChest);
      window.removeEventListener('fjordfall:open-hunter-storage', onOpenHunterStorage);
      engine?.dispose();
      engineRef.current = null;
    };
  }, []);

  const handleUpdateSettings = (partial: Partial<GameSettings>) => {
    const next = engineRef.current?.updateSettings(partial);
    if (next) {
      setSettings(next);
    } else {
      setSettings((prev) => ({ ...prev, ...partial }));
    }
  };

  const handleOpenSettings = () => {
    if (engineRef.current) {
      setSettings(engineRef.current.getSettings());
    }
    setSettingsOpen(true);
  };

  const handleToggleRun = () => {
    setRunEnabled((prev) => {
      const next = !prev;
      engineRef.current?.setSprintHeld(next);
      return next;
    });
  };

  const hpPct = hud ? Math.max(0, Math.min(100, (hud.hp / Math.max(1, hud.maxHp)) * 100)) : 100;
  const staminaPct = hud ? Math.max(0, Math.min(100, (hud.stamina / Math.max(1, hud.maxStamina)) * 100)) : 100;
  const shipHpPct = hud ? Math.max(0, Math.min(100, (hud.shipHp / Math.max(1, hud.shipMaxHp)) * 100)) : 100;
  const crewTotal = hud ? hud.crew.shield + hud.crew.berserker + hud.crew.archer + hud.crew.horseman : 0;

  const craftedWeaponTypes = hud
    ? Array.from(
        new Set(
          (hud.craftedWeapons ?? [])
            .filter((c) => (c.durability ?? 1) > 0 && !(hud.thrownSpearIds ?? []).includes(c.id))
            .map((c) => c.weaponType),
        ),
      )
    : [];
  const canSwitchWeapons = hud
    ? hud.unlockedWeapons.filter((w) => w !== 'unarmed').length > 0 || craftedWeaponTypes.length > 0
    : false;
  const equippedCrafted = hud?.equippedCraftedId
    ? hud.craftedWeapons.find((c) => c.id === hud.equippedCraftedId && c.weaponType === hud.weapon) ?? null
    : null;
  const equippedRarityDef = equippedCrafted ? WEAPON_RARITY_DEFS[migrateWeaponRarity(equippedCrafted.rarity)] : null;

  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden overscroll-none touch-none bg-[#1b3646]">
      {/* Dedicated Three.js Canvas Mount */}
      <div ref={mountRef} className="absolute inset-0 w-full h-full touch-none" />

      {/* SAFE BOOT ERROR FALLBACK (prevents blank white screen on WebGL/save failure) */}
      {bootError && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center p-6 text-center bg-[#16232e] text-[#f2ede4]">
          <h1 className="font-display text-3xl font-bold text-amber-300 mb-2">Fjordfall</h1>
          <p className="text-sm text-stone-300 max-w-sm mb-2">
            Could not launch the 3D scene on this device.
          </p>
          <p className="text-xs text-red-300/90 max-w-sm mb-6 break-words">{bootError}</p>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-4 py-2 rounded-lg bg-amber-400 text-stone-950 font-bold text-sm cursor-pointer"
            >
              Reload
            </button>
            <button
              type="button"
              onClick={() => {
                try {
                  localStorage.removeItem(SAVE_STORAGE_KEY);
                } catch {
                  // ignore storage errors
                }
                window.location.reload();
              }}
              className="px-4 py-2 rounded-lg border border-white/25 bg-white/10 text-stone-100 font-semibold text-sm cursor-pointer"
            >
              Reset Save
            </button>
          </div>
        </div>
      )}

      {/* START MENU (Landscape-Optimized) */}
      {hud && hud.phase === 'title' && (
        <div
          className="absolute inset-0 z-20 flex flex-row items-center justify-center gap-6 lg:gap-12 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))] pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))]"
          style={{
            background:
              'linear-gradient(90deg, rgba(10,16,22,0.58) 0%, rgba(14,22,30,0.34) 50%, rgba(10,16,22,0.72) 100%)',
          }}
        >
          <div className="text-left max-w-md flex-1 min-w-0">
            <h1
              className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold tracking-wider text-[#f8f3e8]"
              style={{ textShadow: '0 4px 24px rgba(10, 18, 26, 0.8)' }}
            >
              Fjordfall
            </h1>
            <p
              className="mt-2 text-xs sm:text-sm lg:text-base text-[#eaf2f7] max-w-md"
              style={{ textShadow: '0 2px 10px rgba(10, 18, 26, 0.85)' }}
            >
              Start at age 16 with dirt and seeds. Farm, hunt, buy your first ship, and rise to King of the fjord.
            </p>
          </div>

          <div className="flex flex-col items-center gap-2.5 w-full max-w-[240px] lg:max-w-xs shrink-0">
            <button
              type="button"
              onClick={() => {
                if (hud.hasSave) {
                  setConfirmNewGame(true);
                } else {
                  engineRef.current?.startGame(false);
                }
              }}
              className="w-full py-2.5 lg:py-3.5 px-6 rounded-md font-display text-base lg:text-lg font-bold tracking-wide text-stone-950 bg-amber-400 hover:bg-amber-300 transition-transform active:scale-95 shadow-xl cursor-pointer whitespace-nowrap"
            >
              New Game
            </button>

            <button
              type="button"
              disabled={!hud.hasSave}
              onClick={() => engineRef.current?.startGame(true)}
              className={`w-full py-2 lg:py-3 px-6 rounded-md font-display text-sm lg:text-base font-semibold tracking-wide border shadow-lg transition-colors whitespace-nowrap ${
                hud.hasSave
                  ? 'text-[#f8f3e8] border-white/25 hover:bg-white/15 cursor-pointer'
                  : 'text-stone-400/70 border-white/10 cursor-not-allowed opacity-60'
              }`}
              style={{ backgroundColor: 'rgba(14, 20, 26, 0.82)' }}
            >
              Load Game
            </button>

            <button
              type="button"
              onClick={handleOpenSettings}
              className="w-full flex items-center justify-center gap-2 py-2 px-6 rounded-md text-xs lg:text-sm font-semibold text-stone-100 border border-white/20 hover:bg-white/15 transition-colors shadow-lg cursor-pointer whitespace-nowrap"
              style={{ backgroundColor: 'rgba(14, 20, 26, 0.82)' }}
            >
              <Settings className="w-4 h-4 text-amber-300" />
              <span>Settings</span>
            </button>
          </div>
        </div>
      )}

      {/* ACTIVE PLAYING HUD */}
      {hud && hud.phase === 'playing' && (
        <>
          {/* Visceral Blood Vignette & Droplet Flash on Heavy Hits */}
          {hud.bloodFlash > 0.02 && (
            <div
              className="pointer-events-none fixed inset-0 z-10 transition-opacity duration-75"
              style={{
                opacity: Math.min(0.85, hud.bloodFlash),
                background:
                  'radial-gradient(ellipse at center, rgba(120,0,0,0) 42%, rgba(153,27,27,0.58) 78%, rgba(69,10,10,0.88) 100%)',
              }}
            >
              <div className="absolute top-[14%] left-[12%] w-2.5 h-4 rounded-full bg-red-800/75 rotate-12" />
              <div className="absolute top-[22%] right-[16%] w-2 h-3.5 rounded-full bg-red-900/70 -rotate-12" />
              <div className="absolute bottom-[20%] left-[20%] w-3 h-3 rounded-full bg-red-800/65" />
              <div className="absolute bottom-[16%] right-[12%] w-2.5 h-4 rounded-full bg-red-900/75 rotate-6" />
            </div>
          )}

          {/* Golden Parry Rim Flash */}
          {hud.parryFlash > 0.02 && (
            <div
              className="pointer-events-none fixed inset-0 z-10 transition-opacity duration-75"
              style={{
                opacity: Math.min(0.75, hud.parryFlash * 0.75),
                background:
                  'radial-gradient(ellipse at center, rgba(251,191,36,0) 52%, rgba(251,191,36,0.42) 86%, rgba(245,158,11,0.72) 100%)',
              }}
            />
          )}

          {/* Smooth Sleep / Wait Fade Transition */}
          {hud.sleepFade > 0.01 && (
            <div
              className="pointer-events-none fixed inset-0 z-50 bg-[#0b0e14] transition-opacity duration-150"
              style={{ opacity: Math.min(1, hud.sleepFade) }}
            />
          )}

          {/* Compact Army Morale Bar (only during active skirmishes/raids/Earl challenge) */}
          {hud.battleActive && (
            <div
              className="pointer-events-none fixed top-[max(0.75rem,calc(env(safe-area-inset-top)+0.5rem))] left-1/2 -translate-x-1/2 z-20 px-3 py-1.5 rounded-md border border-white/15 shadow-lg w-[190px] sm:w-[230px]"
              style={{ backgroundColor: 'rgba(12, 16, 22, 0.88)' }}
            >
              <div className="flex items-center justify-between text-[9.5px] font-bold uppercase tracking-wider mb-1">
                <span className="text-sky-300 tabular-nums">Warband {hud.armyMoralePlayer}%</span>
                {hud.enemyRouting ? (
                  <span className="text-amber-300 animate-pulse">Routing</span>
                ) : (
                  <span className="text-red-300 tabular-nums">Foe {hud.armyMoraleEnemy}%</span>
                )}
              </div>
              <div className="flex gap-1 h-1.5 w-full">
                <div className="flex-1 bg-white/10 rounded-sm overflow-hidden flex justify-end">
                  <div
                    className="h-full bg-sky-400 transition-all duration-200"
                    style={{ width: `${Math.max(0, Math.min(100, hud.armyMoralePlayer))}%` }}
                  />
                </div>
                <div className="flex-1 bg-white/10 rounded-sm overflow-hidden">
                  <div
                    className={`h-full transition-all duration-200 ${hud.enemyRouting ? 'bg-amber-400' : 'bg-red-500'}`}
                    style={{ width: `${Math.max(0, Math.min(100, hud.armyMoraleEnemy))}%` }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* First-Person Shield Wall Lock Badge */}
          {hud.inShieldWall && (
            <div
              className="pointer-events-none fixed bottom-[108px] left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-3 py-1 rounded-md border border-sky-400/60 text-sky-200 text-[11px] font-bold tracking-wide shadow-lg"
              style={{ backgroundColor: 'rgba(10, 24, 38, 0.9)' }}
            >
              <Shield className="w-3.5 h-3.5 text-sky-300" />
              <span>SKJALDBORG · Shield Wall Locked</span>
            </div>
          )}

          {/* Earl Hakon summons badge is anchored underneath the top-right minimap so it never covers map or center view */}

          {/* Center FPV Crosshair Dot + Contextual Look-At Target Label */}
          {hud.mode === 'land' && (
            <div className="pointer-events-none fixed inset-0 z-10 flex flex-col items-center justify-center">
              <div className="relative flex items-center justify-center">
                {hud.weapon === 'bow' && (
                  <>
                    <div
                      className="absolute rounded-full border transition-all duration-75"
                      style={{
                        width: `${Math.round(50 - hud.bowDrawPct * 35)}px`,
                        height: `${Math.round(50 - hud.bowDrawPct * 35)}px`,
                        borderColor:
                          hud.bowDrawPct > 0.85
                            ? 'rgba(251, 191, 36, 0.98)'
                            : hud.bowDrawPct > 0.1
                              ? 'rgba(254, 243, 199, 0.82)'
                              : 'rgba(255, 255, 255, 0.58)',
                        borderWidth: hud.bowDrawPct > 0.85 ? '2px' : '1.5px',
                        boxShadow: hud.bowDrawPct > 0.85 ? '0 0 10px rgba(251, 191, 36, 0.55)' : 'none',
                      }}
                    />
                    {hud.bowDrawPct > 0.25 && (
                      <div
                        className="absolute rounded-full border border-amber-200/40"
                        style={{
                          width: `${Math.round(28 - hud.bowDrawPct * 17)}px`,
                          height: `${Math.round(28 - hud.bowDrawPct * 17)}px`,
                        }}
                      />
                    )}
                  </>
                )}
                {hud.weapon === 'spear' && hud.spearChargePct > 0.02 && (
                  <div
                    className="absolute rounded-full border transition-all duration-75"
                    style={{
                      width: `${Math.round(52 - hud.spearChargePct * 34)}px`,
                      height: `${Math.round(52 - hud.spearChargePct * 34)}px`,
                      borderColor: hud.spearChargePct > 0.85 ? 'rgba(251, 191, 36, 0.98)' : 'rgba(254, 243, 199, 0.85)',
                      borderWidth: hud.spearChargePct > 0.85 ? '2px' : '1.5px',
                      boxShadow: hud.spearChargePct > 0.85 ? '0 0 10px rgba(251, 191, 36, 0.55)' : 'none',
                    }}
                  />
                )}
                {hud.headshotFlash > 0.05 && (
                  <div
                    className="absolute w-7 h-7 rounded-full border-2 border-red-400"
                    style={{ opacity: Math.min(1, hud.headshotFlash), transform: `scale(${1.15 - hud.headshotFlash * 0.2})` }}
                  />
                )}
                <div
                  className={`rounded-full transition-all duration-100 ${
                    hud.headshotFlash > 0.1
                      ? 'w-3 h-3 bg-red-400 ring-2 ring-amber-300'
                      : hud.contextPrompt
                        ? 'w-2.5 h-2.5 bg-amber-300 ring-2 ring-amber-500/70'
                        : 'w-1.5 h-1.5 bg-white/85 ring-2 ring-black/45'
                  }`}
                />
              </div>
              {hud.weapon !== 'bow' && hud.swordChargePct > 0.08 && (
                <div className="mt-2 w-12 h-1 rounded-full bg-black/60 overflow-hidden border border-white/20">
                  <div
                    className="h-full bg-amber-400"
                    style={{ width: `${Math.min(100, Math.round(hud.swordChargePct * 100))}%` }}
                  />
                </div>
              )}
              {hud.contextPrompt && !hud.placingFurniture && !hud.drivingWagon && !hud.drivingBramWagon && !hud.drivingAleWagon && !hud.mounted && (
                <div
                  className="mt-2 px-3 py-1 rounded-md text-center border border-amber-400/40 max-w-[60vw] shadow-lg"
                  style={{ backgroundColor: 'rgba(12, 16, 22, 0.9)' }}
                >
                  <div className="text-[11px] font-semibold text-amber-200 leading-snug whitespace-nowrap">
                    {hud.contextPrompt.label}
                  </div>
                  {hud.contextPrompt.inspectDetail && (
                    <div className="mt-0.5 text-[10px] text-stone-200/90 leading-snug">
                      {hud.contextPrompt.inspectDetail}
                    </div>
                  )}
                  {hud.contextPrompt.action === 'drink_well' &&
                    hud.secondaryPrompt?.action === 'fill_water' && (
                    <div className="mt-0.5 pt-0.5 border-t border-white/10 text-[10px] text-sky-200 leading-snug">
                      {hud.secondaryPrompt.label}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Furniture Placement Bar (inside player cabin) */}
          {hud.placingFurniture && (
            <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 px-3 py-2 rounded-lg border border-emerald-400/50 shadow-xl"
                 style={{ backgroundColor: 'rgba(14, 18, 24, 0.92)' }}>
              <span className="text-xs font-semibold text-emerald-200 whitespace-nowrap">
                {HOUSE_FURNITURE_DEFS[hud.placingFurniture].name}
              </span>
              <button
                onClick={() => engineRef.current?.rotatePlacingFurniture()}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded bg-white/10 hover:bg-white/20 text-stone-100 text-xs font-semibold cursor-pointer"
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span>Rotate</span>
              </button>
              <button
                onClick={() => engineRef.current?.confirmPlaceFurniture()}
                className="px-3 py-1.5 rounded bg-emerald-400 hover:bg-emerald-300 text-stone-950 text-xs font-bold cursor-pointer whitespace-nowrap"
              >
                Place
              </button>
              <button
                onClick={() => engineRef.current?.cancelPlacingFurniture()}
                className="p-1.5 rounded bg-white/10 hover:bg-red-500/40 text-stone-200 cursor-pointer"
                aria-label="Cancel placement"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* TOP HEADER ROW — Zero overlap between status, minimap, and mission toast */}
          {(() => {
            const isIndoors = Boolean(hud.insideHouse || hud.insideEarlHall || hud.insideTavern || hud.inCave);
            const activeEarlTask = hud.activeEarlTaskId
              ? EARL_TASKS.find((t) => t.id === hud.activeEarlTaskId) ?? null
              : null;
            const missionText =
              hud.tutorialStage === 'dock_elder'
                ? 'Speak with Elder Halvor at the docks'
                : hud.tutorialStage === 'go_farm'
                  ? 'Follow the golden arrow to your Farmhouse'
                  : hud.tutorialStage === 'sleep_bed'
                    ? 'Sleep in the Farmhouse Bed until morning'
                    : hud.tutorialStage === 'open_chest'
                      ? "Open your Father's Chest inside the cabin"
                      : hud.tutorialStage === 'earl_summon'
                        ? !hud.earlIntroCompleted
                          ? 'Report to Earl Hakon at the Great Hall'
                          : 'Speak with Lady Freydis for her welcome gift'
                        : activeEarlTask
                          ? `Commission: ${activeEarlTask.title}`
                          : hud.olafHorseQuestStage === 'approach'
                            ? "Meet Captain Olaf outside Earl's Hall"
                            : hud.olafHorseQuestStage === 'fetch_horse'
                              ? 'Find & mount the runaway horse at the Docks'
                              : hud.olafHorseQuestStage === 'return_horse'
                                ? "Ride the horse back to the Earl's Stable"
                                : hud.townWelcomeStage === 'bram_approach'
                                  ? 'Speak with Bram the farmer outside the compound'
                                  : hud.townWelcomeStage === 'bram_wagon'
                                    ? "Mount Bram's 4-ox cow wagon"
                                    : hud.townWelcomeStage === 'driving_ox_wagon'
                                      ? 'Drive the 4 cows down to the Docks'
                                      : hud.townWelcomeStage === 'astrid_call'
                                        ? 'Speak with Astrid at the Market Stall'
                                        : hud.townWelcomeStage === 'bjorn_call'
                                          ? 'Speak with Bjorn the Butcher'
                                          : hud.townWelcomeStage === 'ingrid_visit'
                                            ? 'Visit Ingrid at the Bakery (+20 free baked goods)'
                                            : hud.townWelcomeStage === 'torvald_visit'
                                              ? 'Visit Torvald at the Blacksmith forge'
                                              : hud.townWelcomeStage === 'torvald_timber'
                                                ? `Bring 50 Timbers to Torvald (${Math.min(hud.inventory.wood, 50)}/50)`
                                                : hud.townWelcomeStage === 'maren_call'
                                                  ? 'Meet Maren at the Tavern'
                                                  : hud.townWelcomeStage === 'orik_dock_meet'
                                                    ? 'Meet Orik at the Docks (4 ale barrels)'
                                                    : hud.townWelcomeStage === 'ale_wagon'
                                                      ? 'Board the 1-ox ale wagon at the Docks'
                                                      : hud.townWelcomeStage === 'driving_ale_wagon'
                                                        ? 'Drive 4 barrels of ale to the Tavern'
                                                        : null;
            return (
          <div className="absolute top-0 left-0 right-0 z-20 w-full box-border pt-[max(0.45rem,env(safe-area-inset-top))] pl-[max(0.625rem,env(safe-area-inset-left))] pr-[max(0.625rem,env(safe-area-inset-right))] pb-1 flex flex-col gap-1 pointer-events-none">
            <div className="flex items-start justify-between gap-2 w-full min-w-0">
              {/* Top-Left Compact Landscape Status Card */}
              <div
                className={`rounded-md border border-white/15 px-2.5 py-1.5 text-[#f2ede4] min-w-0 pointer-events-auto shadow-lg ${
                  statusCollapsed ? 'w-[180px] lg:w-[220px]' : 'w-[248px] lg:w-[278px]'
                }`}
                style={{ backgroundColor: 'rgba(12, 16, 22, 0.88)' }}
              >
                <div className="flex items-center justify-between gap-1.5 text-[11px]">
                  <div className="min-w-0 flex-1 flex items-center justify-between gap-1.5">
                    <span className="font-display font-semibold tracking-wide text-[#f6f1e8] truncate">
                      {hud.mode === 'sail' ? hud.shipName : `${hud.rankInfo.title} · Lv${hud.playerLevel}`}
                    </span>
                    {!statusCollapsed && (
                      <span className="text-stone-300 tabular-nums whitespace-nowrap text-[9.5px] flex items-center gap-1">
                        {hud.phaseOfDay === 'Night' ? (
                          <Moon className="w-2.5 h-2.5 text-sky-300 shrink-0" />
                        ) : hud.phaseOfDay === 'Dawn' ? (
                          <Sunrise className="w-2.5 h-2.5 text-amber-300 shrink-0" />
                        ) : hud.phaseOfDay === 'Sunset' || hud.phaseOfDay === 'Dusk' ? (
                          <Sunset className="w-2.5 h-2.5 text-orange-400 shrink-0" />
                        ) : (
                          <Sun className="w-2.5 h-2.5 text-amber-300 shrink-0" />
                        )}
                        <span>
                          {hud.mode === 'sail'
                            ? `${hud.timeLabel} · M${hud.calendarMonth}`
                            : `D${hud.calendarDay} M${hud.calendarMonth} · ${hud.timeLabel}`}
                        </span>
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={() => setStatusCollapsed((c) => !c)}
                    className="p-0.5 rounded text-stone-300 hover:text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
                    aria-label={statusCollapsed ? 'Expand status' : 'Collapse status'}
                    title={statusCollapsed ? 'Expand status' : 'Collapse status'}
                  >
                    {statusCollapsed ? (
                      <ChevronDown className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronUp className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {statusCollapsed ? (
                  <div className="mt-1 flex items-center gap-2 text-[10px] tabular-nums">
                    <CoinDisplay gold={hud.gold} silver={hud.silver} size="xs" />
                    <div className="flex-1 h-1.5 rounded-sm bg-black/55 overflow-hidden">
                      <div
                        className="h-full transition-all duration-150"
                        style={{
                          width: `${hud.mode === 'sail' ? shipHpPct : hpPct}%`,
                          backgroundColor: hud.mode === 'sail' ? '#5ea4c4' : '#d1493c',
                        }}
                      />
                    </div>
                    <span className="text-stone-300 shrink-0">
                      {hud.mode === 'sail' ? `${hud.shipHp}` : `${hud.hp}`}
                    </span>
                  </div>
                ) : (
                  <>
                    {/* Compact Wallet + Slots + Tax/Rep row */}
                    <div className="flex items-center justify-between gap-1.5 mt-1 text-[10px] tabular-nums">
                      <CoinDisplay gold={hud.gold} silver={hud.silver} size="xs" />
                      <span className="text-stone-300 whitespace-nowrap">
                        Bag {hud.cargoUsed}/{hud.cargoMax}
                      </span>
                      {hud.taxOwed > 0 ? (
                        <span className="text-red-300 font-semibold whitespace-nowrap">
                          Tax {hud.taxOwed}g
                        </span>
                      ) : hud.earlChallengeActive ? (
                        <span className="text-rose-300 font-semibold whitespace-nowrap">
                          Earl Fight
                        </span>
                      ) : (
                        <span className="text-stone-400 whitespace-nowrap">
                          Rep {hud.reputation >= 1000 ? `${Math.floor(hud.reputation / 1000)}k` : hud.reputation}
                        </span>
                      )}
                    </div>

                    {/* Compact Health / Stamina / Food / Water / XP bars in tight 2-row grid */}
                    <div className="mt-1">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[9px] text-rose-300 font-semibold w-7 shrink-0 tabular-nums">
                          {hud.mode === 'sail' ? 'HULL' : 'HP'}
                        </span>
                        <div className="flex-1 h-1.5 rounded-sm bg-black/55 overflow-hidden">
                          <div
                            className="h-full transition-all duration-150"
                            style={{
                              width: `${hud.mode === 'sail' ? shipHpPct : hpPct}%`,
                              backgroundColor: hud.mode === 'sail' ? '#5ea4c4' : '#d1493c',
                            }}
                          />
                        </div>
                        <span className="text-[9px] text-stone-200 tabular-nums shrink-0">
                          {hud.mode === 'sail' ? `${hud.shipHp}/${hud.shipMaxHp}` : `${hud.hp}/${hud.maxHp}`}
                        </span>
                      </div>

                      {hud.mode === 'land' && (
                        <>
                          <div className="h-1 mt-0.5 rounded-sm bg-black/50 overflow-hidden">
                            <div
                              className="h-full transition-all duration-100"
                              style={{ width: `${staminaPct}%`, backgroundColor: '#5ec484' }}
                            />
                          </div>
                          <div className={`grid ${hud.magicUnlocked ? 'grid-cols-4' : 'grid-cols-3'} gap-1.5 mt-1`}>
                            <div>
                              <div className="flex justify-between text-[8.5px] text-amber-200/90 tabular-nums">
                                <span className="flex items-center gap-0.5"><Utensils className="w-2.5 h-2.5" /></span>
                                <span>{hud.hunger}%</span>
                              </div>
                              <div className="h-1 rounded-sm bg-black/50 overflow-hidden">
                                <div
                                  className="h-full transition-all duration-200"
                                  style={{ width: `${Math.max(0, Math.min(100, hud.hunger))}%`, backgroundColor: hud.hunger < 25 ? '#ef4444' : '#e09b3d' }}
                                />
                              </div>
                            </div>
                            <div>
                              <div className="flex justify-between text-[8.5px] text-sky-200/90 tabular-nums">
                                <span className="flex items-center gap-0.5"><Droplets className="w-2.5 h-2.5" /></span>
                                <span>{hud.thirst}%</span>
                              </div>
                              <div className="h-1 rounded-sm bg-black/50 overflow-hidden">
                                <div
                                  className="h-full transition-all duration-200"
                                  style={{ width: `${Math.max(0, Math.min(100, hud.thirst))}%`, backgroundColor: hud.thirst < 25 ? '#ef4444' : '#38bdf8' }}
                                />
                              </div>
                            </div>
                            {hud.magicUnlocked && (
                              <div>
                                <div className="flex justify-between text-[8.5px] text-indigo-200/90 tabular-nums">
                                  <span>MP</span>
                                  <span>{Math.round(hud.focus ?? 0)}</span>
                                </div>
                                <div className="h-1 rounded-sm bg-black/50 overflow-hidden">
                                  <div
                                    className="h-full bg-indigo-400 transition-all duration-200"
                                    style={{ width: `${Math.max(0, Math.min(100, ((hud.focus ?? 0) / Math.max(1, hud.maxFocus ?? 100)) * 100))}%` }}
                                  />
                                </div>
                              </div>
                            )}
                            <div>
                              <div className="flex justify-between text-[8.5px] text-sky-200/90 tabular-nums">
                                <span>XP</span>
                                <span>{Math.round(((hud.playerXp ?? 0) / Math.max(1, hud.playerXpNext ?? 100)) * 100)}%</span>
                              </div>
                              <div className="h-1 rounded-sm bg-black/50 overflow-hidden">
                                <div
                                  className="h-full bg-sky-400 transition-all duration-200"
                                  style={{ width: `${Math.max(0, Math.min(100, ((hud.playerXp ?? 0) / Math.max(1, hud.playerXpNext ?? 100)) * 100))}%` }}
                                />
                              </div>
                            </div>
                          </div>

                          {/* Compact inline buffs & quick Feast Ale / Hull Repair row */}
                          {(hud.shrineBlessing || hud.vigorTimer > 0 || (hud.xpBoostDaysLeft ?? 0) > 0 || (hud.aleBoostHoursLeft ?? 0) > 0 || ((hud.feastAles ?? 0) > 0 && (hud.aleBoostHoursLeft ?? 0) <= 0) || ((hud.shipRepairParts ?? 0) > 0 && hud.hasShip && hud.shipHp < hud.shipMaxHp) || (hud.fatherNoteRevealPending && !hud.fatherNoteDecoded)) && (
                            <div className="mt-1 flex flex-wrap items-center gap-1">
                              {hud.shrineBlessing && SHRINE_BLESSING_DEFS[hud.shrineBlessing] && (
                                <span className="inline-flex items-center gap-0.5 text-[8.5px] font-semibold text-amber-200 tabular-nums px-1 py-0.5 rounded bg-amber-500/10">
                                  <Sparkles className="w-2.5 h-2.5 text-amber-300 shrink-0" />
                                  {hud.shrineBlessingDaysLeft}d
                                </span>
                              )}
                              {hud.vigorTimer > 0 && (
                                <span className="inline-flex items-center gap-0.5 text-[8.5px] font-semibold text-emerald-300 tabular-nums px-1 py-0.5 rounded bg-emerald-500/10">
                                  <Flame className="w-2.5 h-2.5" />{hud.vigorTimer}s
                                </span>
                              )}
                              {(hud.xpBoostDaysLeft ?? 0) > 0 && (
                                <span className="text-[8.5px] font-semibold text-emerald-200 tabular-nums px-1 py-0.5 rounded bg-emerald-500/10">
                                  +15%XP {hud.xpBoostDaysLeft}d
                                </span>
                              )}
                              {(hud.aleBoostHoursLeft ?? 0) > 0 && (
                                <span className="inline-flex items-center gap-0.5 text-[8.5px] font-semibold text-amber-300 tabular-nums px-1 py-0.5 rounded bg-amber-500/15">
                                  <Flame className="w-2.5 h-2.5" />+25% {hud.aleBoostHoursLeft}h
                                </span>
                              )}
                              {(hud.feastAles ?? 0) > 0 && (hud.aleBoostHoursLeft ?? 0) <= 0 && (
                                <button
                                  type="button"
                                  onPointerDown={(e) => e.stopPropagation()}
                                  onClick={() => engineRef.current?.drinkFeastAle()}
                                  className="px-1.5 py-0.5 rounded bg-amber-400/20 hover:bg-amber-400/35 border border-amber-400/40 text-[9px] font-semibold text-amber-200 cursor-pointer whitespace-nowrap"
                                >
                                  Ale (×{hud.feastAles})
                                </button>
                              )}
                              {(hud.shipRepairParts ?? 0) > 0 && hud.hasShip && hud.shipHp < hud.shipMaxHp && (
                                <button
                                  type="button"
                                  onPointerDown={(e) => e.stopPropagation()}
                                  onClick={() => engineRef.current?.useShipRepairPart()}
                                  className="px-1.5 py-0.5 rounded bg-sky-400/20 hover:bg-sky-400/35 border border-sky-400/40 text-[9px] font-semibold text-sky-200 cursor-pointer whitespace-nowrap"
                                >
                                  Repair (×{hud.shipRepairParts})
                                </button>
                              )}
                              {hud.fatherNoteRevealPending && !hud.fatherNoteDecoded && (
                                <button
                                  type="button"
                                  onPointerDown={(e) => e.stopPropagation()}
                                  onClick={() => {
                                    setCharacterTab('journal');
                                    setCharacterOpen(true);
                                  }}
                                  className="px-1.5 py-0.5 rounded bg-amber-400 text-stone-950 hover:bg-amber-300 text-[9px] font-bold cursor-pointer whitespace-nowrap"
                                >
                                  Letter
                                </button>
                              )}
                            </div>
                          )}
                        </>
                      )}
                    </div>

                    {/* Clean Single-Line Quick Counts */}
                    {hud.mode === 'land' ? (
                      <div className="flex items-center justify-between mt-1 pt-1 border-t border-white/10 text-[9.5px] text-stone-300 tabular-nums">
                        <button
                          onPointerDown={(e) => e.stopPropagation()}
                          onClick={() => {
                            const owned = CROP_TYPES_LIST.filter((c) => (hud.inventory.seedsByCrop?.[c] ?? 0) > 0);
                            if (owned.length === 0) return;
                            const idx = owned.indexOf(hud.selectedSeed);
                            const next = owned[(idx + 1) % owned.length];
                            engineRef.current?.selectSeed(next);
                          }}
                          title="Cycle active seed"
                          className="flex items-center gap-0.5 hover:text-emerald-300 transition-colors cursor-pointer"
                        >
                          <Sprout className="w-2.5 h-2.5 text-emerald-400" />
                          <span>{CROP_DEFS[hud.selectedSeed].name.slice(0, 3)}</span>
                          <span className="text-emerald-300">{hud.inventory.seedsByCrop?.[hud.selectedSeed] ?? 0}</span>
                        </button>
                        <span className="flex items-center gap-0.5">
                          <Droplets className="w-2.5 h-2.5 text-sky-400" />
                          {hud.inventory.waterCharges}/6
                        </span>
                        <span className="flex items-center gap-0.5">
                          <Fish className="w-2.5 h-2.5 text-teal-300" />
                          {hud.inventory.fish ?? 0}
                        </span>
                        <span className="text-stone-400">Age {hud.age}</span>
                        {crewTotal > 0 && <span>C:{crewTotal}</span>}
                      </div>
                    ) : (
                      <div className="flex items-center justify-between gap-2 mt-1 pt-1 border-t border-white/10 text-[9.5px] text-stone-300 tabular-nums">
                        <span className="flex items-center gap-1">
                          <Wind className={`w-2.5 h-2.5 shrink-0 ${hud.windBoost ? 'text-sky-300' : 'text-stone-400'}`} />
                          {hud.speedKnots} kn{hud.windBoost ? ' ↑' : ''}
                        </span>
                        <span>Crew {crewTotal}/{hud.maxCrew}</span>
                        {hud.fishingState === 'casting' && <span className="text-sky-300">Line Out</span>}
                        {hud.fishingState === 'bite' && <span className="text-amber-300 font-bold">Bite!</span>}
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* Top-Right Single-Row Utility Icons + Minimap (automatically hidden indoors) */}
              <div className="flex flex-col items-end gap-1.5 min-w-0 shrink-0 pointer-events-auto">
                <div className="flex items-center gap-1 flex-nowrap">
                  {!isIndoors && (
                    <button
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={() => setShowMap((s) => !s)}
                      className="p-1.5 rounded border border-white/15 text-stone-200 hover:bg-white/15 cursor-pointer shrink-0"
                      style={{ backgroundColor: 'rgba(12, 16, 22, 0.9)' }}
                      aria-label={showMap ? 'Hide minimap' : 'Show minimap'}
                      title={showMap ? 'Hide map' : 'Show map'}
                    >
                      <MapIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                    </button>
                  )}
                  <button
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={() => handleUpdateSettings({ muted: !hud.muted })}
                    className="p-1.5 rounded border border-white/15 text-stone-200 hover:bg-white/15 transition-colors cursor-pointer shrink-0"
                    style={{ backgroundColor: 'rgba(12, 16, 22, 0.9)' }}
                    aria-label={hud.muted ? 'Unmute audio' : 'Mute audio'}
                    title={hud.muted ? 'Unmute' : 'Mute'}
                  >
                    {hud.muted ? <VolumeX className="w-3.5 h-3.5 lg:w-4 lg:h-4" /> : <Volume2 className="w-3.5 h-3.5 lg:w-4 lg:h-4" />}
                  </button>
                  <button
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={() => setInventoryOpen(true)}
                    className="p-1.5 rounded border border-emerald-400/35 text-emerald-200 hover:bg-emerald-500/20 transition-colors cursor-pointer shrink-0"
                    style={{ backgroundColor: 'rgba(12, 16, 22, 0.9)' }}
                    aria-label="Open inventory bag"
                    title="Pack & Equipment"
                  >
                    <Backpack className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                  </button>
                  {hud.nearHomeHouse && (
                    <button
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={() => setTransferTarget('chest')}
                      className="p-1.5 rounded border border-teal-400/45 text-teal-200 hover:bg-teal-500/20 transition-colors cursor-pointer shrink-0"
                      style={{ backgroundColor: 'rgba(12, 16, 22, 0.9)' }}
                      aria-label="Open Homestead Chest"
                      title="Homestead Chest"
                    >
                      <Box className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                    </button>
                  )}
                  <button
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={() => {
                      setCharacterTab('journal');
                      setCharacterOpen(true);
                    }}
                    className={`relative p-1.5 rounded border transition-colors cursor-pointer shrink-0 ${
                      hud.fatherNoteRevealPending && !hud.fatherNoteDecoded
                        ? 'border-amber-300 text-amber-200 hover:bg-amber-500/25'
                        : 'border-amber-400/35 text-amber-200 hover:bg-amber-500/20'
                    }`}
                    style={{ backgroundColor: 'rgba(12, 16, 22, 0.9)' }}
                    aria-label="Open player journal"
                    title="Player Journal & Key Items"
                  >
                    <BookOpen className="w-3.5 h-3.5 lg:w-4 lg:h-4 shrink-0" />
                    {hud.fatherNoteRevealPending && !hud.fatherNoteDecoded && (
                      <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                    )}
                  </button>
                  <button
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={() => {
                      setCharacterTab('stats');
                      setCharacterOpen(true);
                    }}
                    className={`relative p-1.5 rounded border transition-colors cursor-pointer shrink-0 ${
                      (hud.statPoints ?? 0) > 0
                        ? 'border-amber-300 text-amber-200 bg-amber-500/15 hover:bg-amber-500/25'
                        : 'border-amber-400/35 text-amber-200 hover:bg-amber-500/20'
                    }`}
                    style={{ backgroundColor: (hud.statPoints ?? 0) > 0 ? 'rgba(62, 42, 12, 0.92)' : 'rgba(12, 16, 22, 0.9)' }}
                    aria-label="Character stats and gear"
                    title={(hud.statPoints ?? 0) > 0 ? `Stats & Gear (${hud.statPoints} unspent points)` : 'Stats & Gear'}
                  >
                    <Shield className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                    {(hud.statPoints ?? 0) > 0 && (
                      <span className="absolute -top-1 -right-1 min-w-[14px] h-[14px] px-0.5 rounded-full bg-amber-400 text-stone-950 text-[8.5px] font-bold flex items-center justify-center tabular-nums">
                        {hud.statPoints > 99 ? '99' : hud.statPoints}
                      </span>
                    )}
                  </button>
                  <button
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={handleOpenSettings}
                    className="p-1.5 rounded border border-white/15 text-stone-200 hover:bg-white/15 transition-colors cursor-pointer shrink-0"
                    style={{ backgroundColor: 'rgba(12, 16, 22, 0.9)' }}
                    aria-label="Open settings"
                    title="Settings"
                  >
                    <Settings className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                  </button>
                </div>

                {/* Compact secondary row for Interior / Ship actions (never shifts top icon bar!) */}
                {(hud.insideHouse || hud.insideEarlHall || hud.insideTavern || hud.mode === 'sail') && (
                  <div className="flex items-center justify-end gap-1.5 flex-wrap max-w-[46vw] sm:max-w-none">
                    {hud.insideHouse ? (
                      <>
                        <button
                          onClick={() => engineRef.current?.openVillage('skagen', 'house')}
                          className="flex items-center gap-1 px-2.5 py-1 rounded border border-emerald-400/40 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/20 cursor-pointer whitespace-nowrap"
                          style={{ backgroundColor: 'rgba(12, 16, 22, 0.92)' }}
                        >
                          <Home className="w-3.5 h-3.5" />
                          <span>Cabin</span>
                        </button>
                        <button
                          onClick={() => engineRef.current?.exitHouse()}
                          className="px-2.5 py-1 rounded border border-white/20 text-xs font-semibold text-stone-100 hover:bg-white/15 cursor-pointer whitespace-nowrap"
                          style={{ backgroundColor: 'rgba(12, 16, 22, 0.92)' }}
                        >
                          Exit
                        </button>
                      </>
                    ) : hud.insideEarlHall ? (
                      <button
                        onClick={() => engineRef.current?.exitEarlHall()}
                        className="px-2.5 py-1 rounded border border-amber-400/40 text-xs font-semibold text-amber-200 hover:bg-amber-500/20 cursor-pointer whitespace-nowrap"
                        style={{ backgroundColor: 'rgba(12, 16, 22, 0.92)' }}
                      >
                        Exit Hall
                      </button>
                    ) : hud.insideTavern ? (
                      <button
                        onClick={() => engineRef.current?.exitTavern()}
                        className="px-2.5 py-1 rounded border border-amber-400/40 text-xs font-semibold text-amber-200 hover:bg-amber-500/20 cursor-pointer whitespace-nowrap"
                        style={{ backgroundColor: 'rgba(12, 16, 22, 0.92)' }}
                      >
                        Exit Tavern
                      </button>
                    ) : hud.mode === 'sail' ? (
                      <button
                        onClick={() => engineRef.current?.openVillage(undefined, 'shipyard')}
                        className="flex items-center gap-1 px-2.5 py-1 rounded border border-white/15 text-xs font-medium text-stone-100 hover:bg-white/15 transition-colors cursor-pointer whitespace-nowrap"
                        style={{ backgroundColor: 'rgba(12, 16, 22, 0.92)' }}
                      >
                        <Anchor className="w-3.5 h-3.5 text-amber-300" />
                        <span>Ship</span>
                      </button>
                    ) : null}
                  </div>
                )}

                {/* Minimap strictly visible outdoors only */}
                {showMap && !isIndoors && <Minimap data={hud.minimap} />}

                {/* Persistent active mission prompt — stays until completed */}
                {missionText && (
                  <div
                    className="pointer-events-none px-2.5 py-1.5 rounded border border-amber-400/60 text-amber-100 text-[10.5px] font-semibold text-right max-w-[46vw] sm:max-w-[260px] shadow-lg leading-snug"
                    style={{ backgroundColor: 'rgba(32, 22, 8, 0.94)' }}
                  >
                    <span className="text-amber-300 font-bold uppercase tracking-wide text-[9px] block">Mission</span>
                    <span>{missionText}</span>
                  </div>
                )}

                {hud.earlCaveSummonsPending && (
                  <div
                    className="pointer-events-none flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-amber-300/70 text-amber-100 text-[10.5px] font-bold shadow-lg max-w-[46vw] sm:max-w-[260px]"
                    style={{ backgroundColor: 'rgba(42, 26, 8, 0.94)' }}
                  >
                    <Crown className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    <span className="leading-snug">Earl Hakon Summons You · 1,000g Gift</span>
                  </div>
                )}
                {hud.skagenRaidActive && (
                  <div
                    className="pointer-events-none flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-red-400/70 text-red-100 text-[10.5px] font-bold shadow-lg max-w-[46vw] sm:max-w-[260px]"
                    style={{ backgroundColor: 'rgba(48, 14, 14, 0.94)' }}
                  >
                    <Swords className="w-3.5 h-3.5 text-red-300 shrink-0" />
                    <span className="leading-snug tabular-nums">
                      {hud.skagenRaidPhase === 'approaching'
                        ? 'Bandit Raid Incoming'
                        : hud.skagenRaidMoraleBroken
                          ? `Bandits Breaking · ${hud.skagenRaidBanditsLeft ?? 0} left`
                          : `Skagen Raid · ${hud.skagenRaidBanditsLeft ?? 0} left`}
                    </span>
                  </div>
                )}
                {hud.banner && (
                  <div
                    key={hud.banner.id}
                    className={`pointer-events-none px-3 py-1.5 rounded border text-[11px] font-semibold text-right max-w-[46vw] sm:max-w-[280px] shadow-lg ${
                      hud.banner.tone === 'gold'
                        ? 'border-amber-400/50 text-amber-200'
                        : hud.banner.tone === 'danger'
                          ? 'border-red-400/50 text-red-200'
                          : 'border-white/20 text-stone-100'
                    }`}
                    style={{ backgroundColor: 'rgba(14, 18, 24, 0.9)' }}
                  >
                    {hud.banner.text}
                  </div>
                )}
              </div>
            </div>
          </div>
            );
          })()}

          {/* CONTEXTUAL QUICK-ACTION PILLS (Only shown when relevant: fishing, chopping wood, battle, or hungry/hurt) */}
          {hud.mode === 'land' && !hud.placingFurniture && (() => {
            const showAxe =
              (hud.contextPrompt?.action === 'cut_tree' || hud.contextPrompt?.action === 'chop_wood') &&
              hud.unlockedWeapons.includes('axe') &&
              hud.weapon !== 'axe';
            const showRod =
              hud.contextPrompt?.action === 'pier_fish' ||
              (hud.onPier && hud.secondaryPrompt?.action !== 'pier_fish');
            const combatOrder: WeaponId[] = ['sword', 'spear', 'bow'];
            const bestCombat = combatOrder.find((w) => hud.unlockedWeapons.includes(w));
            const showWeapon =
              Boolean(bestCombat) &&
              (hud.battleActive || hud.earlChallengeActive || hud.activeIslandEnemies > 0) &&
              (hud.weapon === 'unarmed' || hud.weapon === 'axe');
            const hasCookedFood =
              Object.values(hud.cookedFoods ?? {}).some((q) => q > 0) ||
              Object.values(hud.bakeryItems ?? {}).some((q) => q > 0);
            const showFood = hasCookedFood && (hud.hunger < 65 || hud.hp < hud.maxHp * 0.7);
            if (!showAxe && !showRod && !showWeapon && !showFood) return null;
            return (
              <div className="absolute left-1/2 -translate-x-1/2 bottom-[max(0.85rem,calc(env(safe-area-inset-bottom)+0.5rem))] md:bottom-4 z-15 flex items-center gap-1.5 pointer-events-auto">
                {showAxe && (
                  <button
                    type="button"
                    onClick={() => engineRef.current?.selectWeapon('axe')}
                    className="flex flex-col items-center justify-center min-w-[52px] h-11 px-2 rounded-lg border border-orange-300/60 text-orange-200 text-[9px] font-semibold transition-transform active:scale-95 cursor-pointer shadow-lg"
                    style={{ backgroundColor: 'rgba(12, 16, 22, 0.9)' }}
                  >
                    <Axe className="w-4 h-4 text-orange-300" />
                    <span className="mt-0.5 leading-none">Axe</span>
                  </button>
                )}
                {showRod && (
                  <button
                    type="button"
                    onClick={() => engineRef.current?.openPierFishing()}
                    className={`flex flex-col items-center justify-center min-w-[56px] h-11 px-2 rounded-lg border text-[9px] font-semibold transition-transform active:scale-95 cursor-pointer shadow-lg ${
                      hud.hasFishingRod
                        ? 'border-teal-300/70 text-teal-200'
                        : 'border-rose-400/60 text-rose-200'
                    }`}
                    style={{ backgroundColor: 'rgba(12, 16, 22, 0.9)' }}
                  >
                    <Fish className={`w-4 h-4 ${hud.hasFishingRod ? 'text-teal-300' : 'text-rose-300'}`} />
                    <span className="mt-0.5 leading-none tabular-nums">
                      {hud.hasFishingRod ? `Rod ${hud.fishingRodDurability}/${FISHING_ROD_MAX_USES}` : 'No Rod'}
                    </span>
                  </button>
                )}
                {showWeapon && bestCombat && (
                  <button
                    type="button"
                    onClick={() => engineRef.current?.selectWeapon(bestCombat)}
                    className="flex flex-col items-center justify-center min-w-[52px] h-11 px-2 rounded-lg border border-amber-300/70 text-amber-200 text-[9px] font-semibold transition-transform active:scale-95 cursor-pointer shadow-lg"
                    style={{ backgroundColor: 'rgba(12, 16, 22, 0.9)' }}
                  >
                    <Swords className="w-4 h-4 text-amber-300" />
                    <span className="mt-0.5 leading-none">{WEAPONS[bestCombat].shortName}</span>
                  </button>
                )}
                {showFood && (
                  <button
                    type="button"
                    onClick={() => setInventoryOpen(true)}
                    className="flex flex-col items-center justify-center min-w-[52px] h-11 px-2 rounded-lg border border-amber-300/70 text-amber-200 text-[9px] font-semibold transition-transform active:scale-95 cursor-pointer shadow-lg"
                    style={{ backgroundColor: 'rgba(12, 16, 22, 0.9)' }}
                  >
                    <Utensils className="w-4 h-4 text-amber-200" />
                    <span className="mt-0.5 leading-none">Food</span>
                  </button>
                )}
              </div>
            );
          })()}

          {/* BOTTOM-LEFT: Touch-Friendly Virtual Joystick + Clean Collapsible Merc Controls */}
          <div className="absolute bottom-[max(0.625rem,env(safe-area-inset-bottom))] left-[max(0.625rem,env(safe-area-inset-left))] z-20 flex flex-col items-start gap-1.5">
            {hud.mode === 'land' && !hud.insideHouse && !hud.insideEarlHall && !hud.insideTavern && (crewTotal > 0 || hud.battleActive) && (
              <div className="relative flex flex-col items-start gap-1.5">
                {mercsOpen && (
                  <div
                    className="p-2 rounded-xl border border-amber-400/35 shadow-2xl space-y-1.5 w-[206px]"
                    style={{ backgroundColor: 'rgba(12, 16, 22, 0.94)' }}
                    onPointerDown={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center justify-between px-0.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                        Merc Orders ({crewTotal})
                      </span>
                      <button
                        type="button"
                        onClick={() => setMercsOpen(false)}
                        aria-label="Close merc controls"
                        className="p-0.5 rounded text-stone-400 hover:text-stone-100 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="text-[9.5px] text-stone-400 px-0.5">Formation</div>
                    <div className="grid grid-cols-3 gap-1">
                      {([
                        ['shield_wall', 'Wall'],
                        ['wedge', 'Wedge'],
                        ['skirmish', 'Skirmish'],
                      ] as [BattleFormation, string][]).map(([fid, label]) => (
                        <button
                          key={fid}
                          type="button"
                          onClick={() => engineRef.current?.setFormation(fid)}
                          className={`py-1.5 px-1 rounded-md text-[10px] font-bold transition-colors whitespace-nowrap cursor-pointer border ${
                            hud.formation === fid
                              ? 'bg-amber-400 text-stone-950 border-amber-300'
                              : 'text-amber-100/90 border-white/15 bg-white/5 hover:bg-white/10'
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                    <div className="text-[9.5px] text-stone-400 px-0.5 pt-0.5">Command</div>
                    <div className="grid grid-cols-3 gap-1">
                      {([
                        ['follow', 'Follow', 'Z'],
                        ['charge', 'Charge', 'X'],
                        ['hold', 'Hold', 'C'],
                      ] as [BattleOrder, string, string][]).map(([id, label, key]) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() => engineRef.current?.setOrder(id)}
                          className={`py-1.5 px-1 rounded-md text-[10px] font-bold transition-colors whitespace-nowrap cursor-pointer border ${
                            hud.order === id
                              ? 'bg-sky-400 text-stone-950 border-sky-300'
                              : 'text-stone-200 border-white/15 bg-white/5 hover:bg-white/10'
                          }`}
                        >
                          <span className="hidden sm:inline text-[9px] opacity-70 mr-0.5">{key}</span>
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                <button
                  type="button"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={() => setMercsOpen((v) => !v)}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-full border text-[10.5px] font-semibold shadow-lg transition-colors cursor-pointer whitespace-nowrap ${
                    mercsOpen
                      ? 'bg-amber-400 text-stone-950 border-amber-300'
                      : 'border-amber-300/45 text-amber-100 hover:bg-white/15'
                  }`}
                  style={mercsOpen ? undefined : { backgroundColor: 'rgba(12, 16, 22, 0.88)' }}
                >
                  <Users className="w-3.5 h-3.5 shrink-0" />
                  <span className="tabular-nums">
                    Mercs {crewTotal > 0 ? `(${crewTotal})` : ''}
                  </span>
                  <span className={`text-[9.5px] uppercase font-bold ${mercsOpen ? 'text-stone-800' : 'text-sky-300'}`}>
                    · {hud.order}
                  </span>
                  {mercsOpen ? (
                    <ChevronDown className="w-3.5 h-3.5 shrink-0" />
                  ) : (
                    <ChevronUp className="w-3.5 h-3.5 shrink-0" />
                  )}
                </button>
              </div>
            )}
            <VirtualJoystick onChange={(x, y) => engineRef.current?.setJoystick(x, y)} />
          </div>

          {/* BOTTOM-RIGHT: Ergonomic Two-Thumb Landscape Action Cluster (zero overlap) */}
          <div className="absolute bottom-[max(0.625rem,env(safe-area-inset-bottom))] right-[max(0.625rem,env(safe-area-inset-right))] z-20 flex flex-col items-end gap-1.5 max-w-[54vw] lg:max-w-none">
            {hud.eagleState?.inFlight ? (
              <div
                className="flex flex-col items-end gap-1.5"
                onPointerDown={(e) => e.stopPropagation()}
              >
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => engineRef.current?.commandEagleAttackHunt()}
                    className="px-3 py-2 rounded-full border border-red-400/75 text-red-100 font-bold text-[11px] lg:text-xs shadow-lg active:scale-95 cursor-pointer whitespace-nowrap"
                    style={{ backgroundColor: 'rgba(54, 14, 14, 0.92)' }}
                  >
                    Attack / Hunt
                  </button>
                  <button
                    type="button"
                    onClick={() => engineRef.current?.landEagle()}
                    className="px-3 py-2 rounded-full border border-emerald-400/70 text-emerald-100 font-bold text-[11px] lg:text-xs shadow-lg active:scale-95 cursor-pointer whitespace-nowrap"
                    style={{ backgroundColor: 'rgba(12, 34, 24, 0.92)' }}
                  >
                    Land
                  </button>
                  <button
                    type="button"
                    onPointerDown={(e) => {
                      e.stopPropagation();
                      engineRef.current?.setEagleClimbHeld(true);
                    }}
                    onPointerUp={() => engineRef.current?.setEagleClimbHeld(false)}
                    onPointerLeave={() => engineRef.current?.setEagleClimbHeld(false)}
                    onPointerCancel={() => engineRef.current?.setEagleClimbHeld(false)}
                    className="px-3 py-2 rounded-full border border-amber-300/65 text-amber-100 font-bold text-[11px] lg:text-xs shadow-lg active:scale-95 cursor-pointer whitespace-nowrap"
                    style={{ backgroundColor: 'rgba(22, 18, 10, 0.92)' }}
                  >
                    Climb / Flap
                  </button>
                  <button
                    type="button"
                    onPointerDown={(e) => {
                      e.stopPropagation();
                      engineRef.current?.setEagleDiveHeld(true);
                    }}
                    onPointerUp={() => engineRef.current?.setEagleDiveHeld(false)}
                    onPointerLeave={() => engineRef.current?.setEagleDiveHeld(false)}
                    onPointerCancel={() => engineRef.current?.setEagleDiveHeld(false)}
                    className="px-3 py-2 rounded-full border border-orange-400/70 text-orange-100 font-bold text-[11px] lg:text-xs shadow-lg active:scale-95 cursor-pointer whitespace-nowrap"
                    style={{ backgroundColor: 'rgba(30, 14, 10, 0.92)' }}
                  >
                    Dive / Swoop
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => engineRef.current?.exitEagleView()}
                  className="px-4 py-1.5 rounded-full bg-amber-400 hover:bg-amber-300 text-stone-950 font-extrabold text-[11px] lg:text-xs shadow-lg active:scale-95 cursor-pointer whitespace-nowrap"
                >
                  Return to Body
                </button>
              </div>
            ) : hud.mode === 'sail' ? (
              /* Compact non-overlapping Voyage Speed + Walk Deck pills + 2x2 sailing control grid */
              <div
                className="flex flex-col items-end gap-1.5 w-[200px] lg:w-[236px]"
                onPointerDown={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-end gap-1.5 w-full">
                  <button
                    onClick={() => engineRef.current?.toggleVoyageSpeed()}
                    className={`flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-full text-[10.5px] font-bold border shadow-md active:scale-95 transition-transform cursor-pointer whitespace-nowrap ${
                      hud.voyageTimeScale > 1
                        ? 'bg-sky-500/90 text-stone-950 border-sky-300'
                        : hud.voyageSlowReason === 'Enemy Ship'
                          ? 'bg-red-900/90 text-red-100 border-red-400/70'
                          : 'text-stone-200 border-white/25 hover:bg-white/10'
                    }`}
                    style={
                      hud.voyageTimeScale > 1 || hud.voyageSlowReason === 'Enemy Ship'
                        ? undefined
                        : { backgroundColor: 'rgba(14, 18, 24, 0.88)' }
                    }
                    title="Toggle open-water voyage time acceleration"
                  >
                    <Wind className="w-3 h-3 shrink-0" />
                    <span>
                      {hud.voyageTimeScale > 1
                        ? 'Voyage: Fast'
                        : hud.voyageSlowReason && hud.voyageSlowReason !== 'Manual'
                          ? `x1 · ${hud.voyageSlowReason}`
                          : 'Voyage: x1'}
                    </span>
                  </button>
                  <button
                    onClick={() => engineRef.current?.toggleWalkShipDeck()}
                    className={`flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-full text-[10.5px] font-bold border shadow-md active:scale-95 transition-transform cursor-pointer whitespace-nowrap ${
                      hud.walkingOnShip
                        ? 'bg-emerald-500 text-stone-950 border-emerald-300'
                        : 'text-amber-100 border-amber-300/45 hover:bg-white/10'
                    }`}
                    style={hud.walkingOnShip ? undefined : { backgroundColor: 'rgba(14, 18, 24, 0.88)' }}
                  >
                    <span>{hud.walkingOnShip ? 'Take Helm' : 'Walk Deck'}</span>
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-1.5 w-full">
                {hud.contextPrompt ? (
                  <button
                    onClick={() => engineRef.current?.triggerContextAction(hud.contextPrompt?.action)}
                    className="flex items-center justify-center gap-1 px-2.5 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-[11px] sm:text-xs shadow-lg active:scale-95 transition-transform cursor-pointer whitespace-nowrap truncate"
                  >
                    <Anchor className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{hud.contextPrompt.shortLabel}</span>
                  </button>
                ) : (
                  <button
                    onClick={() => engineRef.current?.openVillage(undefined, 'shipyard')}
                    className="flex items-center justify-center gap-1 px-2.5 py-2.5 rounded-full border border-white/20 text-stone-200 font-semibold text-[11px] sm:text-xs cursor-pointer whitespace-nowrap"
                    style={{ backgroundColor: 'rgba(14, 18, 24, 0.86)' }}
                  >
                    <Anchor className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    <span>Shipyard</span>
                  </button>
                )}

                {hud.secondaryPrompt ? (
                  <button
                    onClick={() => engineRef.current?.triggerContextAction(hud.secondaryPrompt?.action)}
                    className={`flex items-center justify-center gap-1 px-2.5 py-2.5 rounded-full border font-semibold text-[11px] sm:text-xs shadow-lg active:scale-95 cursor-pointer whitespace-nowrap truncate ${
                      hud.secondaryPrompt.action === 'board_earl_raid'
                        ? 'border-amber-300/65 text-amber-100'
                        : hud.secondaryPrompt.action === 'dock'
                          ? 'border-amber-300/45 text-amber-100'
                          : 'border-teal-300/45 text-teal-100'
                    }`}
                    style={{
                      backgroundColor:
                        hud.secondaryPrompt.action === 'board_earl_raid'
                          ? 'rgba(58, 32, 16, 0.92)'
                          : hud.secondaryPrompt.action === 'dock'
                            ? 'rgba(28, 26, 20, 0.92)'
                            : 'rgba(12, 28, 34, 0.9)',
                    }}
                  >
                    {hud.secondaryPrompt.action === 'board_earl_raid' ? (
                      <Swords className="w-3.5 h-3.5 shrink-0 text-amber-300" />
                    ) : hud.secondaryPrompt.action === 'dock' ? (
                      <Hammer className="w-3.5 h-3.5 shrink-0 text-amber-300" />
                    ) : (
                      <Fish className="w-3.5 h-3.5 shrink-0" />
                    )}
                    <span className="truncate">{hud.secondaryPrompt.shortLabel}</span>
                  </button>
                ) : (
                  <button
                    disabled
                    className="flex items-center justify-center gap-1 px-2.5 py-2.5 rounded-full border border-white/10 text-stone-500 font-semibold text-[11px] sm:text-xs whitespace-nowrap"
                    style={{ backgroundColor: 'rgba(14, 18, 24, 0.55)' }}
                  >
                    <Fish className="w-3.5 h-3.5 shrink-0" />
                    <span>{hud.fishingState === 'casting' ? 'Waiting' : 'Line'}</span>
                  </button>
                )}

                <button
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    engineRef.current?.setBoostHeld(true);
                  }}
                  onPointerUp={() => engineRef.current?.setBoostHeld(false)}
                  onPointerLeave={() => engineRef.current?.setBoostHeld(false)}
                  onPointerCancel={() => engineRef.current?.setBoostHeld(false)}
                  className="flex items-center justify-center gap-1 px-2.5 py-2.5 rounded-full border border-sky-300/50 text-sky-200 font-semibold text-[11px] sm:text-xs active:scale-95 cursor-pointer whitespace-nowrap"
                  style={{ backgroundColor: 'rgba(14, 24, 34, 0.9)' }}
                >
                  <Zap className="w-3.5 h-3.5 shrink-0" />
                  <span>Oar Boost</span>
                </button>
                <button
                  onClick={() => engineRef.current?.performAttack()}
                  className="flex items-center justify-center gap-1 px-2.5 py-2.5 rounded-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-[11px] sm:text-xs active:scale-95 shadow-lg cursor-pointer whitespace-nowrap"
                >
                  <Swords className="w-3.5 h-3.5 shrink-0" />
                  <span>Shoot</span>
                </button>
                </div>
              </div>
            ) : hud.drivingWagon || hud.drivingBramWagon || hud.drivingAleWagon ? (
              /* Streamlined Wagon Driving Controls: Step Down, Lead (Rope), and compact Weapon Dial */
              <div className="flex flex-col items-end gap-2">
                {canSwitchWeapons && (
                  <RadialWeaponDial
                    weapon={hud.weapon}
                    unlockedWeapons={hud.unlockedWeapons}
                    extraWeaponTypes={craftedWeaponTypes}
                    craftedBadge={
                      equippedCrafted && equippedRarityDef
                        ? {
                            label: equippedRarityDef.label,
                            damage: equippedCrafted.damage,
                            badgeClass: equippedRarityDef.badgeClass,
                          }
                        : null
                    }
                    onSelect={(wId) => engineRef.current?.selectWeapon(wId)}
                    magicUnlocked={hud.magicUnlocked}
                    focus={hud.focus}
                    maxFocus={hud.maxFocus}
                    onCastSpell={(id) => engineRef.current?.castNorseRitual(id)}
                    onOpenCraft={() => setCraftOpen(true)}
                    torchState={hud.torchState}
                    onToggleTorch={() => engineRef.current?.toggleHoldTorch()}
                  />
                )}
                <div className="flex flex-wrap items-center justify-end gap-2">
                  {hud.drivingBramWagon || hud.drivingAleWagon ? (
                    <div
                      className="px-3 py-1.5 rounded-lg border border-amber-300/40 text-amber-100 text-[11px] font-semibold tabular-nums shadow"
                      style={{ backgroundColor: 'rgba(20, 18, 12, 0.9)' }}
                    >
                      {hud.drivingAleWagon ? '1 Ox · 4 Ale Barrels → Tavern' : '4 Oxen · 4 Big Cows → Docks'}
                    </div>
                  ) : (
                    <>
                      {hud.wagonAnimalIds.length > 0 && (
                        <div
                          className="px-3 py-1.5 rounded-lg border border-sky-300/40 text-sky-100 text-[11px] font-semibold tabular-nums shadow"
                          style={{ backgroundColor: 'rgba(14, 22, 28, 0.9)' }}
                        >
                          Wagon: {hud.wagonAnimalIds.length} ·{' '}
                          {hud.livestock.some((a) => hud.wagonAnimalIds.includes(a.id) && a.transitPurpose === 'to_pen')
                            ? hud.wagonNearPen
                              ? 'At Pen — Unload'
                              : 'Drive to Pen'
                            : hud.wagonNearButcher
                              ? 'At Butcher — Step Down to Sell'
                              : "Drive to Bjorn's Butcher"}
                        </div>
                      )}
                      {hud.wagonNearPen && hud.animalsToUnloadCount > 0 && (
                        <button
                          type="button"
                          onClick={() => engineRef.current?.unloadAnimalsAtPen()}
                          className="px-3.5 py-2.5 rounded-full bg-emerald-400 hover:bg-emerald-300 text-stone-950 font-bold text-xs shadow-lg active:scale-95 transition-transform cursor-pointer whitespace-nowrap tabular-nums"
                        >
                          Unload ({hud.animalsToUnloadCount}) at Pen
                        </button>
                      )}
                      {(hud.hitchedHorseIds?.length || hud.hitchedHorseId) && (
                        <button
                          type="button"
                          onClick={() => engineRef.current?.unhitchHorseFromWagon()}
                          className="px-3.5 py-2.5 rounded-full border border-rose-300/55 text-rose-200 font-semibold text-xs shadow-lg active:scale-95 transition-transform cursor-pointer whitespace-nowrap tabular-nums"
                          style={{ backgroundColor: 'rgba(28, 14, 14, 0.9)' }}
                        >
                          Unhitch ({hud.hitchedHorseIds?.length || 1}/{MAX_HITCHED_HORSES})
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => engineRef.current?.leadHitchedHorseFromWagon()}
                        className="px-3.5 py-2.5 rounded-full border border-amber-300/55 text-amber-200 font-semibold text-xs shadow-lg active:scale-95 transition-transform cursor-pointer whitespace-nowrap"
                        style={{ backgroundColor: 'rgba(20, 18, 12, 0.9)' }}
                      >
                        Lead (Rope)
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => engineRef.current?.stepDownFromWagon()}
                    className="px-4 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-xs shadow-lg active:scale-95 transition-transform cursor-pointer whitespace-nowrap"
                  >
                    Step Down
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* Quick Owned-Seed Selector Row when aiming at an empty farm plot */}
                {hud.contextPrompt?.action === 'plant' && (
                  <div className="flex flex-wrap justify-end items-center gap-1.5 mb-1">
                    {CROP_TYPES_LIST.filter((c) => (hud.inventory.seedsByCrop?.[c] ?? 0) > 0).map((c) => {
                      const active = hud.selectedSeed === c;
                      return (
                        <button
                          key={c}
                          onClick={() => engineRef.current?.selectSeed(c)}
                          className={`px-2.5 py-1.5 rounded-full text-[11px] font-semibold border transition cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-emerald-500 text-stone-950 border-emerald-300 shadow'
                              : 'text-stone-100 border-white/20 hover:border-emerald-400/60'
                          }`}
                          style={active ? undefined : { backgroundColor: 'rgba(14, 18, 24, 0.88)' }}
                        >
                          {CROP_DEFS[c].name} ({hud.inventory.seedsByCrop?.[c] ?? 0})
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Primary Context Button (Plant / Water / Harvest / Fill / Market / Land / Board / Claim) */}
                <div className="flex flex-wrap justify-end items-center gap-2">
                  {hud.contextPrompt && hud.contextPrompt.action !== 'inspect' && (
                    <button
                      onClick={() => engineRef.current?.triggerContextAction(hud.contextPrompt?.action)}
                      className="flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-xs sm:text-sm shadow-lg active:scale-95 transition-transform cursor-pointer whitespace-nowrap"
                    >
                      <Hand className="w-4 h-4 shrink-0" />
                      <span className="hidden sm:inline">[{hud.contextPrompt.key}]</span>
                      <span>{hud.contextPrompt.shortLabel}</span>
                    </button>
                  )}

                  {hud.secondaryPrompt && (
                    <button
                      onClick={() => engineRef.current?.triggerContextAction(hud.secondaryPrompt?.action)}
                      className="px-3.5 py-2.5 rounded-full border border-white/25 text-stone-100 font-semibold text-xs shadow-lg cursor-pointer whitespace-nowrap"
                      style={{ backgroundColor: 'rgba(14, 18, 24, 0.86)' }}
                    >
                      {hud.secondaryPrompt.shortLabel}
                    </button>
                  )}

                  {hud.mounted && (
                    <button
                      onClick={() => engineRef.current?.toggleHorseGait()}
                      className="px-3 py-2.5 rounded-full border border-amber-400/45 text-amber-200 font-semibold text-xs cursor-pointer whitespace-nowrap"
                      style={{ backgroundColor: 'rgba(14, 18, 24, 0.86)' }}
                    >
                      {hud.horseGait === 'gallop' ? 'Gallop' : 'Walk'}
                    </button>
                  )}

                  {hud.leadingHorseId && !hud.mounted && (
                    <button
                      type="button"
                      onClick={() => engineRef.current?.releaseLeadingHorse()}
                      className="px-3 py-2.5 rounded-full border border-amber-300/60 text-amber-200 font-semibold text-xs shadow-lg active:scale-95 transition-transform cursor-pointer whitespace-nowrap"
                      style={{ backgroundColor: 'rgba(28, 22, 12, 0.9)' }}
                    >
                      Release / Tie
                    </button>
                  )}

                  {(hud.mounted || hud.canMountHorse) && (
                    <button
                      onClick={() => engineRef.current?.triggerContextAction('mount')}
                      className="px-3 py-2.5 rounded-full border border-white/25 text-stone-100 font-semibold text-xs cursor-pointer whitespace-nowrap"
                      style={{ backgroundColor: 'rgba(14, 18, 24, 0.86)' }}
                    >
                      {hud.mounted ? 'Dismount' : 'Mount'}
                    </button>
                  )}

                  {(hud.leadingAnimalIds?.length ?? 0) > 0 && !hud.drivingWagon && (
                    <div
                      className="px-3 py-1.5 rounded-lg border border-amber-300/40 text-amber-100 text-[11px] font-semibold tabular-nums shadow"
                      style={{ backgroundColor: 'rgba(18, 22, 26, 0.9)' }}
                    >
                      Rope Caravan: {hud.leadingAnimalIds.length} ·{' '}
                      {hud.livestock.some((a) => hud.leadingAnimalIds.includes(a.id) && a.transitPurpose === 'to_pen')
                        ? hud.playerNearPen
                          ? 'At Pen — Unload'
                          : 'Lead to Pen'
                        : hud.playerNearButcher
                          ? 'At Butcher — Sell'
                          : "Lead to Bjorn's Butcher"}
                    </div>
                  )}
                  {hud.wagonAnimalIds.length > 0 && (
                    <div
                      className="px-3 py-1.5 rounded-lg border border-sky-300/40 text-sky-100 text-[11px] font-semibold tabular-nums shadow"
                      style={{ backgroundColor: 'rgba(14, 22, 28, 0.9)' }}
                    >
                      Wagon: {hud.wagonAnimalIds.length} ·{' '}
                      {hud.livestock.some((a) => hud.wagonAnimalIds.includes(a.id) && a.transitPurpose === 'to_pen')
                        ? hud.wagonNearPen
                          ? 'At Pen — Unload'
                          : 'Drive to Pen'
                        : hud.wagonNearButcher
                          ? 'At Butcher — Sell'
                          : "Drive to Bjorn's Butcher"}
                    </div>
                  )}
                  {(hud.leadingHorseId || hud.canMountHorse) && !hud.mounted && !hud.drivingWagon && (
                    <button
                      type="button"
                      onClick={() => engineRef.current?.sendHorseHome()}
                      className="px-3 py-2.5 rounded-full border border-sky-400/45 text-sky-200 font-semibold text-xs cursor-pointer whitespace-nowrap"
                      style={{ backgroundColor: 'rgba(14, 22, 32, 0.88)' }}
                    >
                      Go Home
                    </button>
                  )}
                </div>

                {/* Ergonomic Two-Thumb Landscape Combat Arc/Grid (Zero Overlap) */}
                <div
                  className="flex items-end gap-2 lg:gap-2.5"
                  onPointerDown={(e) => e.stopPropagation()}
                >
                  {/* Secondary Controls arranged cleanly beside primary Attack */}
                  <div className="flex flex-col items-end gap-1.5">
                    {/* Optional Bow Special Arrows / Fire / Torch row */}
                    {(hud.weapon === 'bow' || (hud.torchState.holding !== 'none' && !hud.torchState.planted) || hud.spearThrown) && (
                      <div className="flex flex-wrap justify-end items-center gap-1 max-w-[240px]">
                        {hud.spearThrown && (hud.weapon === 'spear' || hud.weapon === 'unarmed') && (
                          <div
                            className="flex items-center gap-1 px-2 py-1 rounded-full border border-amber-400/55 text-amber-200 font-semibold text-[10px] whitespace-nowrap tabular-nums"
                            style={{ backgroundColor: 'rgba(14, 18, 24, 0.88)' }}
                          >
                            <Swords className="w-3 h-3 shrink-0" />
                            <span>{hud.spearThrownDist > 0 ? `Spear ${hud.spearThrownDist}m` : 'Spear thrown'}</span>
                          </div>
                        )}
                        {hud.weapon === 'bow' &&
                          ARROW_TYPE_LIST.some((t) => t !== 'standard' && (hud.specialArrows?.[t as SpecialArrowType] ?? 0) > 0) &&
                          ARROW_TYPE_LIST.filter(
                            (t) => t === 'standard' || (hud.specialArrows?.[t as SpecialArrowType] ?? 0) > 0,
                          ).map((t) => {
                            const def = ARROW_TYPE_DEFS[t];
                            const active = (hud.selectedArrowType ?? 'standard') === t;
                            const qty = t === 'standard' ? hud.arrows : (hud.specialArrows?.[t as SpecialArrowType] ?? 0);
                            return (
                              <button
                                key={t}
                                type="button"
                                onPointerDown={(e) => e.stopPropagation()}
                                onClick={() => engineRef.current?.selectArrowType(t)}
                                className={`px-2 py-1 rounded-full text-[9.5px] font-bold border transition cursor-pointer whitespace-nowrap tabular-nums ${
                                  active
                                    ? 'bg-amber-400 text-stone-950 border-amber-200 shadow'
                                    : 'text-stone-100 border-white/25 hover:border-amber-300/60'
                                }`}
                                style={active ? undefined : { backgroundColor: 'rgba(14, 18, 24, 0.88)' }}
                              >
                                {def.shortLabel} {qty}
                              </button>
                            );
                          })}
                        {hud.torchState.holding !== 'none' && !hud.torchState.planted && (
                          <>
                            {hud.weapon !== 'unarmed' && (
                              <button
                                type="button"
                                onPointerDown={(e) => {
                                  e.stopPropagation();
                                  engineRef.current?.performTorchAttack();
                                }}
                                onPointerUp={(e) => e.stopPropagation()}
                                onPointerCancel={(e) => e.stopPropagation()}
                                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-full font-bold text-[10.5px] active:scale-95 shadow-lg cursor-pointer whitespace-nowrap border ${
                                  hud.torchState.holding === 'lit'
                                    ? 'bg-orange-600 hover:bg-orange-500 border-amber-300/75 text-white'
                                    : 'bg-stone-700 hover:bg-stone-600 border-stone-400/50 text-stone-100'
                                }`}
                              >
                                <Flame className="w-3 h-3 shrink-0" />
                                <span>{hud.torchState.holding === 'lit' ? 'Torch Hit' : 'Bash'}</span>
                              </button>
                            )}
                            <button
                              type="button"
                              onPointerDown={(e) => e.stopPropagation()}
                              onPointerUp={(e) => e.stopPropagation()}
                              onPointerCancel={(e) => e.stopPropagation()}
                              onClick={() => engineRef.current?.togglePlantTorch()}
                              className="flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-amber-900/90 hover:bg-amber-800 border border-amber-400/65 text-amber-100 font-bold text-[10.5px] active:scale-95 shadow-lg cursor-pointer whitespace-nowrap"
                            >
                              <Flame className="w-3 h-3 text-amber-300 shrink-0" />
                              <span>Plant Torch</span>
                            </button>
                          </>
                        )}
                        {hud.weapon === 'bow' &&
                          (hud.arrows ?? 0) > 0 &&
                          (hud.arrowIgnited || hud.arrowIgniting || hud.torchState.holding === 'lit' || hud.nearFireSource) &&
                          (hud.arrowIgnited ? (
                            <div
                              className="flex items-center gap-1 px-2.5 py-1 rounded-full border border-orange-400/75 text-orange-200 font-bold text-[10px] shadow-lg whitespace-nowrap"
                              style={{ backgroundColor: 'rgba(54, 22, 8, 0.92)' }}
                            >
                              <Flame className="w-3 h-3 text-orange-400 shrink-0" />
                              <span>Fire Ready</span>
                            </div>
                          ) : hud.arrowIgniting ? (
                            <div
                              className="flex items-center gap-1 px-2.5 py-1 rounded-full border border-amber-400/80 text-amber-200 font-bold text-[10px] shadow-lg whitespace-nowrap"
                              style={{ backgroundColor: 'rgba(66, 30, 8, 0.92)' }}
                            >
                              <Flame className="w-3 h-3 text-amber-400 shrink-0" />
                              <span>Igniting...</span>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onPointerDown={(e) => e.stopPropagation()}
                              onPointerUp={(e) => e.stopPropagation()}
                              onPointerCancel={(e) => e.stopPropagation()}
                              onClick={() => engineRef.current?.igniteEquippedArrow()}
                              className="flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-orange-500 hover:bg-orange-400 text-stone-950 font-bold text-[10.5px] active:scale-95 shadow-lg cursor-pointer whitespace-nowrap"
                            >
                              <Flame className="w-3 h-3 shrink-0" />
                              <span>{hud.torchState.planted ? 'Light Arrow' : 'Ignite'}</span>
                            </button>
                          ))}
                      </div>
                    )}

                    {/* Top arc row: Hold Throw (spear) or Block / Shield Back (sword) + Radial Weapon Slot */}
                    <div className="flex items-center justify-end gap-1.5">
                      {hud.weapon === 'sword' && !hud.drivingWagon && (
                        <button
                          type="button"
                          onPointerDown={(e) => e.stopPropagation()}
                          onPointerUp={(e) => e.stopPropagation()}
                          onPointerCancel={(e) => e.stopPropagation()}
                          onClick={() => engineRef.current?.toggleShieldOnBack()}
                          className={`flex items-center gap-1 px-2.5 py-2 rounded-full border font-semibold text-[10.5px] active:scale-95 transition-colors cursor-pointer whitespace-nowrap ${
                            hud.shieldOnBack
                              ? 'bg-amber-400 text-stone-950 border-amber-300 shadow-lg'
                              : 'border-white/25 text-stone-100'
                          }`}
                          style={hud.shieldOnBack ? undefined : { backgroundColor: 'rgba(14, 18, 24, 0.88)' }}
                        >
                          {hud.shieldOnBack ? <Swords className="w-3.5 h-3.5" /> : <Shield className="w-3.5 h-3.5" />}
                          <span>{hud.shieldOnBack ? '2H' : 'Shield Back'}</span>
                        </button>
                      )}
                      {hud.weapon === 'sword' && !hud.shieldOnBack && (
                        <button
                          onPointerDown={(e) => {
                            e.stopPropagation();
                            engineRef.current?.setBlockHeld(true);
                          }}
                          onPointerUp={() => engineRef.current?.setBlockHeld(false)}
                          onPointerLeave={() => engineRef.current?.setBlockHeld(false)}
                          onPointerCancel={() => engineRef.current?.setBlockHeld(false)}
                          className="flex items-center gap-1 px-3 py-2 rounded-full border border-white/25 text-stone-100 font-semibold text-[11px] active:scale-95 cursor-pointer whitespace-nowrap"
                          style={{ backgroundColor: 'rgba(14, 18, 24, 0.88)' }}
                        >
                          <Shield className="w-3.5 h-3.5" />
                          <span>{hud.shieldDurability < 95 ? `Block ${hud.shieldDurability}%` : 'Block'}</span>
                        </button>
                      )}
                      {hud.weapon === 'spear' && !hud.drivingWagon && (
                        <button
                          type="button"
                          onPointerDown={(e) => {
                            e.stopPropagation();
                            engineRef.current?.startSpearThrowCharge();
                          }}
                          onPointerUp={(e) => {
                            e.stopPropagation();
                            engineRef.current?.releaseSpearThrow();
                          }}
                          onPointerLeave={(e) => {
                            e.stopPropagation();
                            engineRef.current?.releaseSpearThrow();
                          }}
                          onPointerCancel={(e) => {
                            e.stopPropagation();
                            engineRef.current?.cancelSpearThrowCharge();
                          }}
                          className="relative overflow-hidden flex items-center gap-1 px-3 py-2 rounded-full bg-amber-600 hover:bg-amber-500 border border-amber-300/75 text-stone-950 font-bold text-[11px] active:scale-95 shadow-lg cursor-pointer whitespace-nowrap select-none touch-none"
                        >
                          {hud.spearChargePct > 0.01 && (
                            <span
                              className="absolute inset-y-0 left-0 bg-amber-200/65 pointer-events-none"
                              style={{ width: `${Math.round(hud.spearChargePct * 100)}%` }}
                            />
                          )}
                          <Swords className="relative z-10 w-3.5 h-3.5 shrink-0" />
                          <span className="relative z-10">
                            {hud.spearChargePct > 0.02 ? `Hold ${Math.round(hud.spearChargePct * 100)}%` : 'Hold Throw'}
                          </span>
                        </button>
                      )}
                    </div>

                    {/* Lower arc row: Dodge + Run */}
                    <div className="flex items-center justify-end gap-1.5">
                      {!hud.mounted && (
                        <button
                          type="button"
                          onPointerDown={(e) => e.stopPropagation()}
                          onPointerUp={(e) => e.stopPropagation()}
                          onPointerCancel={(e) => e.stopPropagation()}
                          onClick={handleToggleRun}
                          aria-pressed={runEnabled}
                          className={`flex items-center gap-1 px-3 py-2.5 rounded-full border font-semibold text-[11px] lg:text-xs active:scale-95 transition-colors cursor-pointer whitespace-nowrap ${
                            runEnabled
                              ? 'bg-emerald-400 text-stone-950 border-emerald-300 shadow-lg'
                              : 'border-white/25 text-stone-100'
                          }`}
                          style={runEnabled ? undefined : { backgroundColor: 'rgba(14, 18, 24, 0.88)' }}
                        >
                          <Footprints className="w-3.5 h-3.5 shrink-0" />
                          <span>Run</span>
                        </button>
                      )}
                      <button
                        onPointerDown={(e) => e.stopPropagation()}
                        onPointerUp={(e) => e.stopPropagation()}
                        onPointerCancel={(e) => e.stopPropagation()}
                        onClick={() => engineRef.current?.dodge()}
                        className="flex items-center gap-1 px-3 py-2.5 rounded-full border border-white/25 text-stone-100 font-semibold text-[11px] lg:text-xs active:scale-95 cursor-pointer whitespace-nowrap"
                        style={{ backgroundColor: 'rgba(14, 18, 24, 0.88)' }}
                      >
                        <span>Dodge</span>
                      </button>
                    </div>
                  </div>

                  {/* Right anchor column: Radial Weapon Dial neatly above large circular Primary Attack button */}
                  <div className="flex flex-col items-center gap-2">
                    {canSwitchWeapons && !hud.drivingWagon && !hud.eagleState?.inFlight && (
                      <RadialWeaponDial
                        weapon={hud.weapon}
                        unlockedWeapons={hud.unlockedWeapons}
                        extraWeaponTypes={craftedWeaponTypes}
                        craftedBadge={
                          equippedCrafted && equippedRarityDef
                            ? {
                                label: equippedRarityDef.label,
                                damage: equippedCrafted.damage,
                                badgeClass: equippedRarityDef.badgeClass,
                              }
                            : null
                        }
                        onSelect={(wId) => engineRef.current?.selectWeapon(wId)}
                        magicUnlocked={hud.magicUnlocked}
                        focus={hud.focus}
                        maxFocus={hud.maxFocus}
                        onCastSpell={(id) => engineRef.current?.castNorseRitual(id)}
                        onOpenCraft={() => setCraftOpen(true)}
                        torchState={hud.torchState}
                        onToggleTorch={() => engineRef.current?.toggleHoldTorch()}
                      />
                    )}
                    <button
                      onPointerDown={(e) => {
                        e.stopPropagation();
                        engineRef.current?.startAttackHold();
                      }}
                      onPointerUp={() => engineRef.current?.endAttackHold()}
                      onPointerLeave={() => engineRef.current?.endAttackHold()}
                      onPointerCancel={() => engineRef.current?.endAttackHold()}
                      className={`w-[68px] h-[68px] lg:w-[76px] lg:h-[76px] rounded-full flex flex-col items-center justify-center gap-0.5 font-extrabold text-[11px] leading-tight active:scale-95 shadow-2xl cursor-pointer whitespace-nowrap border-2 ${
                        hud.weapon === 'unarmed' && hud.torchState.holding === 'lit' && !hud.torchState.planted
                          ? 'bg-orange-500 hover:bg-orange-400 text-stone-950 border-amber-200'
                          : hud.bowDrawPct > 0.85 || hud.swordChargePct > 0.8
                            ? 'bg-amber-300 text-stone-950 border-white'
                            : 'bg-amber-500 hover:bg-amber-400 text-stone-950 border-amber-200/80'
                      }`}
                    >
                      {hud.weapon === 'unarmed' && hud.torchState.holding !== 'none' && !hud.torchState.planted ? (
                        <Flame className="w-5 h-5" />
                      ) : (
                        <Swords className="w-5 h-5" />
                      )}
                      <span>
                        {hud.weapon === 'bow'
                          ? hud.bowDrawPct > 0.05
                            ? 'Release'
                            : `Shoot ${hud.arrows}`
                          : hud.weapon === 'unarmed' && hud.torchState.holding !== 'none' && !hud.torchState.planted
                            ? hud.torchState.holding === 'lit'
                              ? 'Swing'
                              : 'Bash'
                            : hud.swordChargePct > 0.2
                              ? 'Heavy!'
                              : 'Attack'}
                      </span>
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Subtle Desktop-Only Key Hint centered at very bottom */}
          <div className="hidden lg:block absolute bottom-2 left-1/2 -translate-x-1/2 z-10 text-[10px] text-stone-200/70 pointer-events-none whitespace-nowrap">
            WASD Move · Drag Look · E Interact · R Dodge · Space Jump
          </div>
        </>
      )}

      {/* VILLAGE / MARKET / SHIPYARD MODAL */}
      {hud && hud.phase === 'village' && (
        <VillageModal
          hud={hud}
          onClose={() => engineRef.current?.closeVillage()}
          onBuySeeds={(n) => engineRef.current?.buySeeds(n)}
          onBuyCropSeeds={(crop, n) => engineRef.current?.buyCropSeeds(crop, n)}
          onSelectSeed={(crop) => engineRef.current?.selectSeed(crop)}
          onSellAll={(consign) => engineRef.current?.sellAllGoods(consign)}
          onEatMeat={() => engineRef.current?.eatMeat()}
          onBuyWeapon={(w) => engineRef.current?.buyWeapon(w)}
          onUpgradeWeapons={() => engineRef.current?.upgradeWeapons()}
          onBuyOrUpgradeShip={() => engineRef.current?.buyOrUpgradeShip()}
          onBuyShipUpgrade={(key) => engineRef.current?.buyShipUpgrade(key)}
          onRepairShip={() => engineRef.current?.repairShip()}
          onBuyHorse={(tier, sex) => engineRef.current?.buyHorse(tier, sex)}
          onBuyFoal={(tier, sex) => engineRef.current?.buyFoal(tier, sex)}
          onSellHorse={(id) => engineRef.current?.sellHorse(id)}
          onBuildHorseStable={() => engineRef.current?.buildPlayerHorseStableAction()}
          onFeedHorse={(id) => engineRef.current?.feedHorseDirect(id)}
          onWaterHorse={(id) => engineRef.current?.waterHorseDirect(id)}
          onHitchHorse={(id) => engineRef.current?.hitchLeadingHorseToWagon(id)}
          onUnhitchHorse={(id) => engineRef.current?.unhitchHorseFromWagon(id)}
          onBuyWagon={(tier) => engineRef.current?.buyWagon(tier)}
          onToggleLeadAnimal={(id) => engineRef.current?.toggleLeadAnimal(id)}
          onToggleWagonAnimal={(id) => engineRef.current?.toggleWagonAnimal(id)}
          onUnloadAnimalsAtPen={() => engineRef.current?.unloadAnimalsAtPen()}
          onHireMerc={(t) => engineRef.current?.hireMerc(t)}
          onFortify={(id) => engineRef.current?.fortifyIsland(id)}
          onCollectTax={(id) => engineRef.current?.collectTax(id)}
          onDeposit={(item, qty) => engineRef.current?.depositToSafeHouse(item, qty ?? 1)}
          onWithdraw={(item, qty) => engineRef.current?.withdrawFromSafeHouse(item, qty ?? 1)}
          onDepositAll={() => engineRef.current?.depositAllToSafeHouse()}
          onDepositFry={(sp, qty) => engineRef.current?.depositFryToSafeHouse(sp, qty ?? 1)}
          onWithdrawFry={(sp, qty) => engineRef.current?.withdrawFryFromSafeHouse(sp, qty ?? 1)}
          onDepositMisc={(k, qty) => engineRef.current?.depositMiscToSafeHouse(k, qty ?? 1)}
          onWithdrawMisc={(k, qty) => engineRef.current?.withdrawMiscFromSafeHouse(k, qty ?? 1)}
          onDepositSeed={(crop, qty) => engineRef.current?.depositSeedToSafeHouse(crop, qty ?? 1)}
          onWithdrawSeed={(crop, qty) => engineRef.current?.withdrawSeedFromSafeHouse(crop, qty ?? 1)}
          onBuyLeatherBag={() => engineRef.current?.buyLeatherBag()}
          onBuyHorseSaddlebag={() => engineRef.current?.buyHorseSaddlebag()}
          onBuyPickaxe={() => engineRef.current?.buyPickaxe()}
          onApplyAlloy={(k) => engineRef.current?.applyAlloyToEquippedWeapon(k)}
          onLearnAlloyBlueprint={(k) => engineRef.current?.learnAlloyBlueprint(k)}
          onSmeltAlloy={(k) => engineRef.current?.smeltAlloyInFurnace(k)}
          onBuildKennel={() => engineRef.current?.buildDogKennelAction()}
          onFeedDog={(id, pref) => engineRef.current?.feedGuardDog(id, pref)}
          onBuildPen={() => engineRef.current?.buildAnimalPen()}
          onUpgradePen={() => engineRef.current?.upgradeAnimalPen()}
          onBuyLivestock={(sp, sex) => engineRef.current?.buyLivestock(sp, sex)}
          onSellLivestock={(id, consign) => engineRef.current?.sellLivestockMode(id, consign)}
          onButcherLivestock={(id) => engineRef.current?.butcherLivestock(id)}
          onSellButcherGoods={(consign) => engineRef.current?.sellButcherGoodsMode(consign)}
          onBuyButcherItem={(kind) => engineRef.current?.buyButcherItem(kind)}
          onBuildCoop={() => engineRef.current?.buildChickenCoopAction()}
          onUpgradeCoop={() => engineRef.current?.upgradeChickenCoop()}
          onBuyCoopBird={(sp, sex) => engineRef.current?.buyCoopBird(sp, sex)}
          onSellCoopBird={(id) => engineRef.current?.sellCoopBird(id)}
          onPluckCoopBird={(id) => engineRef.current?.pluckCoopBird(id)}
          onCollectCoopEggs={() => engineRef.current?.collectCoopEggs()}
          onBuyTavern={() => engineRef.current?.buyTavern()}
          onStockTavern={(kind, qty) => engineRef.current?.stockTavern(kind, qty)}
          onBrewTavernAle={() => engineRef.current?.brewTavernAle()}
          onCookTavernFood={() => engineRef.current?.cookTavernFood()}
          onCollectTavernGold={() => engineRef.current?.collectTavernGold()}
          onUpgradeTavernStorage={() => engineRef.current?.upgradeTavernStorage()}
          onBuildTavernInn={() => engineRef.current?.buildTavernInn()}
          onFurnishInnRoom={(roomId, patch) => engineRef.current?.furnishInnRoom(roomId, patch)}
          onHireEmployee={(role) => engineRef.current?.hireEmployee(role)}
          onFireEmployee={(id) => engineRef.current?.fireEmployee(id)}
          onPayEmployeeWages={() => engineRef.current?.payEmployeeWages()}
          onBuyCropBasket={() => engineRef.current?.buyCropBasket()}
          onBuyEggBasket={() => engineRef.current?.buyEggBasket()}
          onCollectCropBasket={() => engineRef.current?.collectCropBasket()}
          onCollectEggBasket={() => engineRef.current?.collectEggBasket()}
          onGiveStaffFund={(amt) => engineRef.current?.giveStaffFund(amt)}
          onWithdrawStaffFund={() => engineRef.current?.withdrawStaffFund()}
          onSellWeapon={(w) => engineRef.current?.sellWeapon(w)}
          onBuyArmor={(a) => engineRef.current?.buyArmor(a)}
          onSellArmor={(a) => engineRef.current?.sellArmor(a)}
          onBuyMaterial={(k, q) => engineRef.current?.buyMaterial(k, q)}
          onSellMaterial={(k, q) => engineRef.current?.sellMaterial(k, q)}
          onTrainSmith={() => engineRef.current?.trainBlacksmith()}
          onRentForge={() => engineRef.current?.rentForge()}
          onBuyCompound={() => engineRef.current?.buyBlacksmithCompound()}
          onCollectSmithIncome={() => engineRef.current?.collectSmithIncome()}
          onCompleteForge={(bp, q, hammerScore, perfectHits) => engineRef.current?.completeForgeCraft(bp, q, hammerScore, perfectHits) ?? null}
          onEquipCrafted={(id) => engineRef.current?.equipCraftedWeapon(id)}
          onGiveCraftedToCrew={(id) => engineRef.current?.giveCraftedToCrew(id)}
          onSellCrafted={(id) => engineRef.current?.sellCraftedWeapon(id)}
          onRepairCrafted={(id) => engineRef.current?.repairCraftedWeapon(id)}
          onBuyMysticalWeapon={(id) => engineRef.current?.buyMysticalWeapon(id)}
          onBuyVarangianSaber={() => engineRef.current?.buyVarangianSaber()}
          onPlayBellows={() => engineRef.current?.playForgeBellowsSfx()}
          onPlayAnvil={(perfect) => engineRef.current?.playForgeAnvilSfx(perfect)}
          onPlayQuench={() => engineRef.current?.playForgeQuenchSfx()}
          onBuyMarketExtra={(kind, qty) => engineRef.current?.buyMarketExtra(kind, qty)}
          onBuyFingerling={(sp, qty) => engineRef.current?.buyFingerling(sp, qty)}
          onSellFishSpecies={(sp) => engineRef.current?.sellFishSpecies(sp)}
          onEatFishSpecies={(sp) => engineRef.current?.eatFishSpecies(sp)}
          onBuildPond={() => engineRef.current?.buildFishPondAction()}
          onUpgradePond={() => engineRef.current?.upgradeFishPond()}
          onHarvestPond={() => engineRef.current?.harvestFishPond()}
          onStockPond={() => engineRef.current?.stockFishPond()}
          onStockCaughtFish={(sp) => engineRef.current?.stockCaughtFishInPond(sp)}
          onUpgradeFarmPlots={() => engineRef.current?.upgradeFarmPlots()}
          onFeedPond={() => engineRef.current?.feedFishPond()}
          onDepositGold={(amt) => engineRef.current?.depositGoldToVault(amt)}
          onWithdrawGold={(amt) => engineRef.current?.withdrawGoldFromVault(amt)}
          onBuyFurniture={(type) => engineRef.current?.buyHouseFurniture(type)}
          onStartPlacingFurniture={(type) => engineRef.current?.startPlacingFurniture(type)}
          onEnterHouse={() => engineRef.current?.enterHouse()}
          onExitHouse={() => engineRef.current?.exitHouse()}
          onBuyArrows={() => engineRef.current?.buyArrows()}
          onBuyFishingRod={() => engineRef.current?.buyFishingRod()}
          onBuyShipRepairPart={() => engineRef.current?.buyShipRepairPart()}
          onUseShipRepairPart={() => engineRef.current?.useShipRepairPart()}
        />
      )}

      {/* COOKING MODAL (Campfires & Hearth) */}
      {hud && hud.phase === 'playing' && hud.cookingOpen && (
        <CookingModal
          hud={hud}
          onCook={(id) => engineRef.current?.cookRecipe(id)}
          onEat={(id) => engineRef.current?.consumeCookedFood(id)}
          onWait={(hours) => engineRef.current?.waitHours(hours)}
          onClose={() => engineRef.current?.closeCooking()}
        />
      )}

      {/* MEAD HALL TAVERN DINE-IN & LODGING MENU */}
      {hud && hud.phase === 'playing' && hud.tavernDineOpen && (
        <TavernMenuModal
          hud={hud}
          onOrder={(itemId) => engineRef.current?.dineAtTavern(itemId)}
          onRentRoom={(days) => engineRef.current?.rentTavernRoom(days)}
          onOpenLedger={() => {
            engineRef.current?.closeTavernDine();
            engineRef.current?.openVillage(undefined, 'tavern');
          }}
          onExitTavern={() => engineRef.current?.exitTavern()}
          onClose={() => engineRef.current?.closeTavernDine()}
        />
      )}

      {/* EXTERNAL ISLAND ARRIVAL CHOICE (Peaceful Trade vs. Launch Raid) */}
      {hud && hud.phase === 'playing' && hud.arrivalChoiceIslandId && (() => {
        const islDef = ISLAND_DEFS.find((d) => d.id === hud.arrivalChoiceIslandId);
        if (!islDef) return null;
        const ratePct = Math.round((islDef.regionalPriceMult ?? 1) * 100);
        const garrisonTotal = Object.values(islDef.garrison).reduce((sum, v) => sum + (v ?? 0), 0);
        return (
          <div
            className="fixed inset-0 z-40 flex items-center justify-center p-3 sm:p-4"
            style={{ backgroundColor: 'rgba(6, 9, 14, 0.78)' }}
          >
            <div
              className="w-full max-w-lg max-h-[92dvh] overflow-y-auto viking-scroll rounded-xl border border-amber-400/40 shadow-2xl text-stone-100"
              style={{ backgroundColor: 'rgba(18, 16, 14, 0.96)' }}
            >
              <div className="px-4 py-3.5 border-b border-amber-400/20 bg-amber-500/[0.06]">
                <div className="flex items-center gap-2">
                  <Anchor className="w-5 h-5 text-amber-300 shrink-0" />
                  <h2 className="font-display text-lg font-bold text-amber-200 truncate">
                    Approaching {islDef.name}
                  </h2>
                </div>
                <p className="text-[11.5px] text-stone-300 mt-1 leading-relaxed">
                  {islDef.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-2 text-[10.5px] tabular-nums text-stone-400">
                  <span>Tier {islDef.tier} Settlement</span>
                  <span>·</span>
                  <span>Trade Rate: <strong className="text-amber-200">{ratePct}%</strong></span>
                  <span>·</span>
                  <span>Garrison: <strong className="text-rose-300">{garrisonTotal}</strong></span>
                </div>
              </div>
              <div className="p-4 space-y-2.5">
                <button
                  type="button"
                  onClick={() => engineRef.current?.chooseIslandArrival(islDef.id, 'peaceful')}
                  className="w-full py-2.5 px-3 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-stone-950 text-sm font-bold cursor-pointer transition-colors"
                >
                  Explore &amp; Trade (Peaceful)
                </button>
                <button
                  type="button"
                  onClick={() => engineRef.current?.chooseIslandArrival(islDef.id, 'hostile')}
                  className="w-full py-2.5 px-3 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-sm font-bold cursor-pointer transition-colors"
                >
                  Launch Raid (Hostile)
                </button>
                {hud.rankInfo.tierIndex >= 1 && (
                  <button
                    type="button"
                    onClick={() => engineRef.current?.chooseIslandArrival(islDef.id, 'earl')}
                    className="w-full py-2 px-3 rounded-lg bg-amber-500/90 hover:bg-amber-400 text-stone-950 text-xs font-bold cursor-pointer transition-colors"
                  >
                    Launch Raid w/ Earl Hakon
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => engineRef.current?.chooseIslandArrival(islDef.id, 'cancel')}
                  className="w-full py-2 px-3 rounded-lg bg-white/8 hover:bg-white/14 text-stone-300 text-xs font-semibold cursor-pointer transition-colors"
                >
                  Stay Aboard
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* HARBOR PIER FISHING MINI-GAME (Common Fish Only) */}
      {hud && hud.phase === 'playing' && hud.pierFishingOpen && (
        <PierFishingModal
          rodUses={hud.fishingRodDurability}
          maxRodUses={FISHING_ROD_MAX_USES}
          onCatch={() => engineRef.current?.completePierCatch() ?? null}
          onClose={() => engineRef.current?.closePierFishing()}
        />
      )}

      {/* NAMED NPC DIALOG & TRAVELING MERCHANT MODAL */}
      {hud && hud.phase === 'playing' && hud.talkingNpcId && (
        <NpcDialogModal
          hud={hud}
          npcId={hud.talkingNpcId}
          onClose={() => engineRef.current?.closeNpcDialog()}
          onFulfillRequest={() => engineRef.current?.fulfillNpcRequest()}
          onOpenVillageTab={(tab) => engineRef.current?.openVillage(undefined, tab)}
          onBuyMerchant={(kind) => engineRef.current?.buyFromMerchant(kind)}
          onBuyMerchantStaple={(id) => engineRef.current?.buyMerchantStaple(id)}
          onBuyMerchantOre={() => engineRef.current?.buyMerchantOreBundle()}
          onBuyMerchantGear={(offerId) => engineRef.current?.buyMerchantGearOffer(offerId)}
          onBuyBlueprint={(bpId) => engineRef.current?.buyBlueprintFromMerchant(bpId)}
          onSellMerchant={(kind) => engineRef.current?.sellToMerchant(kind)}
          onPayTax={() => engineRef.current?.payMonthlyTax()}
          onClaimEarlship={() => engineRef.current?.claimEarlship()}
          onChallengeEarl={() => engineRef.current?.challengeEarl()}
          onEnlist={(kit) => engineRef.current?.enlistBarracks(kit)}
          onClaimEnlistKit={(kit) => engineRef.current?.claimEnlistKit(kit)}
          onJoinEarlParty={() => engineRef.current?.joinEarlRaidingParty()}
          onDepartEarlRaid={() => engineRef.current?.departEarlRaid()}
          onOpenCharacter={() => setCharacterOpen(true)}
          onHireEmployee={(role, name) => engineRef.current?.hireEmployee(role, name)}
          onPayEmployeeWages={() => engineRef.current?.payEmployeeWages()}
          onGiveStaffFund={(amt) => engineRef.current?.giveStaffFund(amt)}
          onWithdrawStaffFund={() => engineRef.current?.withdrawStaffFund()}
          onAcceptEarlTask={(taskId) => engineRef.current?.acceptEarlTask(taskId)}
          onCompleteEarlTask={() => engineRef.current?.completeEarlTask()}
          onAbandonEarlTask={() => engineRef.current?.abandonEarlTask()}
          onBuyBakeryItem={(itemId, eatNow) => engineRef.current?.buyBakeryItem(itemId, eatNow) ?? false}
          onRentHunterStorage={() => engineRef.current?.rentHunterStorage()}
          onDepositHunterStorage={(kind, qty) => engineRef.current?.depositHunterStorage(kind, qty)}
          onWithdrawHunterStorage={(kind, qty) => engineRef.current?.withdrawHunterStorage(kind, qty)}
          onSellGodSeed={() => engineRef.current?.sellGodSeedToOrik()}
          onAcceptOlafHorseTask={() => engineRef.current?.acceptOlafHorseTask()}
          onAcceptBramWagonTask={() => engineRef.current?.acceptBramWagonTask()}
          onClaimIngridGift={(itemId) => engineRef.current?.claimIngridGift(itemId)}
          onDeliverTorvaldTimber={() => engineRef.current?.deliverTorvaldTimber()}
          onAcceptMarenAleTask={() => engineRef.current?.acceptMarenAleTask()}
          onAcceptOrikAleWagon={() => engineRef.current?.acceptOrikAleWagon()}
          onBuyTimber={(qty) => engineRef.current?.buyMaterial('wood', qty, true)}
          onSellTimber={(qty) => engineRef.current?.sellMaterial('wood', qty)}
        />
      )}

      {/* HUNTER'S CABIN STORAGE LOCKER MODAL (10g every 28 days Meat & Hides) */}
      {hud && hud.phase === 'playing' && hunterStorageOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(8, 12, 16, 0.78)' }}
          onClick={() => setHunterStorageOpen(false)}
        >
          <div
            className="w-full max-w-md max-h-[92dvh] overflow-y-auto viking-scroll rounded-lg border border-amber-400/35 text-[#f2ede4] shadow-2xl p-4 space-y-3"
            style={{ backgroundColor: 'rgba(18, 23, 29, 0.98)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <h2 className="font-display text-lg font-bold text-amber-200">Hunter&apos;s Cabin Locker</h2>
                <p className="text-xs text-stone-400">
                  Cold storage for raw meat &amp; hides · 10g every 28 days
                </p>
              </div>
              <button
                type="button"
                onClick={() => setHunterStorageOpen(false)}
                className="px-2 py-1 rounded text-xs text-stone-300 hover:bg-white/10 cursor-pointer"
              >
                Close
              </button>
            </div>
            <div className="flex items-center justify-between text-xs px-3 py-2 rounded bg-black/35 border border-white/10 tabular-nums">
              <span className="text-stone-300">
                {hud.hunterStorage.rented
                  ? hud.hunterStorage.overdue
                    ? 'Status: Rent Overdue'
                    : `Rented · ${hud.hunterStorage.daysLeft}d until renewal`
                  : 'Status: Not Rented'}
              </span>
              <span className="font-bold text-amber-200">
                {hud.hunterStorage.used}/{hud.hunterStorage.max}
              </span>
            </div>
            {(!hud.hunterStorage.rented || hud.hunterStorage.overdue) && (
              <button
                type="button"
                disabled={hud.gold < hud.hunterStorage.weeklyCost}
                onClick={() => engineRef.current?.rentHunterStorage()}
                className={`w-full py-2.5 rounded font-bold text-xs cursor-pointer ${
                  hud.gold >= hud.hunterStorage.weeklyCost
                    ? 'bg-amber-400 hover:bg-amber-300 text-stone-950'
                    : 'bg-white/5 text-stone-500 cursor-not-allowed'
                }`}
              >
                {hud.hunterStorage.overdue ? 'Pay Overdue Rent · 10g' : 'Rent Locker · 10g / 28 days'}
              </button>
            )}
            {hud.hunterStorage.rented && (
              <div className="space-y-2">
                {(['meat', 'hides'] as const).map((kind) => {
                  const label = kind === 'meat' ? 'Raw Meat' : 'Animal Hides';
                  const bagQty = kind === 'meat' ? hud.inventory.meat : hud.inventory.hides;
                  const storedQty = kind === 'meat' ? hud.hunterStorage.meat : hud.hunterStorage.hides;
                  const canDep = !hud.hunterStorage.overdue && bagQty > 0 && hud.hunterStorage.used < hud.hunterStorage.max;
                  return (
                    <div key={kind} className="flex items-center justify-between gap-2 p-2.5 rounded border border-white/10 bg-white/[0.03]">
                      <div>
                        <div className="text-xs font-semibold text-stone-100">{label}</div>
                        <div className="text-[10.5px] text-stone-400 tabular-nums">
                          Bag: {bagQty} · Stored: {storedQty}
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          disabled={!canDep}
                          onClick={() => engineRef.current?.depositHunterStorage(kind, 1)}
                          className="px-2 py-1.5 rounded text-[10.5px] font-semibold bg-emerald-500/20 text-emerald-200 border border-emerald-400/35 disabled:opacity-35 cursor-pointer"
                        >
                          +1
                        </button>
                        <button
                          type="button"
                          disabled={!canDep}
                          onClick={() => engineRef.current?.depositHunterStorage(kind, bagQty)}
                          className="px-2 py-1.5 rounded text-[10.5px] font-semibold bg-emerald-500/20 text-emerald-200 border border-emerald-400/35 disabled:opacity-35 cursor-pointer"
                        >
                          All
                        </button>
                        <button
                          type="button"
                          disabled={storedQty <= 0}
                          onClick={() => engineRef.current?.withdrawHunterStorage(kind, 1)}
                          className="px-2 py-1.5 rounded text-[10.5px] font-semibold bg-white/10 text-stone-100 border border-white/20 disabled:opacity-35 cursor-pointer"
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
        </div>
      )}

      {/* HARBOR TASK BOARD MODAL */}
      {hud && hud.phase === 'playing' && taskBoardOpen && (
        <TaskBoardModal
          hud={hud}
          onCompleteTask={(taskId) => engineRef.current?.completeBoardTask(taskId)}
          onClose={() => setTaskBoardOpen(false)}
        />
      )}

      {/* FATHER'S CHEST INHERITANCE MODAL (stays open until dismissed) */}
      {hud && hud.phase === 'playing' && fatherChestOpen && (
        <FatherChestModal onClose={() => setFatherChestOpen(false)} />
      )}

      {/* DEATH / AGING / HEIR MODAL */}
      {hud && hud.phase === 'dead' && (
        <DeathModal
          hud={hud}
          onRansom={() => engineRef.current?.payRansom()}
          onBreakOut={() => engineRef.current?.breakOutCaptivity()}
          onChooseHeir={(heir) => engineRef.current?.chooseHeir(heir)}
        />
      )}

      {/* KING VICTORY MODAL */}
      {hud && hud.phase === 'victory' && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(8, 12, 16, 0.78)' }}
        >
          <div
            className="w-full max-w-md max-h-[92dvh] overflow-y-auto viking-scroll rounded-lg border border-amber-400/50 p-5 text-center text-[#f2ede4] shadow-2xl"
            style={{ backgroundColor: 'rgba(18, 22, 28, 0.98)' }}
          >
            <Crown className="w-12 h-12 text-amber-400 mx-auto mb-3" />
            <h2 className="font-display text-3xl font-bold text-amber-300">King of the Fjord</h2>
            <p className="text-sm text-stone-300 mt-2">
              {hud.leaderName} rose from a 16-year-old farmer to rule {hud.ownedCount} of {hud.totalIslands} islands.
            </p>
            <div className="flex flex-col gap-2.5 mt-6">
              <button
                onClick={() => engineRef.current?.continueAfterVictory()}
                className="w-full py-2.5 rounded bg-amber-400 hover:bg-amber-300 text-stone-950 font-semibold text-sm cursor-pointer"
              >
                Continue Ruling
              </button>
              <button
                onClick={() => engineRef.current?.startGame(false)}
                className="w-full py-2.5 rounded bg-white/10 hover:bg-white/20 text-stone-200 font-medium text-sm cursor-pointer"
              >
                Start Fresh at Age 16
              </button>
            </div>
          </div>
        </div>
      )}
      {/* NEW GAME OVERWRITE CONFIRMATION */}
      {confirmNewGame && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(8, 12, 16, 0.78)' }}
          onClick={() => setConfirmNewGame(false)}
        >
          <div
            className="w-full max-w-sm max-h-[92dvh] overflow-y-auto viking-scroll rounded-lg border border-amber-400/40 p-4 text-center text-[#f2ede4] shadow-2xl"
            style={{ backgroundColor: 'rgba(16, 22, 29, 0.98)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="font-display text-xl font-bold text-amber-300">
              Start a New Game?
            </h2>
            <p className="text-sm text-stone-300 mt-2">
              This will overwrite your current saved game and restart at age 16.
            </p>
            <div className="flex gap-2.5 mt-5">
              <button
                type="button"
                onClick={() => setConfirmNewGame(false)}
                className="flex-1 py-2.5 rounded bg-white/10 hover:bg-white/20 text-stone-200 font-semibold text-sm cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirmNewGame(false);
                  engineRef.current?.startGame(false);
                }}
                className="flex-1 py-2.5 rounded bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-sm cursor-pointer"
              >
                Overwrite &amp; Play
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CHARACTER STATS & GEAR MODAL */}
      {hud && characterOpen && (
        <CharacterModal
          hud={hud}
          initialTab={characterTab}
          onBuyOrEquipGear={(slot, id) => engineRef.current?.buyOrEquipGear(slot, id)}
          onAllocateStat={(stat, amount) => engineRef.current?.allocateStatPoint(stat, amount)}
          onCastRitual={(ritualId) => engineRef.current?.castNorseRitual(ritualId)}
          onDecodeFatherNote={() => engineRef.current?.decodeFatherNote()}
          onClose={() => setCharacterOpen(false)}
        />
      )}

      {/* ROW × COLUMN BACKPACK & EQUIPMENT MODAL (No categories, no Merge) */}
      {hud && inventoryOpen && (
        <InventoryModal
          hud={hud}
          onClose={() => setInventoryOpen(false)}
          onSelectWeapon={(w) => engineRef.current?.selectWeapon(w)}
          onEquipCrafted={(id) => engineRef.current?.equipCraftedWeapon(id)}
          onBuyOrEquipArmor={(a) => engineRef.current?.buyArmor(a)}
          onBuyOrEquipGear={(slot, id) => engineRef.current?.buyOrEquipGear(slot, id)}
          onEquipOffHand={(id) => engineRef.current?.equipOffHand(id)}
          onUnequip={(slot) => engineRef.current?.unequipGear(slot)}
          onEatCooked={(id) => engineRef.current?.consumeCookedFood(id)}
          onEatBakery={(id) => engineRef.current?.eatBakeryItem(id)}
          onDrinkWaterskin={() => engineRef.current?.drinkFromWaterskin()}
          onDropItem={(k, q) => engineRef.current?.dropItem(k, q)}
          onSetHotbarSlot={(idx, slot) => engineRef.current?.setHotbarSlot(idx, slot)}
          onOpenTransfer={(t) => {
            setInventoryOpen(false);
            setTransferTarget(t);
          }}
          onToggleHoldTorch={() => engineRef.current?.toggleHoldTorch()}
          onUnsealRelic={(id) => engineRef.current?.unsealRelic(id)}
        />
      )}

      {/* STANDALONE CRAFT & MERGE MODAL (Opened solely from Weapon Wheel) */}
      {hud && craftOpen && (
        <CraftMergeModal
          hud={hud}
          onMergeItem={(rid) => engineRef.current?.mergeItem(rid)}
          onToggleHoldTorch={() => engineRef.current?.toggleHoldTorch()}
          onClose={() => setCraftOpen(false)}
        />
      )}

      {/* TWO-PANEL CHEST & WAGON TRANSFER MODAL */}
      {hud && transferTarget && (
        <TransferModal
          hud={hud}
          target={transferTarget}
          onChangeTarget={(t) => setTransferTarget(t)}
          onDepositChest={(item, qty) => engineRef.current?.depositToSafeHouse(item, qty)}
          onWithdrawChest={(item, qty) => engineRef.current?.withdrawFromSafeHouse(item, qty)}
          onDepositAllChest={() => engineRef.current?.depositAllToSafeHouse()}
          onDepositWagon={(item, qty) => engineRef.current?.depositToWagon(item, qty)}
          onWithdrawWagon={(item, qty) => engineRef.current?.withdrawFromWagon(item, qty)}
          onDepositAllWagon={() => engineRef.current?.depositAllToWagon()}
          onDepositSeedChest={(crop, qty) => engineRef.current?.depositSeedToSafeHouse(crop, qty)}
          onWithdrawSeedChest={(crop, qty) => engineRef.current?.withdrawSeedFromSafeHouse(crop, qty)}
          onDepositSeedWagon={(crop, qty) => engineRef.current?.depositSeedToWagon(crop, qty)}
          onWithdrawSeedWagon={(crop, qty) => engineRef.current?.withdrawSeedFromWagon(crop, qty)}
          onDepositFryChest={(sp, qty) => engineRef.current?.depositFryToSafeHouse(sp, qty)}
          onWithdrawFryChest={(sp, qty) => engineRef.current?.withdrawFryFromSafeHouse(sp, qty)}
          onDepositFryWagon={(sp, qty) => engineRef.current?.depositFryToWagon(sp, qty)}
          onWithdrawFryWagon={(sp, qty) => engineRef.current?.withdrawFryFromWagon(sp, qty)}
          onDepositMiscChest={(k, qty) => engineRef.current?.depositMiscToSafeHouse(k, qty)}
          onWithdrawMiscChest={(k, qty) => engineRef.current?.withdrawMiscFromSafeHouse(k, qty)}
          onDepositMiscWagon={(k, qty) => engineRef.current?.depositMiscToWagon(k, qty)}
          onWithdrawMiscWagon={(k, qty) => engineRef.current?.withdrawMiscFromWagon(k, qty)}
          onDepositCraftedWeapon={(t, id) => engineRef.current?.depositCraftedWeapon(t, id)}
          onWithdrawCraftedWeapon={(t, id) => engineRef.current?.withdrawCraftedWeapon(t, id)}
          onDepositStandardWeapon={(t, wId) => engineRef.current?.depositStandardWeapon(t, wId)}
          onWithdrawStandardWeapon={(t, wId) => engineRef.current?.withdrawStandardWeapon(t, wId)}
          onDepositSupply={(t, k, q) => engineRef.current?.depositSupply(t, k, q)}
          onWithdrawSupply={(t, k, q) => engineRef.current?.withdrawSupply(t, k, q)}
          onDepositCookedFood={(t, id, q) => engineRef.current?.depositCookedFood(t, id, q)}
          onWithdrawCookedFood={(t, id, q) => engineRef.current?.withdrawCookedFood(t, id, q)}
          onDepositBakeryItem={(t, id, q) => engineRef.current?.depositBakeryItem(t, id, q)}
          onWithdrawBakeryItem={(t, id, q) => engineRef.current?.withdrawBakeryItem(t, id, q)}
          onClose={() => setTransferTarget(null)}
        />
      )}

      {/* ACTIVE OFFSHORE RAID GARRISON COUNTER */}
      {hud && hud.offshoreRaidActive && !hud.lastRaidSpoils && (
        <div
          className="fixed top-[max(0.75rem,env(safe-area-inset-top))] left-1/2 -translate-x-1/2 z-30 px-3.5 py-1.5 rounded-lg border border-rose-400/55 text-rose-100 text-xs font-semibold tabular-nums shadow-lg pointer-events-none flex items-center gap-2"
          style={{ backgroundColor: 'rgba(28, 12, 14, 0.92)' }}
        >
          <Swords className="w-3.5 h-3.5 text-rose-300" />
          <span>{hud.offshoreRaidTierLabel ?? 'Town Raid'}</span>
          <span className="text-rose-400">·</span>
          <span>
            {(hud.offshoreRaidRemaining ?? 0).toLocaleString()} / {(hud.offshoreRaidTotal ?? 0).toLocaleString()} defenders left
          </span>
        </div>
      )}

      {/* POST-RAID SPOILS BREAKDOWN (PERSONAL 60%/40% & EARL 15%/85%) */}
      {hud && hud.lastRaidSpoils && (
        <RaidSpoilsModal
          report={hud.lastRaidSpoils}
          onClose={() => engineRef.current?.dismissRaidSpoils()}
        />
      )}

      {/* EARL'S RAIDING PARTY RETURN REPORT */}
      {hud && hud.lastEarlRaidReport && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(8, 12, 16, 0.8)' }}
          onClick={() => engineRef.current?.clearEarlRaidReport()}
        >
          <div
            className="w-full max-w-xl max-h-[92dvh] overflow-y-auto viking-scroll rounded-lg border border-amber-400/50 p-4 text-[#f2ede4] shadow-2xl space-y-3"
            style={{ backgroundColor: 'rgba(16, 22, 29, 0.98)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center">
              <h2 className="font-display text-2xl font-bold text-amber-300">
                Raid Return: {hud.lastEarlRaidReport.targetName}
              </h2>
              <p className="text-xs text-stone-400 mt-1 tabular-nums">
                {hud.lastEarlRaidReport.daysTaken} days at sea &amp; on shore (~1 month)
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs tabular-nums">
              <div className="p-2.5 rounded border border-white/10 bg-white/[0.03]">
                <span className="text-stone-400 block text-[10px]">Gold Spoils</span>
                <strong className="text-amber-300">+{hud.lastEarlRaidReport.gold.toLocaleString()}g</strong>
              </div>
              <div className="p-2.5 rounded border border-white/10 bg-white/[0.03]">
                <span className="text-stone-400 block text-[10px]">Reputation</span>
                <strong className="text-rose-300">+{hud.lastEarlRaidReport.reputation.toLocaleString()}</strong>
              </div>
              <div className="p-2.5 rounded border border-white/10 bg-white/[0.03]">
                <span className="text-stone-400 block text-[10px]">Loot</span>
                <strong className="text-stone-100">
                  {hud.lastEarlRaidReport.plunder} Plunder · {hud.lastEarlRaidReport.ore} Ore · {hud.lastEarlRaidReport.hides} Hides
                </strong>
              </div>
              <div className="p-2.5 rounded border border-white/10 bg-white/[0.03]">
                <span className="text-stone-400 block text-[10px]">Exotic Find</span>
                <strong className="text-teal-300">{hud.lastEarlRaidReport.exoticFound ?? 'None'}</strong>
              </div>
            </div>
            <div className="p-3 rounded border border-emerald-400/35 bg-emerald-500/10 text-center text-xs tabular-nums text-emerald-200 font-semibold">
              +{hud.lastEarlRaidReport.statXp.str.toLocaleString()} Level XP earned · Spend Stat Points in Character Sheet
            </div>
            <button
              type="button"
              onClick={() => engineRef.current?.clearEarlRaidReport()}
              className="w-full py-2.5 rounded bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-sm cursor-pointer"
            >
              Return to Skagen
            </button>
          </div>
        </div>
      )}

      {/* MILITARY RANK-UP MILESTONE POPUP */}
      {hud && hud.rankUpMilestone && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(6, 10, 15, 0.84)' }}
          onClick={() => engineRef.current?.clearRankUpMilestone()}
        >
          <div
            className="w-full max-w-md max-h-[92dvh] overflow-y-auto viking-scroll rounded-xl border border-amber-400/70 p-4 text-[#f2ede4] shadow-2xl space-y-3 text-center"
            style={{
              background:
                'radial-gradient(circle at top, rgba(217, 119, 6, 0.22) 0%, rgba(16, 22, 29, 0.98) 62%)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto w-14 h-14 rounded-full bg-amber-400/15 border border-amber-300/60 flex items-center justify-center shadow-lg">
              <Crown className="w-7 h-7 text-amber-300" />
            </div>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[0.22em] text-amber-300/90">
                Milestone Reached · Ranked Up!
              </div>
              <h2 className="font-display text-3xl font-bold text-amber-200 mt-1 leading-tight">
                {hud.rankUpMilestone.newTitle}
              </h2>
              <p className="text-xs font-semibold text-stone-300 mt-0.5">
                {hud.rankUpMilestone.newSubtitle}
              </p>
            </div>
            <div className="flex items-center justify-center gap-2 text-xs font-semibold py-2 px-3 rounded-lg bg-white/[0.04] border border-white/10">
              <span className="text-stone-400">{hud.rankUpMilestone.prevTitle}</span>
              <span className="text-amber-400">→</span>
              <span className="text-amber-200">{hud.rankUpMilestone.newTitle}</span>
            </div>
            <div className="text-left p-3 rounded-lg border border-amber-300/25 bg-black/25 space-y-1.5">
              <div className="text-[10px] font-bold uppercase tracking-wider text-amber-300/90">
                Rank Perks Unlocked
              </div>
              <p className="text-xs text-stone-200 leading-relaxed">
                {hud.rankUpMilestone.perks}
              </p>
              {hud.rankUpMilestone.monthlySalary > 0 && (
                <div className="pt-1 flex items-center gap-1.5 text-xs font-semibold text-emerald-300 tabular-nums">
                  <Coins className="w-3.5 h-3.5" />
                  <span>Military Salary: {hud.rankUpMilestone.monthlySalary}g / month</span>
                </div>
              )}
            </div>
            {hud.rankUpMilestone.nextTitle && (
              <div className="text-[11px] text-stone-400">
                Next Rank: <strong className="text-stone-200">{hud.rankUpMilestone.nextTitle}</strong>
                {hud.rankUpMilestone.nextSummary ? ` · ${hud.rankUpMilestone.nextSummary}` : ''}
              </div>
            )}
            <button
              type="button"
              onClick={() => engineRef.current?.clearRankUpMilestone()}
              className="w-full py-2.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-sm tracking-wide cursor-pointer shadow-lg"
            >
              Claim Rank
            </button>
          </div>
        </div>
      )}

      {/* EARL JOINT RAID VOYAGE HUD (100 Men · 2 Ships · Accelerated Time) */}
      {hud && hud.phase === 'playing' && hud.earlVoyage?.active && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-30 w-[min(92vw,440px)] rounded-xl border border-amber-400/50 bg-[#12161d]/92 px-4 py-3 text-stone-100 shadow-2xl backdrop-blur-md space-y-2 pointer-events-auto">
          <div className="flex items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-1.5 font-bold text-amber-200">
              <Swords className="w-3.5 h-3.5 text-amber-300" />
              <span>Earl&apos;s Fleet · {hud.earlVoyage.targetName}</span>
            </div>
            <span className="text-[11px] font-semibold text-stone-300 tabular-nums">
              Day {Math.min(hud.earlVoyage.totalDays, hud.earlVoyage.daysElapsed)} / {hud.earlVoyage.totalDays}
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-amber-500 to-amber-300 transition-all duration-150"
              style={{ width: `${Math.round(hud.earlVoyage.progress * 100)}%` }}
            />
          </div>
          <div className="flex items-center justify-between gap-2 text-[10.5px] text-stone-300">
            <span>
              {hud.earlVoyage.warbandCount} Men · {hud.earlVoyage.shipCount} Ships ({hud.earlVoyage.playerShipMen} aboard each) · Walk deck freely
            </span>
            <button
              type="button"
              onClick={() => engineRef.current?.completeEarlVoyageNow()}
              className="px-2.5 py-1 rounded bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-[10.5px] whitespace-nowrap cursor-pointer"
            >
              Finish Voyage
            </button>
          </div>
        </div>
      )}

      {/* FOREST CAVE LAYER HUD */}
      {hud && hud.phase === 'playing' && hud.inCave && hud.caveState && (
        <div
          className="fixed top-16 left-1/2 -translate-x-1/2 z-30 w-[min(92vw,440px)] rounded-xl border border-sky-400/45 px-3.5 py-2.5 text-stone-100 shadow-2xl space-y-1.5 pointer-events-auto"
          style={{ backgroundColor: 'rgba(12, 16, 22, 0.92)' }}
        >
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-bold text-sky-200 truncate">
              {hud.caveState.islandName} Cave · L{hud.caveState.layer}/{hud.caveState.totalLayers}: {hud.caveState.layerTitle}
            </span>
            <span className="text-[11px] font-semibold text-amber-300 tabular-nums whitespace-nowrap">
              {hud.caveState.layerCleared
                ? 'Layer Cleared'
                : hud.caveState.waveCleared
                  ? `Next wave in ${hud.caveState.waveCountdown.toFixed(1)}s`
                  : `Wave ${hud.caveState.wave}/${hud.caveState.totalWaves} · ${hud.caveState.beastsRemaining} left`}
            </span>
          </div>
          {hud.caveState.layer < hud.caveState.totalLayers && (
            <div className="flex items-center justify-between text-[10px]">
              <span className="text-stone-400">
                Wave {hud.caveState.wave} of {hud.caveState.totalWaves}
              </span>
              <span
                className={`px-1.5 py-0.5 rounded font-semibold ${
                  hud.caveState.gateOpen
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40'
                    : 'bg-rose-500/20 text-rose-300 border border-rose-400/40'
                }`}
              >
                {hud.caveState.gateOpen ? 'Gate Open' : 'Gate Sealed'}
              </span>
            </div>
          )}
          {hud.caveState.bossName && hud.caveState.bossMaxHp > 0 && (
            <div className="space-y-0.5">
              <div className="flex justify-between text-[10px] text-rose-200 font-semibold">
                <span>{hud.caveState.bossName}</span>
                <span className="tabular-nums">{hud.caveState.bossHp}/{hud.caveState.bossMaxHp}</span>
              </div>
              <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-rose-500 transition-all duration-100"
                  style={{ width: `${Math.round((hud.caveState.bossHp / hud.caveState.bossMaxHp) * 100)}%` }}
                />
              </div>
            </div>
          )}
          <div className="flex items-center justify-end gap-2 pt-0.5">
            {hud.caveState.layerCleared && hud.caveState.layer < hud.caveState.totalLayers && (
              <button
                type="button"
                onClick={() => engineRef.current?.advanceCaveLayer()}
                className="px-2.5 py-1 rounded bg-sky-400 hover:bg-sky-300 text-stone-950 font-bold text-[10.5px] cursor-pointer"
              >
                Descend Layer {hud.caveState.layer + 1}
              </button>
            )}
            <button
              type="button"
              onClick={() => engineRef.current?.exitCave()}
              className="px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-stone-100 font-semibold text-[10.5px] cursor-pointer"
            >
              Exit Cave
            </button>
          </div>
        </div>
      )}

      {/* BIRD'S-EYE EAGLE FLIGHT HUD */}
      {hud?.eagleState?.inFlight && (
        <div
          className="fixed top-14 left-1/2 -translate-x-1/2 z-30 pointer-events-none flex flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-1.5 rounded-xl border border-amber-400/60 shadow-xl text-xs font-semibold text-amber-100"
          style={{ backgroundColor: 'rgba(14, 16, 22, 0.9)' }}
        >
          <span className="font-extrabold text-amber-300">EAGLE VIEW</span>
          <span className="tabular-nums">Alt {hud.eagleState.altitude}m</span>
          <span className="tabular-nums text-sky-300">Wind {hud.eagleState.windKnots}kt</span>
          {hud.eagleState.scoutHint && (
            <span className="text-emerald-300">{hud.eagleState.scoutHint}</span>
          )}
          {hud.eagleState.carryingPrey && (
            <span className="px-2 py-0.5 rounded bg-amber-500/25 border border-amber-400/60 text-amber-200 font-bold">
              Carrying: {hud.eagleState.carryingPrey}
            </span>
          )}
        </div>
      )}

      {/* EAGLE PERCH / COMPANION ACTION MENU */}
      {hud?.eagleState?.menuOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
          <div
            className="w-full max-w-sm max-h-[92dvh] overflow-y-auto viking-scroll rounded-2xl border border-amber-400/50 p-4 shadow-2xl space-y-2.5"
            style={{ backgroundColor: 'rgba(16, 18, 24, 0.96)' }}
          >
            <div className="text-center">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-amber-400">
                {hud.eagleState.postBuilt ? 'Viking Eagle Post' : 'Farmhouse Roof Perch'}
              </div>
              <div className="text-lg font-bold text-stone-100">Giant Golden Eagle</div>
              <div className="text-xs text-stone-300 mt-0.5 tabular-nums">
                Bond: <b className="text-amber-300">{hud.eagleState.bond}</b> ·{' '}
                {hud.eagleState.status === 'hunting'
                  ? `Hunting (Returns in ${hud.eagleState.daysUntilReturn}d)`
                  : 'Perched & Ready'}
              </div>
            </div>
            <div className="flex flex-col gap-2">
              {hud.eagleState.status !== 'hunting' && hud.eagleState.eventState === 'returned' && (
                <>
                  <button
                    type="button"
                    onClick={() => engineRef.current?.enterEagleView()}
                    className="w-full py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-extrabold text-sm cursor-pointer"
                  >
                    Take Control (Eagle View)
                  </button>
                  <button
                    type="button"
                    onClick={() => engineRef.current?.sendEagleOnHunt()}
                    className="w-full py-2 rounded-xl border border-sky-400/50 bg-sky-500/15 hover:bg-sky-500/25 text-sky-100 font-bold text-xs cursor-pointer"
                  >
                    Send on Hunt (Returns in 28 Days)
                  </button>
                  <button
                    type="button"
                    onClick={() => engineRef.current?.feedAndTendEagle()}
                    className="w-full py-2 rounded-xl border border-emerald-400/50 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-100 font-bold text-xs cursor-pointer"
                  >
                    Feed / Tend (+Bond)
                  </button>
                </>
              )}
              {hud.eagleState.eventState !== 'returned' && (
                <div className="text-center text-xs text-stone-300 py-2">
                  {hud.eagleState.eventState === 'saved'
                    ? `Your Golden Eagle is roaming the wild (${hud.eagleState.daysUntilReturn}d until return).`
                    : 'Earn 1,000 Reputation to discover the injured Golden Eagle in the northern forest. Once it returns to your farmhouse roof, you can build an Eagle Post.'}
                </div>
              )}
              <button
                type="button"
                onClick={() => engineRef.current?.closeEagleMenu()}
                className="w-full py-2 rounded-xl bg-white/10 hover:bg-white/20 text-stone-200 font-semibold text-xs cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* WORLD OMEN TRANSIENT OVERLAY (Unsealing Ceremony) */}
      {hud?.activeOmen && (
        <div
          className="fixed inset-0 z-40 pointer-events-none flex flex-col items-center justify-start pt-20 sm:pt-24 transition-opacity duration-300"
          style={{
            boxShadow: `inset 0 0 90px ${hud.activeOmen.color}66, inset 0 0 18px ${hud.activeOmen.color}aa`,
            opacity: Math.min(1, hud.activeOmen.remaining / 0.8),
          }}
        >
          <div
            className="px-5 py-2.5 rounded-xl border text-center shadow-2xl"
            style={{
              backgroundColor: 'rgba(10, 12, 18, 0.88)',
              borderColor: hud.activeOmen.color,
            }}
          >
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em]" style={{ color: hud.activeOmen.color }}>
              RELIC AWAKENED
            </div>
            <div className="text-base sm:text-lg font-bold text-amber-100">
              {hud.activeOmen.name}
            </div>
            <div className="text-xs text-stone-200/90 mt-0.5">
              {hud.activeOmen.omenText}
            </div>
          </div>
        </div>
      )}

      {/* MYTHICAL RELIC CONTROLS (positioned cleanly above left joystick) */}
      {hud && hud.phase === 'playing' && Boolean(hud.activeRelicState?.actionLabel) && (
        <div className="fixed bottom-[136px] lg:bottom-[160px] left-[max(0.625rem,env(safe-area-inset-left))] z-20 flex flex-col gap-1.5 pointer-events-auto">
          {hud.activeRelicState?.actionLabel && (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => engineRef.current?.triggerActiveRelicSpecial()}
                className="px-2.5 py-1.5 rounded-lg border border-sky-400/50 text-xs font-bold text-sky-100 shadow cursor-pointer"
                style={{ backgroundColor: 'rgba(12, 22, 34, 0.92)' }}
              >
                {hud.activeRelicState.name}:{' '}
                {hud.activeRelicState.autonomousTimer > 0
                  ? `Active (${hud.activeRelicState.autonomousTimer}s)`
                  : hud.activeRelicState.abilityCd > 0 && hud.activeRelicState.relicId !== 'mjolnir'
                    ? `${hud.activeRelicState.abilityCd}s`
                    : hud.activeRelicState.actionLabel}
              </button>
              {hud.activeRelicState.secondaryLabel && (
                <button
                  type="button"
                  onClick={() => engineRef.current?.triggerMjolnirLightning()}
                  className="px-2.5 py-1.5 rounded-lg border border-amber-400/50 text-xs font-bold text-amber-200 shadow cursor-pointer"
                  style={{ backgroundColor: 'rgba(20, 18, 12, 0.92)' }}
                >
                  {hud.activeRelicState.abilityCd > 0 ? `Bolt ${hud.activeRelicState.abilityCd}s` : hud.activeRelicState.secondaryLabel}
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* FARMHAND ORDERS & SEED FUND MODAL */}
      {hud && hud.activeEmployeeId && (() => {
        const emp = hud.employees.find((e) => e.id === hud.activeEmployeeId);
        if (!emp) return null;
        const order = emp.order ?? 'plant_any';
        const seedFund = emp.seedFundSilver ?? 0;
        const totalPlayerSilver = hud.gold * 100 + hud.silver;
        return (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs"
            onClick={() => engineRef.current?.closeEmployeeDialog()}
          >
            <div
              className="w-full max-w-md max-h-[92dvh] overflow-y-auto viking-scroll rounded-xl border border-amber-400/35 p-4 text-stone-100 shadow-2xl space-y-2.5"
              style={{ backgroundColor: 'rgba(15, 20, 27, 0.97)' }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-base font-bold text-amber-200 flex items-center gap-1.5">
                    <Sprout className="w-4 h-4 text-emerald-400" />
                    <span>{emp.name}</span>
                  </h2>
                  <p className="text-[11px] text-stone-400 capitalize">{emp.role} · Seed Fund: <span className="text-amber-300 font-semibold">{formatMoney(seedFund)}</span></p>
                </div>
                <button
                  type="button"
                  onClick={() => engineRef.current?.closeEmployeeDialog()}
                  className="p-1 rounded border border-white/15 text-stone-300 hover:bg-white/10 cursor-pointer"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {emp.role === 'farmhand' && (
                <div className="space-y-2 border-t border-white/10 pt-2.5">
                  <div className="text-[11px] font-semibold text-stone-300">Work Orders</div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => engineRef.current?.setFarmhandOrder(emp.id, 'plant_any')}
                      className={`px-2.5 py-1.5 rounded text-xs font-semibold border cursor-pointer transition-colors ${
                        order === 'plant_any'
                          ? 'bg-emerald-500 text-stone-950 border-emerald-300'
                          : 'border-white/15 text-stone-200 hover:bg-white/10'
                      }`}
                    >
                      Plant Any
                    </button>
                    <button
                      type="button"
                      onClick={() => engineRef.current?.setFarmhandOrder(emp.id, 'harvest_only')}
                      className={`px-2.5 py-1.5 rounded text-xs font-semibold border cursor-pointer transition-colors ${
                        order === 'harvest_only'
                          ? 'bg-amber-400 text-stone-950 border-amber-200'
                          : 'border-white/15 text-stone-200 hover:bg-white/10'
                      }`}
                    >
                      Harvest Only
                    </button>
                  </div>
                  <div className="text-[10.5px] text-stone-400 pt-1">Or plant only one crop:</div>
                  <div className="flex flex-wrap gap-1.5">
                    {CROP_TYPES_LIST.map((ct) => {
                      const active = order === 'plant_only_crop' && emp.targetCrop === ct;
                      return (
                        <button
                          key={ct}
                          type="button"
                          onClick={() => engineRef.current?.setFarmhandOrder(emp.id, 'plant_only_crop', ct)}
                          className={`px-2.5 py-1 rounded text-[11px] font-semibold border cursor-pointer transition-colors ${
                            active
                              ? 'bg-emerald-500 text-stone-950 border-emerald-300'
                              : 'border-white/15 text-stone-200 hover:border-emerald-400/50'
                          }`}
                        >
                          {CROP_DEFS[ct].name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="space-y-2 border-t border-white/10 pt-2.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-stone-300">Seed Money</span>
                  <span className="text-stone-400">You: {formatMoney(totalPlayerSilver)}</span>
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {[
                    { label: '+50s', silver: 50 },
                    { label: '+1g', silver: 100 },
                    { label: '+5g', silver: 500 },
                    { label: '+10g', silver: 1000 },
                  ].map((opt) => (
                    <button
                      key={opt.silver}
                      type="button"
                      disabled={totalPlayerSilver < opt.silver}
                      onClick={() => engineRef.current?.giveFarmhandMoney(emp.id, opt.silver)}
                      className="px-2 py-1.5 rounded border border-amber-400/40 text-amber-200 text-[11px] font-semibold hover:bg-amber-500/20 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                {seedFund > 0 && (
                  <button
                    type="button"
                    onClick={() => engineRef.current?.withdrawFarmhandMoney(emp.id)}
                    className="w-full px-3 py-1.5 rounded border border-white/20 text-stone-200 text-xs font-semibold hover:bg-white/10 cursor-pointer"
                  >
                    Withdraw {formatMoney(seedFund)}
                  </button>
                )}
                <p className="text-[10.5px] text-stone-400">
                  Farmhands buy required seeds using their Seed Fund first, then use seeds from your bag.
                </p>
              </div>
            </div>
          </div>
        );
      })()}

      {/* SETTINGS MODAL */}
      {settingsOpen && (
        <SettingsModal
          settings={settings}
          onChange={handleUpdateSettings}
          onExportSave={() => engineRef.current?.exportSaveJson() ?? null}
          onImportSave={(raw) => engineRef.current?.importSaveJson(raw) ?? { ok: false, error: 'Game not ready.' }}
          onClose={() => setSettingsOpen(false)}
        />
      )}
      {/* PORTRAIT ORIENTATION PROMPT (Automatically shown on mobile portrait, hidden in landscape) */}
      <div
        className="portrait-rotate-overlay fixed inset-0 z-[100] flex-col items-center justify-center gap-4 px-8 text-center"
        style={{ backgroundColor: 'rgba(12, 18, 25, 0.96)' }}
        role="status"
        aria-live="polite"
      >
        <div className="w-16 h-16 rounded-2xl border border-amber-400/40 bg-amber-500/10 flex items-center justify-center shadow-lg">
          <Smartphone className="w-8 h-8 text-amber-300 animate-rotate-device" />
        </div>
        <div className="space-y-1.5 max-w-xs">
          <h2 className="font-display text-lg font-bold text-amber-200">
            Landscape Recommended
          </h2>
          <p className="text-sm text-stone-200 leading-relaxed">
            Rotate your device to landscape for the best experience
          </p>
        </div>
      </div>
    </div>
  );
}
