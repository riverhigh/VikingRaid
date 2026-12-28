import React from 'react';
import { Shield, Coins, Package, Beef, Beer, Utensils, Swords, X } from 'lucide-react';
import { RaidSpoilsReport } from '../game/types';

interface RaidSpoilsModalProps {
  report: RaidSpoilsReport;
  onClose: () => void;
}

export const RaidSpoilsModal: React.FC<RaidSpoilsModalProps> = ({ report, onClose }) => {
  const isPersonal = report.mode === 'personal';
  const rows = [
    {
      label: 'Gold',
      icon: <Coins className="w-3.5 h-3.5 text-amber-300" />,
      total: `${report.totalGold.toLocaleString()}g`,
      deducted: `-${report.deductedGold.toLocaleString()}g`,
      takeHome: `+${report.playerGold.toLocaleString()}g`,
    },
    {
      label: 'Silver',
      icon: <Coins className="w-3.5 h-3.5 text-stone-300" />,
      total: `${report.totalSilver.toLocaleString()}s`,
      deducted: `-${report.deductedSilver.toLocaleString()}s`,
      takeHome: `+${report.playerSilver.toLocaleString()}s`,
    },
    {
      label: 'Livestock',
      icon: <Beef className="w-3.5 h-3.5 text-amber-200" />,
      total: `${report.totalLivestock}`,
      deducted: `-${report.deductedLivestock}`,
      takeHome: `+${report.playerLivestock}`,
    },
    {
      label: 'Food / Meat',
      icon: <Utensils className="w-3.5 h-3.5 text-emerald-300" />,
      total: `${report.totalFood}`,
      deducted: `-${report.deductedFood}`,
      takeHome: `+${report.playerFood}`,
    },
    {
      label: 'Ale Barrels',
      icon: <Beer className="w-3.5 h-3.5 text-amber-400" />,
      total: `${report.totalAle}`,
      deducted: `-${report.deductedAle}`,
      takeHome: `+${report.playerAle}`,
    },
    {
      label: 'Trade Goods',
      icon: <Package className="w-3.5 h-3.5 text-sky-300" />,
      total: `${report.totalPlunder}`,
      deducted: `-${report.deductedPlunder}`,
      takeHome: `+${report.playerPlunder}`,
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(8, 12, 16, 0.84)' }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-lg border border-amber-400/50 text-[#f2ede4] shadow-2xl overflow-hidden"
        style={{ backgroundColor: 'rgba(16, 21, 27, 0.98)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between px-5 py-4 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2 text-[11px] font-semibold tracking-wider uppercase text-amber-300">
              <Shield className="w-3.5 h-3.5" />
              <span>{report.tierLabel}</span>
              <span className="text-stone-500">·</span>
              <span>{isPersonal ? 'Personal Raid (60% / 40%)' : "Earl's Warband (15% / 85%)"}</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-[#f5efe4] mt-0.5">
              Spoils of {report.targetName}
            </h2>
            <p className="text-xs text-stone-400 mt-0.5 tabular-nums">
              Garrison Broken: {report.defendersSlain.toLocaleString()} / {report.defendersTotal.toLocaleString()} defenders
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded hover:bg-white/10 text-stone-300 cursor-pointer"
            aria-label="Close spoils report"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div className="rounded border border-white/10 overflow-hidden">
            <div
              className="grid grid-cols-4 gap-2 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-stone-400 border-b border-white/10"
              style={{ backgroundColor: 'rgba(255, 255, 255, 0.04)' }}
            >
              <span>Spoils</span>
              <span className="text-right">Total Haul</span>
              <span className="text-right">{isPersonal ? 'Crew (40%)' : 'Earl (85%)'}</span>
              <span className="text-right text-amber-300">Your Cut ({report.playerSharePct}%)</span>
            </div>
            <div className="divide-y divide-white/5 text-xs tabular-nums">
              {rows.map((row) => (
                <div key={row.label} className="grid grid-cols-4 gap-2 px-3 py-2 items-center">
                  <span className="flex items-center gap-1.5 text-stone-200 font-medium">
                    {row.icon}
                    {row.label}
                  </span>
                  <span className="text-right text-stone-300">{row.total}</span>
                  <span className="text-right text-rose-300/90">{row.deducted}</span>
                  <span className="text-right font-bold text-amber-300">{row.takeHome}</span>
                </div>
              ))}
            </div>
          </div>

          {report.totalGear.length > 0 && (
            <div className="rounded border border-white/10 p-3 space-y-1.5" style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)' }}>
              <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-sky-300">
                <Swords className="w-3.5 h-3.5" />
                <span>Gear Claimed ({report.playerGear.length} of {report.totalGear.length})</span>
              </div>
              <p className="text-xs text-stone-200">
                {report.playerGear.length > 0 ? report.playerGear.join(' · ') : 'All gear distributed to warband'}
              </p>
            </div>
          )}

          {report.livestockNote && (
            <div className="rounded border border-emerald-400/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-200">
              {report.livestockNote}
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 rounded bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-sm cursor-pointer"
          >
            Claim Share &amp; Continue
          </button>
        </div>
      </div>
    </div>
  );
};
