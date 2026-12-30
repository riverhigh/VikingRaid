import React, { useState } from 'react';
import { Clock, Flame, Droplets, Heart, Utensils, Sparkles, X } from 'lucide-react';
import {
  COOKING_RECIPES,
  CROP_DEFS,
  type CookedFoodId,
  type CropType,
  type HudSnapshot,
} from '../game/types';

interface CookingModalProps {
  hud: HudSnapshot;
  onCook: (id: CookedFoodId) => void;
  onEat: (id: CookedFoodId) => void;
  onWait: (hours: number) => void;
  onClose: () => void;
}

export const CookingModal: React.FC<CookingModalProps> = ({ hud, onCook, onEat, onWait, onClose }) => {
  const [tab, setTab] = useState<'cook' | 'eat'>('cook');

  const totalCooked = COOKING_RECIPES.reduce((s, r) => s + (hud.cookedFoods?.[r.id] ?? 0), 0);

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 p-3">
      <div className="flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-amber-500/40 bg-stone-950/95 text-stone-100 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-stone-800 bg-gradient-to-r from-amber-950/80 via-stone-900 to-stone-950 px-4 py-3">
          <div className="flex items-center gap-2">
            <Flame className="h-5 w-5 text-amber-400" />
            <div>
              <h2 className="font-['Cinzel'] text-base font-bold tracking-wide text-amber-200">
                Hearth &amp; Campfire
              </h2>
              <p className="text-[11px] text-stone-400">
                Raw meat, fish &amp; crops must be cooked before eating
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg border border-stone-700 bg-stone-800/80 p-1.5 text-stone-300 transition hover:border-amber-500/60 hover:text-amber-200"
            aria-label="Close cooking"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Status bars */}
        <div className="grid grid-cols-3 gap-2 border-b border-stone-800 bg-stone-900/60 px-4 py-2.5 text-[11px]">
          <div>
            <div className="mb-1 flex items-center justify-between text-rose-300">
              <span className="flex items-center gap-1"><Heart className="h-3 w-3" /> HP</span>
              <span className="font-semibold">{hud.hp}/{hud.maxHp}</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-stone-800">
              <div
                className="h-full bg-rose-500 transition-all"
                style={{ width: `${Math.min(100, Math.round((hud.hp / Math.max(1, hud.maxHp)) * 100))}%` }}
              />
            </div>
          </div>
          <div>
            <div className="mb-1 flex items-center justify-between text-amber-300">
              <span className="flex items-center gap-1"><Utensils className="h-3 w-3" /> Hunger</span>
              <span className="font-semibold">{hud.hunger}%</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-stone-800">
              <div
                className="h-full bg-amber-500 transition-all"
                style={{ width: `${Math.min(100, hud.hunger)}%` }}
              />
            </div>
          </div>
          <div>
            <div className="mb-1 flex items-center justify-between text-sky-300">
              <span className="flex items-center gap-1"><Droplets className="h-3 w-3" /> Thirst</span>
              <span className="font-semibold">{hud.thirst}%</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-stone-800">
              <div
                className="h-full bg-sky-500 transition-all"
                style={{ width: `${Math.min(100, hud.thirst)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Optional Short Rest / Wait at Campfire (1–4 Hours) */}
        <div className="flex items-center justify-between gap-2 border-b border-stone-800 bg-stone-900/80 px-4 py-2 text-[11px]">
          <span className="flex items-center gap-1.5 text-stone-300">
            <Clock className="h-3.5 w-3.5 text-amber-300" />
            <span>Rest by the fire</span>
            <span className="text-stone-500 tabular-nums">({hud.timeLabel})</span>
          </span>
          <div className="flex items-center gap-1">
            {[1, 2, 4].map((h) => (
              <button
                key={h}
                type="button"
                onClick={() => onWait(h)}
                className="rounded border border-amber-500/35 bg-stone-800 px-2.5 py-1 text-[10.5px] font-semibold text-amber-200 transition hover:bg-amber-500/20 active:scale-95 cursor-pointer"
              >
                +{h}h
              </button>
            ))}
          </div>
        </div>

        {/* Raw pantry quick view + tabs */}
        <div className="flex items-center justify-between border-b border-stone-800 px-4 py-2">
          <div className="flex gap-1.5">
            <button
              onClick={() => setTab('cook')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                tab === 'cook'
                  ? 'bg-amber-600 text-stone-950'
                  : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
              }`}
            >
              Cook Meals
            </button>
            <button
              onClick={() => setTab('eat')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                tab === 'eat'
                  ? 'bg-emerald-600 text-stone-950'
                  : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
              }`}
            >
              Pack ({totalCooked})
            </button>
          </div>
          <div className="text-[11px] text-stone-400">
            Meat <span className="font-semibold text-stone-200">{hud.inventory.meat}</span> ·
            Fish <span className="font-semibold text-stone-200">{hud.inventory.fish}</span> ·
            Eggs <span className="font-semibold text-amber-200">{hud.inventory.eggs ?? 0}</span> ·
            Plucked <span className="font-semibold text-orange-200">{hud.inventory.pluckedChickens ?? 0}</span> ·
            Water <span className="font-semibold text-sky-300">{hud.inventory.waterCharges}/6</span>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-2 overflow-y-auto p-3">
          {tab === 'cook' ? (
            COOKING_RECIPES.map((recipe) => {
              const hasMeat = !recipe.needsMeat || (hud.inventory.meat ?? 0) >= recipe.needsMeat;
              const hasFish = !recipe.needsFish || (hud.inventory.fish ?? 0) >= recipe.needsFish;
              const hasEggs = !recipe.needsEggs || (hud.inventory.eggs ?? 0) >= recipe.needsEggs;
              const hasPlucked =
                !recipe.needsPluckedChicken ||
                (hud.inventory.pluckedChickens ?? 0) >= recipe.needsPluckedChicken;
              const hasWater = !recipe.needsWater || (hud.inventory.waterCharges ?? 0) >= recipe.needsWater;
              const cropsOk =
                !recipe.needsCrops ||
                Object.entries(recipe.needsCrops).every(
                  ([ct, qty]) => !qty || (hud.inventory.cropsByType?.[ct as CropType] ?? 0) >= qty,
                );
              const canCook = hasMeat && hasFish && hasEggs && hasPlucked && hasWater && cropsOk;
              const owned = hud.cookedFoods?.[recipe.id] ?? 0;

              return (
                <div
                  key={recipe.id}
                  className="flex items-center justify-between gap-3 rounded-lg border border-stone-800 bg-stone-900/75 p-2.5"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-amber-100">{recipe.name}</span>
                      {owned > 0 && (
                        <span className="text-[10px] font-semibold text-emerald-400">({owned} ready)</span>
                      )}
                    </div>
                    <p className="text-[11px] text-stone-400">{recipe.description}</p>
                    <div className="mt-1 flex flex-wrap gap-x-2.5 gap-y-0.5 text-[10px]">
                      {recipe.needsMeat && (
                        <span className={hasMeat ? 'text-stone-300' : 'text-rose-400'}>
                          Meat {hud.inventory.meat ?? 0}/{recipe.needsMeat}
                        </span>
                      )}
                      {recipe.needsFish && (
                        <span className={hasFish ? 'text-stone-300' : 'text-rose-400'}>
                          Fish {hud.inventory.fish ?? 0}/{recipe.needsFish}
                        </span>
                      )}
                      {recipe.needsEggs && (
                        <span className={hasEggs ? 'text-amber-200' : 'text-rose-400'}>
                          Eggs {hud.inventory.eggs ?? 0}/{recipe.needsEggs}
                        </span>
                      )}
                      {recipe.needsPluckedChicken && (
                        <span className={hasPlucked ? 'text-orange-200' : 'text-rose-400'}>
                          Plucked Chicken {hud.inventory.pluckedChickens ?? 0}/{recipe.needsPluckedChicken}
                        </span>
                      )}
                      {recipe.needsWater && (
                        <span className={hasWater ? 'text-sky-300' : 'text-rose-400'}>
                          Water {hud.inventory.waterCharges ?? 0}/{recipe.needsWater}
                        </span>
                      )}
                      {recipe.needsCrops &&
                        Object.entries(recipe.needsCrops).map(([ct, qty]) => {
                          if (!qty) return null;
                          const have = hud.inventory.cropsByType?.[ct as CropType] ?? 0;
                          return (
                            <span key={ct} className={have >= qty ? 'text-lime-300' : 'text-rose-400'}>
                              {CROP_DEFS[ct as CropType].name} {have}/{qty}
                            </span>
                          );
                        })}
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-[10px] text-stone-300">
                      <span className="text-amber-300">+{recipe.hungerRestore} Hunger</span>
                      {recipe.thirstRestore > 0 && (
                        <span className="text-sky-300">+{recipe.thirstRestore} Thirst</span>
                      )}
                      <span className="text-rose-300">+{recipe.hpRestore} HP</span>
                      {recipe.vigorSeconds > 0 && (
                        <span className="flex items-center gap-0.5 text-emerald-300">
                          <Sparkles className="h-2.5 w-2.5" /> Vigor {recipe.vigorSeconds}s
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    disabled={!canCook}
                    onClick={() => onCook(recipe.id)}
                    className={`shrink-0 rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                      canCook
                        ? 'bg-amber-600 text-stone-950 hover:bg-amber-500 active:scale-95'
                        : 'cursor-not-allowed bg-stone-800 text-stone-500'
                    }`}
                  >
                    Cook
                  </button>
                </div>
              );
            })
          ) : totalCooked === 0 ? (
            <div className="py-10 text-center text-xs text-stone-400">
              No cooked meals packed yet. Switch to <span className="text-amber-300">Cook Meals</span> to roast meat, fish, or simmer soups.
            </div>
          ) : (
            COOKING_RECIPES.filter((r) => (hud.cookedFoods?.[r.id] ?? 0) > 0).map((recipe) => {
              const count = hud.cookedFoods?.[recipe.id] ?? 0;
              return (
                <div
                  key={recipe.id}
                  className="flex items-center justify-between gap-3 rounded-lg border border-stone-800 bg-stone-900/75 p-2.5"
                >
                  <div>
                    <div className="text-sm font-semibold text-emerald-200">
                      {recipe.name} <span className="text-xs text-stone-400">x{count}</span>
                    </div>
                    <div className="mt-0.5 flex flex-wrap gap-2 text-[11px] text-stone-300">
                      <span className="text-amber-300">+{recipe.hungerRestore} Hunger</span>
                      {recipe.thirstRestore > 0 && (
                        <span className="text-sky-300">+{recipe.thirstRestore} Thirst</span>
                      )}
                      <span className="text-rose-300">+{recipe.hpRestore} HP</span>
                      {recipe.vigorSeconds > 0 && (
                        <span className="text-emerald-300">Vigor {recipe.vigorSeconds}s</span>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => onEat(recipe.id)}
                    className="shrink-0 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-bold text-stone-950 transition hover:bg-emerald-500 active:scale-95"
                  >
                    Eat
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
