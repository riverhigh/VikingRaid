import { useCallback, useEffect, useRef, useState } from 'react';
import { Droplets, Flame, Hammer, Sparkles, Wind, X } from 'lucide-react';
import {
  CraftedQuality,
  CraftedWeaponItem,
  ForgeBlueprintDef,
  SMITH_RANK_NAMES,
  WEAPON_RARITY_DEFS,
} from '../game/types';

interface ForgeMiniGameProps {
  blueprint: ForgeBlueprintDef;
  smithLevel: number;
  ownsBlacksmith: boolean;
  exoticIngots?: number;
  onPlayBellows: () => void;
  onPlayAnvil: (perfect: boolean) => void;
  onPlayQuench: () => void;
  onComplete: (quality: CraftedQuality, hammerScore: number, perfectHits: number) => CraftedWeaponItem | null;
  onEquip: (id: string) => void;
  onGiveCrew: (id: string) => void;
  onSell: (id: string) => void;
  onCancel: () => void;
}

type ForgeStep = 'fire' | 'heat' | 'hammer' | 'quench' | 'done';
type StrikeResult = 'perfect' | 'good' | 'miss';

interface Spark {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
}

const TOTAL_STRIKES = 5;
const MIN_PERFECT_REQUIRED = 2;

function heatToMetalColor(heat: number): string {
  if (heat < 35) return '#5c626a';
  if (heat < 60) return '#8d3b2b';
  if (heat < 78) return '#d9531e';
  if (heat < 92) return '#ff9824';
  return '#fff2a6';
}

export function ForgeMiniGame({
  blueprint,
  smithLevel,
  ownsBlacksmith,
  exoticIngots = 0,
  onPlayBellows,
  onPlayAnvil,
  onPlayQuench,
  onComplete,
  onEquip,
  onGiveCrew,
  onSell,
  onCancel,
}: ForgeMiniGameProps) {
  const [step, setStep] = useState<ForgeStep>('fire');
  const [temp, setTemp] = useState(24);
  const [woodAdded, setWoodAdded] = useState(0);
  const [heatProgress, setHeatProgress] = useState(0);
  const [strikesDone, setStrikesDone] = useState(0);
  const [strikeResults, setStrikeResults] = useState<StrikeResult[]>([]);
  const [perfectHits, setPerfectHits] = useState(0);
  const [ringPos, setRingPos] = useState(0);
  const [strikeFeedback, setStrikeFeedback] = useState<string>('');
  const [anvilShake, setAnvilShake] = useState(false);
  const [sparks, setSparks] = useState<Spark[]>([]);
  const [steamActive, setSteamActive] = useState(false);
  const [crafted, setCrafted] = useState<CraftedWeaponItem | null>(null);
  const [forgeFailed, setForgeFailed] = useState(false);
  const [scoreSum, setScoreSum] = useState(0);

  const sparkIdRef = useRef(1);
  const quenchSubmittedRef = useRef(false);
  const breakSubmittedRef = useRef(false);
  const tempRef = useRef(temp);
  tempRef.current = temp;

  const targetMin = 72;
  const targetMax = 94;
  const heatDecayPerSec = Math.max(1.8 * 0.95, (5.8 - (smithLevel - 1) * 0.9) * 0.95);
  const sweetHalfWidth = 9.5 + (smithLevel - 1) * 2.6;
  const sweetCenter = 78;
  const inTargetHeat = temp >= targetMin && temp <= targetMax;

  useEffect(() => {
    if (step === 'done') return;
    const id = window.setInterval(() => {
      const dt = 0.05;
      if (step === 'fire' || step === 'heat' || step === 'hammer') {
        const extra = step === 'fire' ? 0 : 0.45 * 0.95;
        setTemp((t) => Math.max(18, t - (heatDecayPerSec + extra) * dt));
      }
      if (step === 'heat') {
        const t = tempRef.current;
        const rate = t >= targetMin ? 30 : t >= 52 ? 15 : 6;
        setHeatProgress((p) => Math.min(100, p + rate * dt));
      }
      if (step === 'hammer') {
        setRingPos((r) => {
          const speed = Math.max(52, 70 - (smithLevel - 1) * 3.5);
          const next = r + speed * dt;
          return next > 106 ? 0 : next;
        });
      }
      setSparks((prev) =>
        prev
          .map((s) => ({
            ...s,
            x: s.x + s.vx * dt,
            y: s.y + s.vy * dt,
            vy: s.vy + 140 * dt,
            life: s.life - dt * 2.2,
          }))
          .filter((s) => s.life > 0),
      );
    }, 50);
    return () => window.clearInterval(id);
  }, [step, heatDecayPerSec, smithLevel]);

  const spawnSparks = useCallback((count: number, color = '#ffd166') => {
    const batch: Spark[] = [];
    for (let i = 0; i < count; i++) {
      const angle = -Math.PI * 0.15 - Math.random() * Math.PI * 0.7;
      const spd = 45 + Math.random() * 115;
      batch.push({
        id: sparkIdRef.current++,
        x: 50 + (Math.random() - 0.5) * 14,
        y: 44,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd,
        life: 0.7 + Math.random() * 0.45,
        color: i % 3 === 0 ? '#fff6cc' : color,
      });
    }
    setSparks((prev) => [...prev.slice(-28), ...batch]);
  }, []);

  const handleAddWood = () => {
    setWoodAdded((w) => w + 1);
    setTemp((t) => Math.min(99, t + 14));
    onPlayBellows();
    spawnSparks(6, '#ff8d3a');
  };

  const handlePumpBellows = () => {
    setTemp((t) => Math.min(100, t + 10.5));
    onPlayBellows();
    spawnSparks(5, '#ffb444');
  };

  const handleHammerStrike = useCallback(() => {
    if (step !== 'hammer' || strikesDone >= TOTAL_STRIKES || breakSubmittedRef.current) return;
    const dist = Math.abs(ringPos - sweetCenter);
    const hotBonus = tempRef.current >= targetMin ? 1 : 0.78;
    let pts = 0.42;
    let label = 'MISS';
    let result: StrikeResult = 'miss';
    let perfect = false;

    if (dist <= sweetHalfWidth * 0.62) {
      pts = 1.0 * hotBonus;
      label = 'PERFECT!';
      result = 'perfect';
      perfect = true;
    } else if (dist <= sweetHalfWidth * 1.2) {
      pts = 0.72 * hotBonus;
      label = 'GOOD';
      result = 'good';
    }

    onPlayAnvil(perfect);
    spawnSparks(perfect ? 16 : 6, perfect ? '#ffe066' : result === 'good' ? '#ff9b3d' : '#ef4444');
    setStrikeFeedback(label);
    setAnvilShake(true);
    window.setTimeout(() => setAnvilShake(false), 120);

    const nextDone = strikesDone + 1;
    const nextPerfect = perfectHits + (perfect ? 1 : 0);
    const nextSum = scoreSum + pts;
    const remaining = TOTAL_STRIKES - nextDone;

    setScoreSum(nextSum);
    setPerfectHits(nextPerfect);
    setStrikesDone(nextDone);
    setStrikeResults((prev) => [...prev, result]);
    setRingPos(0);

    // If mathematically impossible to reach 2 Perfect hits, shatter cleanly!
    if (nextPerfect + remaining < MIN_PERFECT_REQUIRED) {
      breakSubmittedRef.current = true;
      window.setTimeout(() => {
        const hammerScore = Math.max(0, Math.min(1, nextSum / TOTAL_STRIKES));
        onComplete('Crude', hammerScore, nextPerfect);
        setCrafted(null);
        setForgeFailed(true);
        setStep('done');
      }, 360);
      return;
    }

    if (nextDone >= TOTAL_STRIKES) {
      window.setTimeout(() => {
        setStep('quench');
        setStrikeFeedback('');
      }, 280);
    }
  }, [step, ringPos, sweetHalfWidth, onPlayAnvil, spawnSparks, strikesDone, perfectHits, scoreSum, onComplete]);

  const handleQuench = useCallback(() => {
    if (steamActive || step !== 'quench' || quenchSubmittedRef.current) return;
    quenchSubmittedRef.current = true;
    setSteamActive(true);
    onPlayQuench();

    const hammerScore = Math.max(0, Math.min(1, scoreSum / TOTAL_STRIKES));
    const quality: CraftedQuality =
      perfectHits >= TOTAL_STRIKES ? 'Masterwork' : perfectHits >= 3 ? 'Standard' : 'Crude';

    window.setTimeout(() => {
      const item = onComplete(quality, hammerScore, perfectHits);
      if (!item) {
        setCrafted(null);
        setForgeFailed(true);
      } else {
        setCrafted(item);
        setForgeFailed(false);
      }
      setStep('done');
    }, 640);
  }, [steamActive, step, onPlayQuench, scoreSum, perfectHits, onComplete]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        if (step === 'fire') {
          if (inTargetHeat) setStep('heat');
          else handlePumpBellows();
        } else if (step === 'heat') {
          if (heatProgress >= 100) setStep('hammer');
          else handlePumpBellows();
        } else if (step === 'hammer') {
          handleHammerStrike();
        } else if (step === 'quench') {
          handleQuench();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const stepIndex = step === 'fire' ? 1 : step === 'heat' ? 2 : step === 'hammer' ? 3 : 4;
  const barGlowColor = heatToMetalColor(step === 'heat' ? Math.max(temp * 0.4, heatProgress) : temp);

  return (
    <div className="space-y-4">
      {/* Clean Minimal Header */}
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-display text-lg font-bold text-amber-300 truncate">
              {blueprint.name}
            </h3>
            <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10.5px] font-semibold text-stone-300">
              {SMITH_RANK_NAMES[smithLevel] ?? `Lv.${smithLevel}`}
            </span>
            {exoticIngots > 0 && (
              <span className="px-2 py-0.5 rounded bg-teal-500/15 border border-teal-400/40 text-[10.5px] font-semibold text-teal-200">
                Sky-Iron Active
              </span>
            )}
          </div>
        </div>
        <button
          onClick={onCancel}
          className="p-2 rounded-md hover:bg-white/10 text-stone-400 hover:text-stone-100 cursor-pointer shrink-0"
          aria-label="Cancel forging"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Slim 4-Step Progress Bar */}
      <div className="grid grid-cols-4 gap-2 text-[11px] font-semibold text-center">
        {[
          [1, 'Fire'],
          [2, 'Heat'],
          [3, 'Hammer'],
          [4, 'Quench'],
        ].map(([num, label]) => (
          <div
            key={label}
            className={`py-1.5 rounded-md border transition-colors ${
              stepIndex === num
                ? 'border-amber-400 text-amber-200 bg-amber-500/15'
                : stepIndex > Number(num)
                  ? 'border-emerald-400/35 text-emerald-300 bg-emerald-500/10'
                  : 'border-white/10 text-stone-500 bg-white/[0.02]'
            }`}
          >
            {num}. {label}
          </div>
        ))}
      </div>

      {/* Compact Temperature Bar */}
      {step !== 'quench' && step !== 'done' && (
        <div className="px-3.5 py-2.5 rounded-lg border border-white/10 bg-stone-950/70">
          <div className="flex items-center justify-between text-xs mb-1.5 tabular-nums">
            <span className="flex items-center gap-1.5 font-semibold text-stone-200">
              <Flame className={`w-3.5 h-3.5 ${inTargetHeat ? 'text-amber-300' : 'text-orange-400'}`} />
              {temp < 42 ? 'Cold' : temp < 72 ? 'Warming' : temp <= 94 ? 'White-Hot Ready' : 'Blazing'}
            </span>
            <span className={inTargetHeat ? 'text-amber-300 font-bold' : 'text-stone-400'}>
              {Math.round(temp * 12)}°C
            </span>
          </div>
          <div className="relative h-2.5 rounded-full bg-stone-900 overflow-hidden border border-white/10">
            <div
              className={`absolute top-0 bottom-0 border-x border-amber-200/80 ${inTargetHeat ? 'opacity-90' : 'opacity-40'}`}
              style={{
                left: `${targetMin}%`,
                width: `${targetMax - targetMin}%`,
                backgroundColor: 'rgba(255, 224, 130, 0.28)',
              }}
            />
            <div
              className="h-full transition-all duration-100"
              style={{
                width: `${temp}%`,
                background:
                  temp >= targetMin
                    ? 'linear-gradient(90deg, #e85d04, #ffb703, #fff3b0)'
                    : 'linear-gradient(90deg, #5c2a1b, #d94e1f)',
              }}
            />
          </div>
        </div>
      )}

      {/* Spacious Interactive Forge Stage */}
      <div
        className={`relative rounded-xl border border-white/15 overflow-hidden flex flex-col items-center justify-center min-h-[250px] sm:min-h-[270px] p-5 select-none ${
          anvilShake ? 'translate-y-1' : ''
        }`}
        style={{ backgroundColor: '#131110', transition: 'transform 60ms ease' }}
        onClick={step === 'hammer' ? handleHammerStrike : step === 'quench' ? handleQuench : undefined}
      >
        {sparks.map((s) => (
          <div
            key={s.id}
            className="pointer-events-none absolute w-1.5 h-1.5 rounded-full"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              backgroundColor: s.color,
              opacity: Math.max(0, s.life),
            }}
          />
        ))}

        {/* STEP 1: FIRE */}
        {step === 'fire' && (
          <div className="flex flex-col items-center gap-4 w-full">
            <svg width="160" height="106" viewBox="0 0 160 106" aria-hidden="true">
              <rect x="18" y="70" width="124" height="30" rx="6" fill="#464341" stroke="#6c6864" strokeWidth="2" />
              <rect x="34" y="64" width="92" height="14" rx="4" fill="#2c1d18" />
              <ellipse cx="80" cy="69" rx="40" ry="9" fill={temp > 60 ? '#ff6d1f' : '#8a2b12'} opacity="0.9" />
              <g transform={`translate(80, 68) scale(${0.55 + temp / 120})`}>
                <path
                  d="M-24 0 C-26 -24, -8 -44, 0 -58 C12 -42, 26 -24, 24 0 Z"
                  fill={temp >= targetMin ? '#ff8811' : '#d9480f'}
                  opacity="0.92"
                />
                <path
                  d="M-14 0 C-14 -16, -4 -30, 0 -42 C6 -30, 14 -16, 14 0 Z"
                  fill={temp >= targetMin ? '#fff3a8' : '#ffb703'}
                />
              </g>
            </svg>
            <div className="flex flex-wrap justify-center gap-2.5">
              <button
                onClick={handleAddWood}
                className="px-4 py-2.5 rounded-lg bg-amber-900/75 hover:bg-amber-800 border border-amber-500/40 text-amber-100 text-xs font-semibold cursor-pointer active:scale-95"
              >
                Add Wood {woodAdded > 0 ? `(${woodAdded})` : ''}
              </button>
              <button
                onClick={handlePumpBellows}
                className="flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-orange-500 hover:bg-orange-400 text-stone-950 text-xs font-bold cursor-pointer active:scale-95"
              >
                <Wind className="w-4 h-4" />
                Pump Bellows
              </button>
            </div>
            <button
              onClick={() => setStep('heat')}
              disabled={!inTargetHeat && temp < targetMin}
              className={`px-6 py-2 rounded-lg text-xs font-bold cursor-pointer ${
                temp >= targetMin
                  ? 'bg-amber-400 hover:bg-amber-300 text-stone-950'
                  : 'bg-white/5 text-stone-500 cursor-not-allowed'
              }`}
            >
              {temp >= targetMin ? 'Heat Metal →' : 'Reach White-Hot Zone'}
            </button>
          </div>
        )}

        {/* STEP 2: HEAT */}
        {step === 'heat' && (
          <div className="flex flex-col items-center gap-4 w-full">
            <svg width="180" height="104" viewBox="0 0 180 104" aria-hidden="true">
              <rect x="20" y="66" width="140" height="32" rx="6" fill="#464341" stroke="#6c6864" strokeWidth="2" />
              <ellipse cx="90" cy="66" rx="52" ry="12" fill="#e85d04" opacity="0.55" />
              <rect
                x="44"
                y="46"
                width="92"
                height="20"
                rx="4"
                fill={barGlowColor}
                stroke={heatProgress > 75 ? '#fff8d4' : '#32363b'}
                strokeWidth="2.5"
              />
              <rect x="130" y="51" width="38" height="9" rx="2" fill="#3a332d" />
            </svg>
            <div className="w-full max-w-xs">
              <div className="flex justify-between text-xs text-stone-300 mb-1.5 tabular-nums">
                <span>Heating Billet</span>
                <span>{Math.round(heatProgress)}%</span>
              </div>
              <div className="h-2.5 rounded-full bg-stone-900 overflow-hidden border border-white/10">
                <div
                  className="h-full transition-all duration-100"
                  style={{
                    width: `${heatProgress}%`,
                    background: 'linear-gradient(90deg, #6c757d, #e85d04, #fff3b0)',
                  }}
                />
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-2.5">
              <button
                onClick={handlePumpBellows}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-orange-400/50 text-orange-200 hover:bg-orange-500/20 text-xs font-semibold cursor-pointer active:scale-95"
              >
                <Wind className="w-3.5 h-3.5" />
                Stoke Fire
              </button>
              <button
                onClick={() => setStep('hammer')}
                disabled={heatProgress < 100}
                className={`px-6 py-2 rounded-lg text-xs font-bold cursor-pointer ${
                  heatProgress >= 100
                    ? 'bg-amber-400 hover:bg-amber-300 text-stone-950'
                    : 'bg-white/5 text-stone-500 cursor-not-allowed'
                }`}
              >
                {heatProgress >= 100 ? 'Strike Anvil →' : 'Glowing...'}
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: HAMMER */}
        {step === 'hammer' && (
          <div className="flex flex-col items-center gap-3.5 w-full">
            {/* 5 Strike Result Pips */}
            <div className="flex items-center gap-2">
              {Array.from({ length: TOTAL_STRIKES }).map((_, idx) => {
                const res = strikeResults[idx];
                return (
                  <div
                    key={idx}
                    className={`w-7 h-7 rounded-md border flex items-center justify-center text-xs font-bold ${
                      res === 'perfect'
                        ? 'border-amber-300 bg-amber-400/25 text-amber-200'
                        : res === 'good'
                          ? 'border-orange-400/50 bg-orange-500/15 text-orange-200'
                          : res === 'miss'
                            ? 'border-rose-400/60 bg-rose-500/20 text-rose-300'
                            : 'border-white/15 bg-white/[0.03] text-stone-600'
                    }`}
                  >
                    {res === 'perfect' ? '★' : res === 'good' ? '●' : res === 'miss' ? '✕' : idx + 1}
                  </div>
                );
              })}
            </div>

            <div className="text-[11px] font-semibold tabular-nums text-stone-300">
              Perfect: <span className={perfectHits >= MIN_PERFECT_REQUIRED ? 'text-amber-300' : 'text-rose-300'}>{perfectHits}/{TOTAL_STRIKES}</span>
              <span className="text-stone-500 mx-2">·</span>
              <span>Min {MIN_PERFECT_REQUIRED} or breaks</span>
              <span className="text-stone-500 mx-2">·</span>
              <span className="text-amber-200/90">5/5 = Max DMG &amp; Gold</span>
            </div>

            {/* Timing Gauge */}
            <div className="relative flex items-center justify-center w-full max-w-sm h-9">
              <div className="w-full h-3.5 rounded-full bg-stone-800 border border-white/15 relative overflow-hidden">
                {/* Outer Good zone */}
                <div
                  className="absolute top-0 bottom-0 bg-orange-400/25"
                  style={{
                    left: `${Math.max(0, sweetCenter - sweetHalfWidth * 1.2)}%`,
                    width: `${sweetHalfWidth * 2.4}%`,
                  }}
                />
                {/* Inner Perfect gold zone */}
                <div
                  className="absolute top-0 bottom-0 bg-amber-300/60 border-x-2 border-amber-200"
                  style={{
                    left: `${Math.max(0, sweetCenter - sweetHalfWidth * 0.62)}%`,
                    width: `${sweetHalfWidth * 1.24}%`,
                  }}
                />
                {/* Moving hammer needle */}
                <div
                  className="absolute top-0 bottom-0 w-2.5 rounded bg-white shadow"
                  style={{ left: `${Math.min(97, ringPos)}%`, transform: 'translateX(-50%)' }}
                />
              </div>
            </div>

            <svg width="190" height="86" viewBox="0 0 190 92" aria-hidden="true">
              <rect x="64" y="60" width="62" height="30" rx="4" fill="#4f3620" />
              <path d="M52 44 L138 44 L158 50 L132 58 L126 62 L64 62 L58 54 Z" fill="#6f7883" stroke="#9aa4b0" strokeWidth="1.5" />
              <rect
                x="66"
                y="34"
                width={52 + strikesDone * 5}
                height={Math.max(7, 13 - strikesDone)}
                rx="3"
                fill={heatToMetalColor(Math.max(66, temp))}
              />
            </svg>

            <div className="h-5 text-xs font-bold tracking-wide">
              <span
                className={
                  strikeFeedback === 'PERFECT!'
                    ? 'text-amber-300'
                    : strikeFeedback === 'GOOD'
                      ? 'text-orange-300'
                      : strikeFeedback === 'MISS'
                        ? 'text-rose-400'
                        : 'text-stone-400'
                }
              >
                {strikeFeedback || 'Tap or press Space inside gold zone'}
              </span>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handleHammerStrike();
              }}
              className="flex items-center gap-2 px-7 py-2.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-sm cursor-pointer active:scale-95 shadow-lg"
            >
              <Hammer className="w-4 h-4" />
              Strike Anvil
            </button>
          </div>
        )}

        {/* STEP 4: QUENCH */}
        {step === 'quench' && (
          <div className="flex flex-col items-center gap-4">
            <div className="text-xs font-semibold text-stone-300 tabular-nums">
              Anvil Result: <strong className={perfectHits === TOTAL_STRIKES ? 'text-amber-300' : 'text-stone-100'}>{perfectHits}/{TOTAL_STRIKES} Perfect</strong>
              {perfectHits === TOTAL_STRIKES ? ' · Flawless Peak Bonus!' : ' · Below max DMG & Gold'}
            </div>
            <div className="relative flex flex-col items-center">
              {steamActive && (
                <div className="absolute -top-6 flex gap-2 text-stone-100/90 text-xs font-bold tracking-wider">
                  <Sparkles className="w-4 h-4 text-sky-200" />
                  HSSSSSS!
                </div>
              )}
              <svg width="150" height="110" viewBox="0 0 150 110" aria-hidden="true">
                <path d="M40 50 L110 50 L104 102 L46 102 Z" fill="#6b4a2b" stroke="#47301b" strokeWidth="2" />
                <ellipse cx="75" cy="50" rx="35" ry="9" fill="#3a89b8" stroke="#8ecae6" strokeWidth="1.5" />
                <rect x="42" y="68" width="66" height="5" fill="#464d55" />
                <rect x="44" y="88" width="62" height="5" fill="#464d55" />
                <rect
                  x="71"
                  y={steamActive ? 26 : 4}
                  width="8"
                  height="42"
                  rx="2"
                  fill={steamActive ? '#bcc6d2' : '#ff9f2e'}
                  style={{ transition: 'all 320ms ease-in' }}
                />
              </svg>
            </div>
            <button
              onClick={handleQuench}
              disabled={steamActive}
              className="flex items-center gap-1.5 px-7 py-2.5 rounded-lg bg-sky-400 hover:bg-sky-300 text-stone-950 font-bold text-sm cursor-pointer active:scale-95 shadow-lg"
            >
              <Droplets className="w-4 h-4" />
              {steamActive ? 'Cooling Steel...' : 'Plunge to Quench'}
            </button>
          </div>
        )}

        {/* DONE: BROKEN */}
        {step === 'done' && forgeFailed && !crafted && (
          <div className="flex flex-col items-center text-center gap-3 w-full max-w-sm">
            <span className="px-3 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider border border-rose-400/55 bg-rose-500/20 text-rose-200">
              Weapon Broke
            </span>
            <div className="font-display text-2xl font-bold text-rose-300">
              Shattered on the Anvil
            </div>
            <p className="text-xs text-stone-300 leading-relaxed">
              Only <strong className="text-rose-200">{perfectHits}/{TOTAL_STRIKES}</strong> Perfect strikes. You need at least <strong className="text-amber-300">{MIN_PERFECT_REQUIRED} Perfect hits</strong> to keep the blade intact. Materials were lost (0 XP).
            </p>
            <button
              type="button"
              onClick={onCancel}
              className="px-6 py-2.5 rounded-lg bg-white/15 hover:bg-white/25 text-stone-100 text-xs font-bold cursor-pointer mt-1"
            >
              Back to Forge
            </button>
          </div>
        )}

        {/* DONE: SUCCESS */}
        {step === 'done' && crafted && (() => {
          const rarity = crafted.rarity ?? 'Common';
          const rDef = WEAPON_RARITY_DEFS[rarity];
          const isFlawless = perfectHits >= TOTAL_STRIKES;
          return (
            <div className="flex flex-col items-center text-center gap-3 w-full max-w-sm">
              <div className="flex items-center gap-2">
                <span className={`px-2.5 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider border ${rDef.badgeClass}`}>
                  {rDef.label}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded text-[11px] font-bold border ${
                    isFlawless
                      ? 'border-amber-300/60 bg-amber-400/20 text-amber-200'
                      : 'border-white/15 bg-white/5 text-stone-300'
                  }`}
                >
                  {perfectHits}/{TOTAL_STRIKES} Perfect{isFlawless ? ' · Max!' : ''}
                </span>
              </div>
              <div
                className="font-display text-2xl font-bold"
                style={{
                  color: rDef.color,
                  textShadow: rarity === 'Mythical' ? '0 0 18px rgba(213, 0, 249, 0.55)' : undefined,
                }}
              >
                {crafted.name}
              </div>
              <div className="text-xs text-stone-300 tabular-nums">
                <strong className="text-stone-100">{crafted.damage} DMG</strong> · Dur {crafted.durability ?? rDef.durability} · Value <strong className="text-amber-300">{crafted.sellValue.toLocaleString()}g</strong>
              </div>
              {!isFlawless && (
                <div className="text-[11px] text-amber-200/85">
                  Hit all 5/5 Perfect next time for maximum damage &amp; gold value.
                </div>
              )}
              <div className="flex flex-wrap justify-center gap-2 pt-1">
                <button
                  onClick={() => {
                    onEquip(crafted.id);
                    onCancel();
                  }}
                  className="px-4 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-bold cursor-pointer"
                >
                  Equip
                </button>
                <button
                  onClick={() => {
                    onGiveCrew(crafted.id);
                    onCancel();
                  }}
                  className="px-4 py-2 rounded-lg bg-sky-400 hover:bg-sky-300 text-stone-950 text-xs font-bold cursor-pointer"
                >
                  Arm Crew
                </button>
                <button
                  onClick={() => {
                    onSell(crafted.id);
                    onCancel();
                  }}
                  className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-stone-950 text-xs font-bold cursor-pointer tabular-nums"
                >
                  Sell · {crafted.sellValue.toLocaleString()}g
                </button>
              </div>
            </div>
          );
        })()}
      </div>
    </div>
  );
}
