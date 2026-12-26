import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Axe, Flame, Hammer, Hand, Sparkles, Swords } from 'lucide-react';
import { NORSE_RITUAL_DEFS, NorseRitualId, WeaponId, WEAPONS } from '../game/types';

export interface RadialWeaponDialProps {
  weapon: WeaponId;
  unlockedWeapons: WeaponId[];
  extraWeaponTypes?: WeaponId[];
  craftedBadge?: { label: string; damage: number; badgeClass: string } | null;
  onSelect: (w: WeaponId) => void;
  magicUnlocked?: boolean;
  focus?: number;
  maxFocus?: number;
  onCastSpell?: (id: NorseRitualId) => void;
  onOpenCraft?: () => void;
  torchState?: { unlit: number; lit: number; holding: 'none' | 'lit' | 'unlit'; litTimer: number };
  onToggleTorch?: () => void;
  disabled?: boolean;
}

const SPELL_ORDER: { id: NorseRitualId; label: string }[] = [
  { id: 'seidr', label: 'Seiðr' },
  { id: 'galdr', label: 'Galdr' },
  { id: 'rune_ward', label: 'Ward' },
];

const WEAPON_ORDER: WeaponId[] = ['sword', 'spear', 'bow', 'axe', 'unarmed'];

function WeaponGlyph({ id, className }: { id: WeaponId; className?: string }) {
  if (id === 'sword') return <Swords className={className} />;
  if (id === 'axe') return <Axe className={className} />;
  if (id === 'unarmed') return <Hand className={className} />;
  if (id === 'spear') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
      >
        <line x1="4" y1="20" x2="17" y2="7" />
        <polygon points="20 4 14.5 6 18 9.5" fill="currentColor" stroke="none" />
        <line x1="13" y1="9" x2="15" y2="11" strokeWidth="1.6" />
      </svg>
    );
  }
  // bow
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M10 4c6.5 2.5 6.5 13.5 0 16" />
      <line x1="10" y1="4" x2="10" y2="20" strokeWidth="1.25" opacity="0.7" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <polyline points="17 9 20 12 17 15" />
    </svg>
  );
}

function getArcOffset(index: number, total: number, radius: number): { x: number; y: number } {
  if (total <= 1) return { x: 0, y: -radius };
  // Fan cleanly through upper-left quadrant so nothing clips off the bottom-right viewport edge.
  const startDeg = 92;
  const endDeg = total === 2 ? 150 : total === 3 ? 174 : total === 4 ? 184 : 192;
  const t = index / (total - 1);
  const deg = startDeg + (endDeg - startDeg) * t;
  const rad = (deg * Math.PI) / 180;
  return {
    x: Math.round(Math.cos(rad) * radius),
    y: Math.round(-Math.sin(rad) * radius),
  };
}

export function RadialWeaponDial({
  weapon,
  unlockedWeapons,
  extraWeaponTypes,
  craftedBadge,
  onSelect,
  magicUnlocked = false,
  focus = 0,
  maxFocus = 100,
  onCastSpell,
  onOpenCraft,
  torchState,
  onToggleTorch,
  disabled = false,
}: RadialWeaponDialProps) {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<WeaponId | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const pressStartRef = useRef<{ x: number; y: number; time: number; wasOpen: boolean } | null>(null);
  const didDragRef = useRef(false);

  const items = WEAPON_ORDER.filter((w) => {
    if (w === 'unarmed') return true;
    return unlockedWeapons.includes(w) || Boolean(extraWeaponTypes?.includes(w));
  });

  const radius = items.length >= 5 ? 88 : items.length === 4 ? 82 : 74;

  const findClosestOption = useCallback(
    (clientX: number, clientY: number): WeaponId | null => {
      const btn = triggerRef.current;
      if (!btn) return null;
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = clientX - cx;
      const dy = clientY - cy;
      if (Math.hypot(dx, dy) < 28) return null;

      let best: WeaponId | null = null;
      let bestDist = Infinity;
      items.forEach((id, idx) => {
        const off = getArcOffset(idx, items.length, radius);
        const d = Math.hypot(dx - off.x, dy - off.y);
        if (d < bestDist && d < 56) {
          bestDist = d;
          best = id;
        }
      });
      return best;
    },
    [items, radius],
  );

  // Close when clicking outside in tap-open mode
  useEffect(() => {
    if (!open) return;
    const onOutside = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
        setHovered(null);
      }
    };
    window.addEventListener('pointerdown', onOutside);
    return () => window.removeEventListener('pointerdown', onOutside);
  }, [open]);

  const handleTriggerPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (disabled) return;
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    didDragRef.current = false;
    pressStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      time: performance.now(),
      wasOpen: open,
    };
    if (!open) {
      setOpen(true);
    }
  };

  const handleTriggerPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const start = pressStartRef.current;
    if (!start || disabled) return;
    if (Math.hypot(e.clientX - start.x, e.clientY - start.y) > 14) {
      didDragRef.current = true;
    }
    if (didDragRef.current) {
      setHovered(findClosestOption(e.clientX, e.clientY));
    }
  };

  const handleTriggerPointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    const start = pressStartRef.current;
    pressStartRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (!start || disabled) return;
    e.stopPropagation();

    const elapsed = performance.now() - start.time;
    if (didDragRef.current) {
      const target = findClosestOption(e.clientX, e.clientY);
      if (target) {
        onSelect(target);
      }
      setOpen(false);
      setHovered(null);
      return;
    }

    // Pure tap: if it was already open, close it; if it was closed, keep it open for tap selection.
    if (start.wasOpen) {
      setOpen(false);
      setHovered(null);
    } else if (elapsed > 380) {
      // Long press without moving much closes cleanly
      setOpen(false);
      setHovered(null);
    }
  };

  const handleTriggerPointerCancel = () => {
    pressStartRef.current = null;
    didDragRef.current = false;
    setHovered(null);
  };

  const activeLabel = hovered
    ? WEAPONS[hovered].shortName
    : open
      ? WEAPONS[weapon].shortName
      : null;

  return (
    <div ref={containerRef} className="relative flex items-center justify-center select-none touch-none">
      {/* Subtle equipped rarity indicator badge when dial is closed */}
      {!open && craftedBadge && (
        <div
          className={`pointer-events-none absolute -top-6 right-0 px-1.5 py-0.5 rounded border text-[9px] font-bold uppercase tracking-wide whitespace-nowrap ${craftedBadge.badgeClass}`}
        >
          {craftedBadge.label} · {craftedBadge.damage}
        </div>
      )}

      {/* Radial backdrop arc & options */}
      {open && (
        <>
          <div
            className="pointer-events-none absolute rounded-full border border-amber-300/20"
            style={{
              width: `${radius * 2}px`,
              height: `${radius * 2}px`,
              backgroundColor: 'rgba(10, 14, 20, 0.28)',
              clipPath: 'polygon(0% 0%, 60% 0%, 60% 60%, 0% 60%)',
            }}
          />

          {activeLabel && (
            <div
              className="pointer-events-none absolute -top-11 right-1 px-2 py-0.5 rounded border border-amber-400/40 text-[10px] font-bold text-amber-200 whitespace-nowrap shadow-lg"
              style={{ backgroundColor: 'rgba(12, 16, 22, 0.94)' }}
            >
              {activeLabel}
            </div>
          )}

          {(onToggleTorch || onOpenCraft) && (
            <div
              className="absolute z-30 flex items-center gap-1.5"
              style={{ transform: 'translate(-118px, -48px)' }}
              onPointerDown={(e) => e.stopPropagation()}
            >
              {onToggleTorch && (() => {
                const totalTorches = (torchState?.lit ?? 0) + (torchState?.unlit ?? 0);
                const isLit = torchState?.holding === 'lit';
                const isHolding = torchState && torchState.holding !== 'none';
                const label = isLit
                  ? `${torchState?.litTimer ?? 0}s`
                  : totalTorches > 0
                    ? `×${totalTorches}`
                    : 'None';
                return (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleTorch();
                      setOpen(false);
                      setHovered(null);
                    }}
                    title="Toggle Fire Torch"
                    className={`flex flex-col items-center justify-center w-[46px] h-[46px] rounded-full border shadow-xl transition-transform active:scale-95 cursor-pointer ${
                      isLit
                        ? 'bg-orange-500 text-stone-950 border-amber-200 shadow-orange-500/40'
                        : isHolding
                          ? 'bg-amber-600/80 text-stone-100 border-amber-300'
                          : 'text-orange-200 border-orange-400/50 hover:border-orange-300'
                    }`}
                    style={isLit || isHolding ? undefined : { backgroundColor: 'rgba(18, 12, 10, 0.94)' }}
                  >
                    <Flame className={`w-4 h-4 shrink-0 ${isLit ? 'text-stone-950 animate-pulse' : 'text-orange-400'}`} />
                    <span className="text-[7.5px] font-bold leading-none mt-0.5 tabular-nums">{label}</span>
                  </button>
                );
              })()}
              {onOpenCraft && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenCraft();
                    setOpen(false);
                    setHovered(null);
                  }}
                  title="Open Craft / Merge"
                  className="flex flex-col items-center justify-center w-[46px] h-[46px] rounded-full border border-amber-400/55 text-amber-200 hover:border-amber-200 shadow-xl transition-transform active:scale-95 cursor-pointer"
                  style={{ backgroundColor: 'rgba(18, 16, 12, 0.94)' }}
                >
                  <Hammer className="w-4 h-4 shrink-0 text-amber-300" />
                  <span className="text-[7.5px] font-bold leading-none mt-0.5">Craft</span>
                </button>
              )}
            </div>
          )}

          {items.map((wId, idx) => {
            const off = getArcOffset(idx, items.length, radius);
            const isEquipped = weapon === wId;
            const isHighlighted = hovered === wId;
            const label = wId === 'unarmed' ? 'Hand' : WEAPONS[wId].shortName;
            return (
              <button
                key={wId}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(wId);
                  setOpen(false);
                  setHovered(null);
                }}
                aria-label={`Equip ${label}`}
                title={label}
                className={`absolute flex flex-col items-center justify-center w-[46px] h-[46px] rounded-full border shadow-xl transition-transform duration-150 cursor-pointer ${
                  isHighlighted
                    ? 'bg-amber-300 text-stone-950 border-white scale-115 z-30'
                    : isEquipped
                      ? 'bg-amber-400 text-stone-950 border-amber-200 scale-105 z-20'
                      : 'text-stone-100 border-white/25 hover:border-amber-300/70 hover:text-amber-200 z-20'
                }`}
                style={{
                  transform: `translate(${off.x}px, ${off.y}px)`,
                  backgroundColor: isHighlighted || isEquipped ? undefined : 'rgba(12, 16, 22, 0.94)',
                }}
              >
                <WeaponGlyph id={wId} className="w-4 h-4 shrink-0" />
                <span className="text-[8px] font-bold leading-none mt-0.5 tracking-tight">
                  {label}
                </span>
              </button>
            );
          })}
          {magicUnlocked && onCastSpell && (
            <div
              className="absolute flex items-center gap-1.5 z-30"
              style={{
                transform: 'translate(-128px, -112px)',
              }}
              onPointerDown={(e) => e.stopPropagation()}
            >
              {SPELL_ORDER.map((sp) => {
                const def = NORSE_RITUAL_DEFS[sp.id];
                const canCast = focus >= def.focusCost;
                return (
                  <button
                    key={sp.id}
                    type="button"
                    disabled={!canCast}
                    onClick={(e) => {
                      e.stopPropagation();
                      onCastSpell(sp.id);
                      setOpen(false);
                      setHovered(null);
                    }}
                    title={`${def.name} (${def.focusCost} Mana)`}
                    className={`flex flex-col items-center justify-center w-[42px] h-[42px] rounded-full border shadow-xl cursor-pointer transition-transform active:scale-95 ${
                      canCast
                        ? 'text-indigo-100 border-indigo-400/70 hover:bg-indigo-500/40'
                        : 'text-stone-500 border-white/10 cursor-not-allowed opacity-70'
                    }`}
                    style={{ backgroundColor: 'rgba(18, 16, 36, 0.94)' }}
                  >
                    <Sparkles className="w-3.5 h-3.5 text-indigo-300 shrink-0" />
                    <span className="text-[7.5px] font-bold leading-none mt-0.5">{sp.label}</span>
                    <span className="text-[6.5px] leading-none text-indigo-300/90 tabular-nums">{def.focusCost}m</span>
                  </button>
                );
              })}
            </div>
          )}
          {magicUnlocked && onCastSpell && (
            <div
              className="pointer-events-none absolute text-[9px] font-semibold text-indigo-200 tabular-nums px-1.5 py-0.5 rounded border border-indigo-400/35 whitespace-nowrap"
              style={{ transform: 'translate(-128px, -142px)', backgroundColor: 'rgba(12, 14, 28, 0.92)' }}
            >
              Mana {Math.round(focus)}/{Math.round(maxFocus)}
            </div>
          )}
        </>
      )}

      {/* Single compact circular trigger button */}
      <button
        ref={triggerRef}
        type="button"
        disabled={disabled}
        onPointerDown={handleTriggerPointerDown}
        onPointerMove={handleTriggerPointerMove}
        onPointerUp={handleTriggerPointerUp}
        onPointerCancel={handleTriggerPointerCancel}
        aria-expanded={open}
        aria-label={`Weapon dial (${WEAPONS[weapon].shortName})`}
        title={`Tap or hold to swap weapon (${WEAPONS[weapon].shortName})`}
        className={`relative z-20 flex items-center justify-center w-[54px] h-[54px] rounded-full border-2 shadow-xl transition-transform active:scale-95 cursor-pointer ${
          open
            ? 'bg-amber-400 text-stone-950 border-amber-200 scale-105'
            : 'text-amber-200 border-amber-400/55 hover:border-amber-300'
        } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        style={open ? undefined : { backgroundColor: 'rgba(12, 16, 22, 0.94)' }}
      >
        <WeaponGlyph id={weapon} className="w-6 h-6 shrink-0" />
        {craftedBadge && !open && (
          <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-amber-300 ring-2 ring-[#0c1016]" />
        )}
      </button>
    </div>
  );
}
