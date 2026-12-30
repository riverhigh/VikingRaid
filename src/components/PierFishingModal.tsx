import React, { useEffect, useRef, useState } from 'react';
import { Anchor, Fish, X } from 'lucide-react';
import { FISH_DEFS, type FishSpecies } from '../game/types';

interface PierFishingModalProps {
  rodUses: number;
  maxRodUses: number;
  onCatch: () => FishSpecies | null;
  onClose: () => void;
}

type Phase = 'ready' | 'waiting' | 'bite' | 'reeling' | 'caught' | 'lost';

export const PierFishingModal: React.FC<PierFishingModalProps> = ({ rodUses, maxRodUses, onCatch, onClose }) => {
  const [phase, setPhase] = useState<Phase>('ready');
  const [markerPos, setMarkerPos] = useState(50);
  const [zoneCenter, setZoneCenter] = useState(50);
  const [progress, setProgress] = useState(25);
  const [caughtSpecies, setCaughtSpecies] = useState<FishSpecies | null>(null);
  const [holdingReel, setHoldingReel] = useState(false);

  const markerRef = useRef(50);
  const markerDirRef = useRef(1);
  const zoneRef = useRef(50);
  const zoneDirRef = useRef(-1);
  const progressRef = useRef(25);
  const holdingRef = useRef(false);
  const waitTimerRef = useRef<number | null>(null);

  useEffect(() => {
    holdingRef.current = holdingReel;
  }, [holdingReel]);

  useEffect(() => {
    return () => {
      if (waitTimerRef.current !== null) window.clearTimeout(waitTimerRef.current);
    };
  }, []);

  // Bite timer during 'waiting' phase
  useEffect(() => {
    if (phase !== 'waiting') return;
    const delay = 1400 + Math.random() * 2000;
    waitTimerRef.current = window.setTimeout(() => {
      setPhase('bite');
      waitTimerRef.current = window.setTimeout(() => {
        setPhase((prev) => (prev === 'bite' ? 'ready' : prev));
      }, 2800);
    }, delay);
    return () => {
      if (waitTimerRef.current !== null) window.clearTimeout(waitTimerRef.current);
    };
  }, [phase]);

  // Smooth reeling timing-bar animation
  useEffect(() => {
    if (phase !== 'reeling') return;
    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      // Oscillate target zone gently
      zoneRef.current += zoneDirRef.current * dt * 22;
      if (zoneRef.current < 22) {
        zoneRef.current = 22;
        zoneDirRef.current = 1;
      } else if (zoneRef.current > 78) {
        zoneRef.current = 78;
        zoneDirRef.current = -1;
      }

      // Holding reel pulls marker right/up slightly faster; releasing drops left
      if (holdingRef.current) {
        markerRef.current += dt * 78;
      } else {
        markerRef.current -= dt * 58;
      }
      // Slight fish struggle bounce
      markerRef.current += Math.sin(now * 0.008) * dt * 24 * markerDirRef.current;
      if (markerRef.current < 4) markerRef.current = 4;
      if (markerRef.current > 96) markerRef.current = 96;

      const dist = Math.abs(markerRef.current - zoneRef.current);
      const inZone = dist <= 16;

      progressRef.current += (inZone ? 34 : -22) * dt;
      if (progressRef.current < 0) progressRef.current = 0;

      setMarkerPos(markerRef.current);
      setZoneCenter(zoneRef.current);
      setProgress(progressRef.current);

      if (progressRef.current <= 10) {
        holdingRef.current = false;
        setHoldingReel(false);
        setCaughtSpecies(null);
        setPhase('lost');
        return;
      }

      if (progressRef.current >= 100) {
        holdingRef.current = false;
        setHoldingReel(false);
        const caught = onCatch();
        setCaughtSpecies(caught);
        setPhase('caught');
        return;
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase, onCatch]);

  // Keyboard Space support
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        if ((phase === 'ready' || phase === 'lost') && rodUses > 0) startCast();
        else if (phase === 'bite') startReel();
        else if (phase === 'reeling') setHoldingReel(true);
      }
    };
    const up = (e: KeyboardEvent) => {
      if (e.code === 'Space') setHoldingReel(false);
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, [phase, rodUses]);

  const startCast = () => {
    if (rodUses <= 0) return;
    setCaughtSpecies(null);
    setPhase('waiting');
  };

  const startReel = () => {
    if (waitTimerRef.current !== null) window.clearTimeout(waitTimerRef.current);
    markerRef.current = 50;
    zoneRef.current = 50;
    progressRef.current = 28;
    markerDirRef.current = Math.random() < 0.5 ? 1 : -1;
    setMarkerPos(50);
    setZoneCenter(50);
    setProgress(28);
    setPhase('reeling');
  };

  const inZone = Math.abs(markerPos - zoneCenter) <= 16;

  return (
    <div className="fixed inset-x-0 bottom-20 z-40 flex justify-center px-3 pointer-events-none">
      <div className="pointer-events-auto w-full max-w-md max-h-[92dvh] overflow-y-auto viking-scroll rounded-xl border border-sky-400/50 bg-stone-950/95 p-3.5 text-stone-100 shadow-2xl">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Fish className="h-4 w-4 text-sky-400" />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-['Cinzel'] text-sm font-bold text-sky-200">Harbor Pier Fishing</h3>
                <span
                  className={`text-[10px] font-semibold tabular-nums ${
                    rodUses <= 0 ? 'text-rose-400' : rodUses <= 4 ? 'text-amber-300' : 'text-teal-300'
                  }`}
                >
                  Rod {rodUses}/{maxRodUses}
                </span>
              </div>
              <p className="text-[10px] text-stone-400">
                Common fish: Perch, Trout &amp; Salmon · Rare fish live in deep ocean
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg border border-stone-700 bg-stone-800 p-1 text-stone-300 hover:border-sky-400"
            aria-label="Stop fishing"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {phase === 'ready' && (
          <div className="flex flex-col items-center gap-2 py-2">
            <p className="text-xs text-stone-300">Cast your line off the timber pier.</p>
            <button
              onClick={startCast}
              className="flex items-center gap-1.5 rounded-lg bg-sky-600 px-5 py-2.5 text-xs font-bold text-stone-950 transition hover:bg-sky-500 active:scale-95"
            >
              <Anchor className="h-3.5 w-3.5" /> Cast Line
            </button>
          </div>
        )}

        {phase === 'waiting' && (
          <div className="flex flex-col items-center gap-2 py-3">
            <div className="h-3 w-3 animate-bounce rounded-full bg-rose-500 ring-4 ring-sky-400/40" />
            <p className="text-xs font-medium text-sky-200">Bobber floating... wait for a bite</p>
          </div>
        )}

        {phase === 'bite' && (
          <div className="flex flex-col items-center gap-2 py-2">
            <p className="animate-pulse text-sm font-bold text-amber-300">SPLASH! Bite on the hook!</p>
            <button
              onClick={startReel}
              className="rounded-lg bg-amber-500 px-6 py-2.5 text-xs font-extrabold text-stone-950 shadow-lg transition hover:bg-amber-400 active:scale-95"
            >
              Hook Fish!
            </button>
          </div>
        )}

        {phase === 'reeling' && (
          <div className="space-y-3">
            <div className="text-center text-[11px] font-medium text-stone-300">
              Hold <span className="text-sky-300">Reel</span> (or Space) to keep the hook inside the green zone
            </div>

            {/* Timing bar */}
            <div className="relative h-8 w-full overflow-hidden rounded-lg border border-stone-700 bg-stone-900">
              <div
                className="absolute inset-y-0 rounded-md border border-emerald-400/80 bg-emerald-500/30 transition-none"
                style={{
                  left: `${Math.max(0, zoneCenter - 16)}%`,
                  width: '32%',
                }}
              />
              <div
                className={`absolute inset-y-1 w-2.5 -translate-x-1/2 rounded-sm shadow ${
                  inZone ? 'bg-emerald-300' : 'bg-rose-400'
                }`}
                style={{ left: `${markerPos}%` }}
              />
            </div>

            {/* Catch progress bar */}
            <div>
              <div className="mb-1 flex justify-between text-[10px] text-stone-400">
                <span>Catch Progress</span>
                <span className={`font-semibold ${progress <= 18 ? 'text-rose-400 animate-pulse' : 'text-emerald-300'}`}>
                  {Math.round(progress)}% {progress <= 18 ? '· Danger!' : ''}
                </span>
              </div>
              <div className="relative h-2 overflow-hidden rounded-full bg-stone-800">
                <div className="absolute inset-y-0 left-0 w-[10%] bg-rose-500/40 border-r border-rose-400" />
                <div
                  className={`h-full transition-all duration-75 ${progress <= 18 ? 'bg-rose-500' : 'bg-gradient-to-r from-sky-500 to-emerald-400'}`}
                  style={{ width: `${Math.min(100, progress)}%` }}
                />
              </div>
            </div>

            <button
              onPointerDown={() => setHoldingReel(true)}
              onPointerUp={() => setHoldingReel(false)}
              onPointerLeave={() => setHoldingReel(false)}
              onPointerCancel={() => setHoldingReel(false)}
              className={`w-full select-none rounded-lg py-3 text-sm font-extrabold tracking-wide transition ${
                holdingReel
                  ? 'bg-emerald-500 text-stone-950 scale-[0.99]'
                  : 'bg-sky-600 text-stone-950 hover:bg-sky-500'
              }`}
            >
              {holdingReel ? 'Reeling In...' : 'Hold to Reel'}
            </button>
          </div>
        )}

        {phase === 'caught' && (
          <div className="flex flex-col items-center gap-2 py-2 text-center">
            <p className="text-sm font-bold text-amber-300">
              {caughtSpecies
                ? `Caught a ${FISH_DEFS[caughtSpecies].name}!`
                : 'Bag full — sell or store fish first.'}
            </p>
            {rodUses <= 0 && (
              <p className="text-xs font-semibold text-rose-300">
                Your fishing rod snapped after {maxRodUses} uses! Buy a new one at Astrid&apos;s Market.
              </p>
            )}
            <div className="flex gap-2">
              {rodUses > 0 && (
                <button
                  onClick={startCast}
                  className="rounded-lg bg-sky-600 px-4 py-2 text-xs font-bold text-stone-950 hover:bg-sky-500"
                >
                  Cast Again ({rodUses}/{maxRodUses})
                </button>
              )}
              <button
                onClick={onClose}
                className="rounded-lg border border-stone-700 bg-stone-800 px-4 py-2 text-xs font-semibold text-stone-200 hover:bg-stone-700"
              >
                Done
              </button>
            </div>
          </div>
        )}

        {phase === 'lost' && (
          <div className="flex flex-col items-center gap-2 py-2 text-center">
            <p className="text-sm font-bold text-rose-400">The fish snapped loose and got away!</p>
            <p className="text-[11px] text-stone-400">
              Reel progress dropped to 10% or below — keep the hook inside the green zone!
            </p>
            <div className="flex gap-2 mt-1">
              {rodUses > 0 && (
                <button
                  onClick={startCast}
                  className="rounded-lg bg-sky-600 px-4 py-2 text-xs font-bold text-stone-950 hover:bg-sky-500"
                >
                  Cast Again ({rodUses}/{maxRodUses})
                </button>
              )}
              <button
                onClick={onClose}
                className="rounded-lg border border-stone-700 bg-stone-800 px-4 py-2 text-xs font-semibold text-stone-200 hover:bg-stone-700"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
