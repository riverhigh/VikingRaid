import { useEffect, useRef, useState } from 'react';
import {
  Anchor,
  Coins,
  Crown,
  Droplets,
  Fish,
  Hand,
  Home,
  Map as MapIcon,
  Moon,
  RotateCw,
  Shield,
  Sprout,
  Sun,
  Sunrise,
  Sunset,
  Swords,
  Volume2,
  VolumeX,
  Wind,
  X,
  Zap,
} from 'lucide-react';
import { DeathModal } from './components/DeathModal';
import { Minimap } from './components/Minimap';
import { NpcDialogModal } from './components/NpcDialogModal';
import { VillageModal } from './components/VillageModal';
import { VirtualJoystick } from './components/VirtualJoystick';
import { FjordfallEngine } from './game/engine';
import {
  BattleOrder,
  CROP_DEFS,
  CROP_TYPES_LIST,
  HOUSE_FURNITURE_DEFS,
  HudSnapshot,
  WeaponId,
  WEAPONS,
} from './game/types';

export default function App() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<FjordfallEngine | null>(null);
  const [hud, setHud] = useState<HudSnapshot | null>(null);
  const [showMap, setShowMap] = useState(true);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;
    const engine = new FjordfallEngine(el, (snap) => setHud(snap));
    engineRef.current = engine;
    return () => {
      engine.dispose();
      engineRef.current = null;
    };
  }, []);

  const hpPct = hud ? Math.max(0, Math.min(100, (hud.hp / Math.max(1, hud.maxHp)) * 100)) : 100;
  const staminaPct = hud ? Math.max(0, Math.min(100, (hud.stamina / Math.max(1, hud.maxStamina)) * 100)) : 100;
  const shipHpPct = hud ? Math.max(0, Math.min(100, (hud.shipHp / Math.max(1, hud.shipMaxHp)) * 100)) : 100;
  const crewTotal = hud ? hud.crew.shield + hud.crew.berserker + hud.crew.archer + hud.crew.horseman : 0;

  const canSwitchWeapons = hud ? hud.unlockedWeapons.filter((w) => w !== 'unarmed').length > 0 : false;

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#1b3646]">
      {/* Dedicated Three.js Canvas Mount */}
      <div ref={mountRef} className="absolute inset-0 w-full h-full" />

      {/* TITLE SCREEN */}
      {hud && hud.phase === 'title' && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-between py-12 px-6 pointer-events-none">
          <div className="text-center mt-4">
            <h1
              className="font-display text-5xl sm:text-7xl font-bold tracking-wider text-[#f8f3e8]"
              style={{ textShadow: '0 4px 24px rgba(10, 18, 26, 0.72)' }}
            >
              Fjordfall
            </h1>
            <p
              className="mt-3 text-sm sm:text-base text-[#eaf2f7] max-w-md mx-auto"
              style={{ textShadow: '0 2px 10px rgba(10, 18, 26, 0.75)' }}
            >
              Start at age 16 with dirt and seeds. Farm, hunt, buy your first ship, and rise to King of the fjord.
            </p>
          </div>

          <div className="flex flex-col items-center gap-3 pointer-events-auto mb-4">
            <button
              onClick={() => engineRef.current?.startGame(hud.hasSave)}
              className="px-9 py-3.5 rounded-md font-display text-lg font-bold tracking-wide text-stone-950 bg-amber-400 hover:bg-amber-300 transition-transform active:scale-95 shadow-xl cursor-pointer whitespace-nowrap"
            >
              {hud.hasSave ? 'Continue Life' : 'Begin at Age 16'}
            </button>
            {hud.hasSave && (
              <button
                onClick={() => engineRef.current?.startGame(false)}
                className="px-5 py-1.5 text-xs font-medium text-stone-100 hover:text-amber-300 transition-colors cursor-pointer"
                style={{ textShadow: '0 2px 8px rgba(0,0,0,0.8)' }}
              >
                Start Fresh Voyage
              </button>
            )}
          </div>
        </div>
      )}

      {/* ACTIVE PLAYING HUD */}
      {hud && hud.phase === 'playing' && (
        <>
          {/* Center FPV Crosshair Dot + Contextual Look-At Target Label */}
          {hud.mode === 'land' && (
            <div className="pointer-events-none fixed inset-0 z-10 flex flex-col items-center justify-center">
              <div
                className={`rounded-full transition-all duration-100 ${
                  hud.contextPrompt
                    ? 'w-2.5 h-2.5 bg-amber-300 ring-2 ring-amber-500/70'
                    : 'w-1.5 h-1.5 bg-white/85 ring-2 ring-black/45'
                }`}
              />
              {hud.contextPrompt && !hud.placingFurniture && (
                <div
                  className="mt-3 px-2.5 py-1 rounded text-[11px] font-medium text-amber-200 border border-amber-400/35 whitespace-nowrap"
                  style={{ backgroundColor: 'rgba(12, 16, 22, 0.88)' }}
                >
                  {hud.contextPrompt.label}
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
          <div className="absolute top-0 left-0 right-0 z-20 p-2.5 sm:p-3 flex flex-col gap-2 pointer-events-none">
            <div className="flex items-start justify-between gap-2">
              {/* Top-Left Clean Minimal Status Card */}
              <div
                className="rounded-md border border-white/12 px-3 py-2.5 text-[#f2ede4] w-[180px] sm:w-[224px] pointer-events-auto shadow-lg"
                style={{ backgroundColor: 'rgba(12, 16, 22, 0.88)' }}
              >
                <div className="flex items-baseline justify-between gap-2 text-xs">
                  <span className="font-display font-semibold tracking-wide text-[#f6f1e8] truncate">
                    {hud.tier}
                  </span>
                  <span className="text-stone-400 tabular-nums whitespace-nowrap text-[10.5px]">
                    Age {hud.age} · {hud.season.slice(0, 3)} {hud.dayOfYear}
                  </span>
                </div>

                {/* Day-Night Time Row */}
                <div className="flex items-center justify-between gap-2 mt-1 text-[10.5px] tabular-nums">
                  <span className="flex items-center gap-1 text-stone-200">
                    {hud.phaseOfDay === 'Night' ? (
                      <Moon className="w-3 h-3 text-sky-300" />
                    ) : hud.phaseOfDay === 'Dawn' ? (
                      <Sunrise className="w-3 h-3 text-amber-300" />
                    ) : hud.phaseOfDay === 'Sunset' || hud.phaseOfDay === 'Dusk' ? (
                      <Sunset className="w-3 h-3 text-orange-400" />
                    ) : (
                      <Sun className="w-3 h-3 text-amber-300" />
                    )}
                    <span className="font-medium">{hud.timeLabel}</span>
                    <span className="text-stone-400">· {hud.phaseOfDay}</span>
                  </span>
                  {hud.consignments.length > 0 && (
                    <span className="text-emerald-300/90 whitespace-nowrap">
                      {hud.consignments.length} pending
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between mt-1.5 text-xs tabular-nums">
                  <span className="flex items-center gap-1 text-amber-300 font-semibold">
                    <Coins className="w-3.5 h-3.5" />
                    {hud.gold.toLocaleString()}
                  </span>
                  <span className="text-stone-300 text-[11px]">
                    Bag {hud.cargoUsed}/{hud.cargoMax}
                  </span>
                </div>

                {/* Health / Hull Bar */}
                <div className="mt-2">
                  <div className="flex justify-between text-[10.5px] text-stone-300 mb-0.5 tabular-nums">
                    <span>{hud.mode === 'sail' ? hud.shipName : hud.mounted ? 'Mounted' : 'Health'}</span>
                    <span>{hud.mode === 'sail' ? `${hud.shipHp}/${hud.shipMaxHp}` : `${hud.hp}/${hud.maxHp}`}</span>
                  </div>
                  <div className="h-1.5 rounded-sm bg-black/55 overflow-hidden">
                    <div
                      className="h-full transition-all duration-150"
                      style={{
                        width: `${hud.mode === 'sail' ? shipHpPct : hpPct}%`,
                        backgroundColor: hud.mode === 'sail' ? '#5ea4c4' : '#d1493c',
                      }}
                    />
                  </div>
                  {hud.mode === 'land' && (
                    <div className="h-1 mt-1 rounded-sm bg-black/50 overflow-hidden">
                      <div
                        className="h-full transition-all duration-100"
                        style={{ width: `${staminaPct}%`, backgroundColor: '#5ec484' }}
                      />
                    </div>
                  )}
                </div>

                {/* Clean Single-Line Quick Counts */}
                {hud.mode === 'land' ? (
                  <div className="flex items-center justify-between mt-2 pt-1.5 border-t border-white/10 text-[10.5px] text-stone-300 tabular-nums">
                    <button
                      onClick={() => {
                        const owned = CROP_TYPES_LIST.filter((c) => (hud.inventory.seedsByCrop?.[c] ?? 0) > 0);
                        if (owned.length === 0) return;
                        const idx = owned.indexOf(hud.selectedSeed);
                        const next = owned[(idx + 1) % owned.length];
                        engineRef.current?.selectSeed(next);
                      }}
                      title="Cycle active seed"
                      className="flex items-center gap-1 hover:text-emerald-300 transition-colors cursor-pointer"
                    >
                      <Sprout className="w-3 h-3 text-emerald-400" />
                      <span>{CROP_DEFS[hud.selectedSeed].name.slice(0, 3)}</span>
                      <span className="text-emerald-300">{hud.inventory.seedsByCrop?.[hud.selectedSeed] ?? 0}</span>
                    </button>
                    <span className="flex items-center gap-1">
                      <Droplets className="w-3 h-3 text-sky-400" />
                      {hud.inventory.waterCharges}/6
                    </span>
                    <span className="flex items-center gap-1">
                      <Fish className="w-3 h-3 text-teal-300" />
                      {hud.inventory.fish ?? 0}
                    </span>
                    {crewTotal > 0 && <span>Crew {crewTotal}</span>}
                  </div>
                ) : (
                  <div className="flex items-center gap-2 mt-2 pt-1.5 border-t border-white/10 text-[10.5px] text-stone-300 tabular-nums">
                    <Wind className={`w-3 h-3 ${hud.windBoost ? 'text-sky-300' : 'text-stone-400'}`} />
                    <span>{hud.speedKnots} kn</span>
                    {hud.windBoost && <span className="text-sky-300">Tailwind</span>}
                    {hud.fishingState === 'casting' && (
                      <span className="flex items-center gap-1 text-sky-300 ml-auto">
                        <Fish className="w-3 h-3" /> Line Out
                      </span>
                    )}
                    {hud.fishingState === 'bite' && (
                      <span className="flex items-center gap-1 text-amber-300 font-bold ml-auto">
                        <Fish className="w-3 h-3" /> Bite!
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Top-Right Controls + Minimap (No 3rd/1st toggle, no generic Village shortcut!) */}
              <div className="flex flex-col items-end gap-1.5 pointer-events-auto">
                <div className="flex items-center gap-1.5">
                  {hud.insideHouse ? (
                    <>
                      <button
                        onClick={() => engineRef.current?.openVillage('skagen', 'house')}
                        className="flex items-center gap-1 px-2.5 py-1.5 rounded border border-emerald-400/40 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/20 cursor-pointer whitespace-nowrap"
                        style={{ backgroundColor: 'rgba(12, 16, 22, 0.9)' }}
                      >
                        <Home className="w-3.5 h-3.5" />
                        <span>Cabin</span>
                      </button>
                      <button
                        onClick={() => engineRef.current?.exitHouse()}
                        className="px-2.5 py-1.5 rounded border border-white/20 text-xs font-semibold text-stone-100 hover:bg-white/15 cursor-pointer whitespace-nowrap"
                        style={{ backgroundColor: 'rgba(12, 16, 22, 0.9)' }}
                      >
                        Exit
                      </button>
                    </>
                  ) : hud.mode === 'sail' && (
                    <button
                      onClick={() => engineRef.current?.openVillage(undefined, 'shipyard')}
                      className="flex items-center gap-1 px-2.5 py-1.5 rounded border border-white/15 text-xs font-medium text-stone-100 hover:bg-white/15 transition-colors cursor-pointer whitespace-nowrap"
                      style={{ backgroundColor: 'rgba(12, 16, 22, 0.9)' }}
                    >
                      <Anchor className="w-3.5 h-3.5 text-amber-300" />
                      <span>Ship</span>
                    </button>
                  )}
                  <button
                    onClick={() => setShowMap((s) => !s)}
                    className="p-1.5 rounded border border-white/15 text-stone-200 hover:bg-white/15 cursor-pointer"
                    style={{ backgroundColor: 'rgba(12, 16, 22, 0.9)' }}
                    aria-label={showMap ? 'Hide minimap' : 'Show minimap'}
                  >
                    <MapIcon className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => engineRef.current?.setMuted(!hud.muted)}
                    className="p-1.5 rounded border border-white/15 text-stone-200 hover:bg-white/15 transition-colors cursor-pointer"
                    style={{ backgroundColor: 'rgba(12, 16, 22, 0.9)' }}
                    aria-label={hud.muted ? 'Unmute audio' : 'Mute audio'}
                  >
                    {hud.muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                </div>
                {showMap && <Minimap data={hud.minimap} />}
              </div>
            </div>

            {/* MISSION / EVENT TOAST — Positioned cleanly BELOW top header row so zero overlap! */}
            {hud.banner && (
              <div className="flex justify-center">
                <div
                  key={hud.banner.id}
                  className={`px-3.5 py-1.5 rounded border text-xs font-semibold text-center max-w-[92vw] ${
                    hud.banner.tone === 'gold'
                      ? 'border-amber-400/50 text-amber-200'
                      : hud.banner.tone === 'danger'
                        ? 'border-red-400/50 text-red-200'
                        : 'border-white/20 text-stone-100'
                  }`}
                  style={{ backgroundColor: 'rgba(14, 18, 24, 0.88)' }}
                >
                  {hud.banner.text}
                </div>
              </div>
            )}
          </div>

          {/* BOTTOM-LEFT: Touch-Friendly Virtual Joystick */}
          <div className="absolute bottom-4 left-3 sm:bottom-5 sm:left-5 z-20 flex flex-col items-start gap-2">
            {/* Compact Squad Orders above joystick only once player has hired crew */}
            {hud.mode === 'land' && crewTotal > 0 && (
              <div className="flex flex-wrap items-center gap-1 max-w-[190px]">
                {([
                  ['follow', 'Follow', 'Z'],
                  ['charge', 'Charge', 'X'],
                  ['hold', 'Hold', 'C'],
                ] as [BattleOrder, string, string][]).map(([id, label, key]) => (
                  <button
                    key={id}
                    onClick={() => engineRef.current?.setOrder(id)}
                    className={`px-2 py-1 rounded text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      hud.order === id
                        ? 'bg-sky-400 text-stone-950'
                        : 'text-stone-200 border border-white/20 hover:bg-white/15'
                    }`}
                    style={hud.order === id ? undefined : { backgroundColor: 'rgba(14, 18, 24, 0.82)' }}
                  >
                    <span className="hidden sm:inline text-[10px] opacity-75 mr-1">{key}</span>
                    {label}
                  </button>
                ))}
              </div>
            )}
            <VirtualJoystick onChange={(x, y) => engineRef.current?.setJoystick(x, y)} />
          </div>

          {/* BOTTOM-RIGHT: Context-Sensitive Tap Action Buttons (zero clipping!) */}
          <div className="absolute bottom-4 right-3 sm:bottom-5 sm:right-5 z-20 flex flex-col items-end gap-2 max-w-[55vw] sm:max-w-none">
            {/* Weapon Quick-Swap Row (only shown once player buys a weapon) */}
            {hud.mode === 'land' && canSwitchWeapons && (
              <div className="flex flex-wrap justify-end gap-1">
                {(Object.keys(WEAPONS) as WeaponId[])
                  .filter((w) => w !== 'unarmed' && hud.unlockedWeapons.includes(w))
                  .map((wId) => {
                    const w = WEAPONS[wId];
                    const active = hud.weapon === wId;
                    return (
                      <button
                        key={wId}
                        onClick={() => engineRef.current?.selectWeapon(wId)}
                        className={`px-2.5 py-1 rounded text-[11px] font-semibold whitespace-nowrap cursor-pointer border ${
                          active
                            ? 'bg-amber-400 text-stone-950 border-amber-300'
                            : 'text-stone-200 border-white/20 hover:bg-white/15'
                        }`}
                        style={active ? undefined : { backgroundColor: 'rgba(14, 18, 24, 0.82)' }}
                      >
                        <span className="hidden sm:inline opacity-70 mr-1">{w.key}</span>
                        {w.shortName}
                      </button>
                    );
                  })}
              </div>
            )}

            {/* Primary Context Button (Plant / Water / Harvest / Fill / Market / Land / Board / Claim) */}
            <div className="flex flex-wrap justify-end items-center gap-2">
              {hud.contextPrompt && (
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

              {hud.mode === 'land' && hud.hasHorse && (
                <button
                  onClick={() => engineRef.current?.triggerContextAction('mount')}
                  className="px-3 py-2.5 rounded-full border border-white/25 text-stone-100 font-semibold text-xs cursor-pointer whitespace-nowrap"
                  style={{ backgroundColor: 'rgba(14, 18, 24, 0.86)' }}
                >
                  {hud.mounted ? 'Dismount' : 'Mount'}
                </button>
              )}
            </div>

            {/* Combat / Sailing Action Buttons */}
            <div className="flex items-center gap-2">
              {hud.mode === 'sail' ? (
                <>
                  <button
                    onPointerDown={(e) => {
                      e.stopPropagation();
                      engineRef.current?.setBoostHeld(true);
                    }}
                    onPointerUp={() => engineRef.current?.setBoostHeld(false)}
                    onPointerLeave={() => engineRef.current?.setBoostHeld(false)}
                    onPointerCancel={() => engineRef.current?.setBoostHeld(false)}
                    className="flex items-center gap-1.5 px-3.5 py-3 rounded-full border border-sky-300/50 text-sky-200 font-semibold text-xs active:scale-95 cursor-pointer whitespace-nowrap"
                    style={{ backgroundColor: 'rgba(14, 24, 34, 0.88)' }}
                  >
                    <Zap className="w-4 h-4" />
                    <span>Boost</span>
                  </button>
                  <button
                    onClick={() => engineRef.current?.performAttack()}
                    className="flex items-center gap-1.5 px-4 py-3 rounded-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs active:scale-95 shadow-lg cursor-pointer whitespace-nowrap"
                  >
                    <Swords className="w-4 h-4" />
                    <span>Shoot</span>
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => engineRef.current?.dodge()}
                    className="flex items-center gap-1 px-3 py-3 rounded-full border border-white/25 text-stone-100 font-semibold text-xs active:scale-95 cursor-pointer whitespace-nowrap"
                    style={{ backgroundColor: 'rgba(14, 18, 24, 0.86)' }}
                  >
                    <span>Dodge</span>
                  </button>
                  {hud.weapon === 'sword' && (
                    <button
                      onPointerDown={(e) => {
                        e.stopPropagation();
                        engineRef.current?.setBlockHeld(true);
                      }}
                      onPointerUp={() => engineRef.current?.setBlockHeld(false)}
                      onPointerLeave={() => engineRef.current?.setBlockHeld(false)}
                      onPointerCancel={() => engineRef.current?.setBlockHeld(false)}
                      className="flex items-center gap-1 px-3 py-3 rounded-full border border-white/25 text-stone-100 font-semibold text-xs active:scale-95 cursor-pointer whitespace-nowrap"
                      style={{ backgroundColor: 'rgba(14, 18, 24, 0.86)' }}
                    >
                      <Shield className="w-4 h-4" />
                      <span>Block</span>
                    </button>
                  )}
                  <button
                    onClick={() => engineRef.current?.performAttack()}
                    className="flex items-center gap-1.5 px-4 py-3.5 rounded-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs sm:text-sm active:scale-95 shadow-lg cursor-pointer whitespace-nowrap"
                  >
                    <Swords className="w-4 h-4" />
                    <span>Attack</span>
                  </button>
                </>
              )}
            </div>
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
          onRepairShip={() => engineRef.current?.repairShip()}
          onBuyHorse={() => engineRef.current?.buyHorse()}
          onBuyWagon={(tier) => engineRef.current?.buyWagon(tier)}
          onToggleLeadAnimal={(id) => engineRef.current?.toggleLeadAnimal(id)}
          onToggleWagonAnimal={(id) => engineRef.current?.toggleWagonAnimal(id)}
          onHireMerc={(t) => engineRef.current?.hireMerc(t)}
          onFortify={(id) => engineRef.current?.fortifyIsland(id)}
          onCollectTax={(id) => engineRef.current?.collectTax(id)}
          onDeposit={(item) => engineRef.current?.depositToSafeHouse(item)}
          onWithdraw={(item) => engineRef.current?.withdrawFromSafeHouse(item)}
          onDepositAll={() => engineRef.current?.depositAllToSafeHouse()}
          onBuildPen={() => engineRef.current?.buildAnimalPen()}
          onBuyLivestock={(sp, sex) => engineRef.current?.buyLivestock(sp, sex)}
          onSellLivestock={(id, consign) => engineRef.current?.sellLivestockMode(id, consign)}
          onButcherLivestock={(id) => engineRef.current?.butcherLivestock(id)}
          onSellButcherGoods={(consign) => engineRef.current?.sellButcherGoodsMode(consign)}
          onBuyButcherItem={(kind) => engineRef.current?.buyButcherItem(kind)}
          onBuildCoop={() => engineRef.current?.buildChickenCoopAction()}
          onBuyCoopBird={(sp, sex) => engineRef.current?.buyCoopBird(sp, sex)}
          onSellCoopBird={(id) => engineRef.current?.sellCoopBird(id)}
          onCollectCoopEggs={() => engineRef.current?.collectCoopEggs()}
          onBuyTavern={() => engineRef.current?.buyTavern()}
          onStockTavern={(kind, qty) => engineRef.current?.stockTavern(kind, qty)}
          onBrewTavernAle={() => engineRef.current?.brewTavernAle()}
          onCookTavernFood={() => engineRef.current?.cookTavernFood()}
          onCollectTavernGold={() => engineRef.current?.collectTavernGold()}
          onSellWeapon={(w) => engineRef.current?.sellWeapon(w)}
          onBuyArmor={(a) => engineRef.current?.buyArmor(a)}
          onSellArmor={(a) => engineRef.current?.sellArmor(a)}
          onBuyMaterial={(k, q) => engineRef.current?.buyMaterial(k, q)}
          onSellMaterial={(k, q) => engineRef.current?.sellMaterial(k, q)}
          onTrainSmith={() => engineRef.current?.trainBlacksmith()}
          onRentForge={() => engineRef.current?.rentForge()}
          onBuyCompound={() => engineRef.current?.buyBlacksmithCompound()}
          onCollectSmithIncome={() => engineRef.current?.collectSmithIncome()}
          onCompleteForge={(bp, q) => engineRef.current?.completeForgeCraft(bp, q) ?? null}
          onEquipCrafted={(id) => engineRef.current?.equipCraftedWeapon(id)}
          onGiveCraftedToCrew={(id) => engineRef.current?.giveCraftedToCrew(id)}
          onSellCrafted={(id) => engineRef.current?.sellCraftedWeapon(id)}
          onPlayBellows={() => engineRef.current?.playForgeBellowsSfx()}
          onPlayAnvil={(perfect) => engineRef.current?.playForgeAnvilSfx(perfect)}
          onPlayQuench={() => engineRef.current?.playForgeQuenchSfx()}
          onBuyMarketExtra={(kind, qty) => engineRef.current?.buyMarketExtra(kind, qty)}
          onBuyFingerling={(sp, qty) => engineRef.current?.buyFingerling(sp, qty)}
          onSellFishSpecies={(sp) => engineRef.current?.sellFishSpecies(sp)}
          onEatFishSpecies={(sp) => engineRef.current?.eatFishSpecies(sp)}
          onBuildPond={() => engineRef.current?.buildFishPondAction()}
          onDepositGold={(amt) => engineRef.current?.depositGoldToVault(amt)}
          onWithdrawGold={(amt) => engineRef.current?.withdrawGoldFromVault(amt)}
          onBuyFurniture={(type) => engineRef.current?.buyHouseFurniture(type)}
          onStartPlacingFurniture={(type) => engineRef.current?.startPlacingFurniture(type)}
          onEnterHouse={() => engineRef.current?.enterHouse()}
          onExitHouse={() => engineRef.current?.exitHouse()}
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
          onSellMerchant={(kind) => engineRef.current?.sellToMerchant(kind)}
        />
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
            className="w-full max-w-md rounded-lg border border-amber-400/50 p-7 text-center text-[#f2ede4] shadow-2xl"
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
    </div>
  );
}
