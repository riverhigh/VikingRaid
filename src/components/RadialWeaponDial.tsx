import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Axe, Flame, Hammer, Hand, Sparkles, Swords, X } from 'lucide-react';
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

type WheelEntry =
  | { kind: 'weapon'; id: WeaponId; label: string; sub?: string }
  | { kind: 'torch'; id: 'torch'; label: string; sub: string; isLit: boolean; isHolding: boolean; hasAny: boolean }
  | { kind: 'craft'; id: 'craft'; label: string; sub: string };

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
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const items = useMemo(
    () =>
      WEAPON_ORDER.filter((w) => {
        if (w === 'unarmed') return true;
        return unlockedWeapons.includes(w) || Boolean(extraWeaponTypes?.includes(w));
      }),
    [unlockedWeapons, extraWeaponTypes],
  );

  // Build one unified symmetrical ring of wheel entries (weapons + Torch + Craft)
  const wheelEntries = useMemo<WheelEntry[]>(() => {
    const entries: WheelEntry[] = items.map((wId) => ({
      kind: 'weapon',
      id: wId,
      label: wId === 'unarmed' ? 'Hand' : WEAPONS[wId].shortName,
    }));

    if (onToggleTorch) {
      const totalTorches = (torchState?.lit ?? 0) + (torchState?.unlit ?? 0);
      const isLit = torchState?.holding === 'lit';
      const isHolding = Boolean(torchState && torchState.holding !== 'none');
      entries.push({
        kind: 'torch',
        id: 'torch',
        label: isLit ? 'Lit' : isHolding ? 'Stow' : 'Torch',
        sub: isLit ? `${torchState?.litTimer ?? 0}s` : totalTorches > 0 ? `×${totalTorches}` : '0',
        isLit,
        isHolding,
        hasAny: totalTorches > 0 || isHolding,
      });
    }

    if (onOpenCraft) {
      entries.push({
        kind: 'craft',
        id: 'craft',
        label: 'Craft',
        sub: 'Merge',
      });
    }

    return entries;
  }, [items, onToggleTorch, onOpenCraft, torchState]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        setHoveredLabel(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => {
    setOpen(false);
    setHoveredLabel(null);
  };

  // Symmetrical circular radius: wide enough so even 7 buttons never touch on narrow phones
  const total = wheelEntries.length;
  const ringRadius = total >= 7 ? 104 : total >= 5 ? 96 : 86;
  const wheelSize = ringRadius * 2 + 86; // outer disc cleanly frames all circular buttons
  const centerLabel = hoveredLabel ?? (weapon === 'unarmed' ? 'Hand' : WEAPONS[weapon].shortName);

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

      {/* Centered, symmetrical 360° Radial Weapon Wheel overlay */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(6, 10, 16, 0.54)' }}
          onPointerDown={(e) => {
            e.stopPropagation();
            if (e.target === e.currentTarget) close();
          }}
          onClick={(e) => {
            e.stopPropagation();
            if (e.target === e.currentTarget) close();
          }}
        >
          <div
            className="relative flex items-center justify-center"
            style={{ width: `${wheelSize}px`, height: `${wheelSize}px` }}
            onPointerDown={(e) => e.stopPropagation()}
          >
            {/* Outer radial wheel frame */}
            <div
              className="pointer-events-none absolute inset-0 rounded-full border border-amber-300/35 shadow-2xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(20, 26, 36, 0.35) 0%, rgba(12, 16, 24, 0.86) 52%, rgba(8, 12, 18, 0.94) 100%)',
              }}
            />

            {/* Inner decorative concentric ring */}
            <div
              className="pointer-events-none absolute rounded-full border border-white/15"
              style={{
                width: `${ringRadius * 2}px`,
                height: `${ringRadius * 2}px`,
              }}
            />

            {/* Subtle radial spoke lines dividing each slot symmetrically */}
            {wheelEntries.map((entry, idx) => {
              const spokeAngle = -90 + ((idx + 0.5) / total) * 360;
              return (
                <div
                  key={`spoke-${entry.id}`}
                  className="pointer-events-none absolute left-1/2 top-1/2 origin-left h-px bg-white/10"
                  style={{
                    width: `${wheelSize / 2 - 4}px`,
                    transform: `rotate(${spokeAngle}deg)`,
                  }}
                />
              );
            })}

            {/* Center hub: active selection label + tap to close */}
            <button
              type="button"
              onClick={close}
              aria-label="Close weapon wheel"
              className="relative z-20 flex flex-col items-center justify-center w-[76px] h-[76px] rounded-full border border-amber-400/50 text-amber-200 hover:border-amber-200 shadow-xl transition-transform active:scale-95 cursor-pointer"
              style={{ backgroundColor: 'rgba(12, 16, 22, 0.96)' }}
            >
              <span className="text-[11px] font-bold leading-tight text-center px-1 truncate max-w-[66px]">
                {centerLabel}
              </span>
              <span className="flex items-center gap-0.5 text-[8.5px] text-stone-400 mt-1">
                <X className="w-2.5 h-2.5" />
                Close
              </span>
            </button>

            {/* Evenly distributed 360° wheel buttons */}
            {wheelEntries.map((entry, idx) => {
              const angleDeg = -90 + (idx / total) * 360;
              const rad = (angleDeg * Math.PI) / 180;
              const x = Math.round(Math.cos(rad) * ringRadius);
              const y = Math.round(Math.sin(rad) * ringRadius);

              if (entry.kind === 'weapon') {
                const isEquipped = weapon === entry.id;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    onPointerEnter={() => setHoveredLabel(entry.label)}
                    onPointerLeave={() => setHoveredLabel(null)}
                    onClick={() => {
                      onSelect(entry.id);
                      close();
                    }}
                    aria-label={`Equip ${entry.label}`}
                    title={entry.label}
                    className={`absolute z-20 flex flex-col items-center justify-center w-[56px] h-[56px] rounded-full border-2 shadow-xl transition-transform duration-150 active:scale-95 cursor-pointer ${
                      isEquipped
                        ? 'bg-amber-400 text-stone-950 border-amber-100 scale-105'
                        : 'text-stone-100 border-white/25 hover:border-amber-300 hover:text-amber-200 hover:scale-105'
                    }`}
                    style={{
                      transform: `translate(${x}px, ${y}px)`,
                      backgroundColor: isEquipped ? undefined : 'rgba(14, 19, 28, 0.96)',
                    }}
                  >
                    <WeaponGlyph id={entry.id} className="w-5 h-5 shrink-0" />
                    <span className="text-[9px] font-bold leading-none mt-1 tracking-tight">
                      {entry.label}
                    </span>
                  </button>
                );
              }

              if (entry.kind === 'torch') {
                return (
                  <button
                    key="torch"
                    type="button"
                    onPointerEnter={() => setHoveredLabel(entry.isLit ? 'Lit Torch' : entry.isHolding ? 'Stow Torch' : 'Fire Torch')}
                    onPointerLeave={() => setHoveredLabel(null)}
                    onClick={() => {
                      onToggleTorch?.();
                      close();
                    }}
                    aria-label="Toggle Fire Torch"
                    title="Toggle Fire Torch"
                    className={`absolute z-20 flex flex-col items-center justify-center w-[56px] h-[56px] rounded-full border-2 shadow-xl transition-transform duration-150 active:scale-95 cursor-pointer ${
                      entry.isLit
                        ? 'bg-orange-500 text-stone-950 border-amber-100 scale-105'
                        : entry.isHolding
                          ? 'bg-amber-600 text-stone-100 border-amber-200'
                          : entry.hasAny
                            ? 'text-orange-200 border-orange-400/65 hover:border-orange-300 hover:scale-105'
                            : 'text-stone-300 border-white/20 hover:border-orange-400/50'
                    }`}
                    style={{
                      transform: `translate(${x}px, ${y}px)`,
                      backgroundColor: entry.isLit || entry.isHolding ? undefined : 'rgba(22, 14, 10, 0.96)',
                    }}
                  >
                    <Flame className={`w-4 h-4 shrink-0 ${entry.isLit ? 'text-stone-950' : 'text-orange-400'}`} />
                    <span className="text-[8.5px] font-bold leading-none mt-0.5">{entry.label}</span>
                    <span className="text-[7.5px] leading-none opacity-80 tabular-nums mt-0.5">{entry.sub}</span>
                  </button>
                );
              }

              // Craft / Merge entry
              return (
                <button
                  key="craft"
                  type="button"
                  onPointerEnter={() => setHoveredLabel('Craft / Merge')}
                  onPointerLeave={() => setHoveredLabel(null)}
                  onClick={() => {
                    onOpenCraft?.();
                    close();
                  }}
                  aria-label="Open Craft / Merge"
                  title="Open Craft / Merge"
                  className="absolute z-20 flex flex-col items-center justify-center w-[56px] h-[56px] rounded-full border-2 border-amber-400/60 text-amber-200 hover:border-amber-200 hover:scale-105 shadow-xl transition-transform duration-150 active:scale-95 cursor-pointer"
                  style={{
                    transform: `translate(${x}px, ${y}px)`,
                    backgroundColor: 'rgba(20, 18, 12, 0.96)',
                  }}
                >
                  <Hammer className="w-4 h-4 shrink-0 text-amber-300" />
                  <span className="text-[8.5px] font-bold leading-none mt-0.5">{entry.label}</span>
                  <span className="text-[7.5px] leading-none text-amber-300/75 mt-0.5">{entry.sub}</span>
                </button>
              );
            })}
          </div>

          {/* Norse Ritual Spells cleanly docked below the wheel (zero overlap) */}
          {magicUnlocked && onCastSpell && (
            <div
              className="mt-4 flex flex-col items-center gap-1.5"
              onPointerDown={(e) => e.stopPropagation()}
            >
              <div
                className="text-[10px] font-semibold text-indigo-200 tabular-nums px-2.5 py-0.5 rounded-full border border-indigo-400/35"
                style={{ backgroundColor: 'rgba(12, 14, 28, 0.92)' }}
              >
                Mana {Math.round(focus)}/{Math.round(maxFocus)}
              </div>
              <div className="flex items-center gap-2">
                {SPELL_ORDER.map((sp) => {
                  const def = NORSE_RITUAL_DEFS[sp.id];
                  const canCast = focus >= def.focusCost;
                  return (
                    <button
                      key={sp.id}
                      type="button"
                      disabled={!canCast}
                      onClick={() => {
                        onCastSpell(sp.id);
                        close();
                      }}
                      title={`${def.name} (${def.focusCost} Mana)`}
                      className={`flex flex-col items-center justify-center w-[54px] h-[54px] rounded-full border shadow-xl cursor-pointer transition-transform active:scale-95 ${
                        canCast
                          ? 'text-indigo-100 border-indigo-400/70 hover:bg-indigo-500/35'
                          : 'text-stone-500 border-white/10 cursor-not-allowed opacity-70'
                      }`}
                      style={{ backgroundColor: 'rgba(18, 16, 36, 0.94)' }}
                    >
                      <Sparkles className="w-4 h-4 text-indigo-300 shrink-0" />
                      <span className="text-[8.5px] font-bold leading-none mt-0.5">{sp.label}</span>
                      <span className="text-[7px] leading-none text-indigo-300/90 tabular-nums mt-0.5">
                        {def.focusCost}m
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Single compact circular trigger button */}
      <button
        type="button"
        disabled={disabled}
        onPointerDown={(e) => {
          e.stopPropagation();
        }}
        onClick={(e) => {
          e.stopPropagation();
          if (disabled) return;
          setOpen((v) => !v);
        }}
        aria-expanded={open}
        aria-label={`Weapon wheel (${WEAPONS[weapon].shortName})`}
        title={`Open weapon wheel (${WEAPONS[weapon].shortName})`}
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
