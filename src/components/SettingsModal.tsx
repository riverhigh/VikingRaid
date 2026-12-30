import { useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  FileDown,
  FileUp,
  Gauge,
  Monitor,
  Share,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { GameSettings, GraphicsQuality } from '../game/types';

interface SettingsModalProps {
  settings: GameSettings;
  onChange: (partial: Partial<GameSettings>) => void;
  onExportSave?: () => string | null;
  onImportSave?: (rawJson: string) => { ok: boolean; error?: string };
  onClose: () => void;
}

const QUALITY_OPTIONS: { id: GraphicsQuality; label: string }[] = [
  { id: 'low', label: 'Low' },
  { id: 'medium', label: 'Medium' },
  { id: 'high', label: 'High' },
];

export function SettingsModal({ settings, onChange, onExportSave, onImportSave, onClose }: SettingsModalProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showInstallHelp, setShowInstallHelp] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleInstallClick = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setShowInstallHelp((prev) => !prev);
  };

  const handleExportClick = () => {
    try {
      const json = onExportSave?.();
      if (!json) {
        setSaveFeedback({ ok: false, text: 'No active save data found to export.' });
        return;
      }
      const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const stamp = new Date().toISOString().slice(0, 10);
      const a = document.createElement('a');
      a.href = url;
      a.download = `fjordfall-save-${stamp}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setSaveFeedback({ ok: true, text: 'Save exported as .json file.' });
    } catch {
      setSaveFeedback({ ok: false, text: 'Failed to export save file.' });
    }
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const res = onImportSave?.(text);
      if (res?.ok) {
        setSaveFeedback({ ok: true, text: 'Save imported & restored!' });
      } else {
        setSaveFeedback({ ok: false, text: res?.error || 'Invalid save file format.' });
      }
    } catch {
      setSaveFeedback({ ok: false, text: 'Could not read the selected file.' });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(8, 12, 16, 0.78)' }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl max-h-[92dvh] overflow-y-auto viking-scroll rounded-xl border border-white/15 p-4 sm:p-5 text-[#f2ede4] shadow-2xl"
        style={{ backgroundColor: 'rgba(16, 22, 29, 0.97)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display text-2xl font-bold tracking-wide text-amber-300">
            Settings
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded border border-white/15 text-stone-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close settings"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-5">
          {/* Audio Volume */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label
                htmlFor="settings-volume"
                className="flex items-center gap-2 text-sm font-medium text-stone-200"
              >
                {settings.muted || settings.volume === 0 ? (
                  <VolumeX className="w-4 h-4 text-stone-400" />
                ) : (
                  <Volume2 className="w-4 h-4 text-amber-300" />
                )}
                <span>Audio Volume</span>
              </label>
              <div className="flex items-center gap-2">
                <span className="text-xs tabular-nums text-stone-300">
                  {settings.muted ? 'Muted' : `${Math.round(settings.volume * 100)}%`}
                </span>
                <button
                  type="button"
                  onClick={() => onChange({ muted: !settings.muted })}
                  className={`px-2 py-0.5 rounded text-[11px] font-semibold border cursor-pointer transition-colors ${
                    settings.muted
                      ? 'bg-red-500/20 border-red-400/40 text-red-200'
                      : 'bg-white/10 border-white/15 text-stone-200 hover:bg-white/15'
                  }`}
                >
                  {settings.muted ? 'Unmute' : 'Mute'}
                </button>
              </div>
            </div>
            <input
              id="settings-volume"
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={settings.volume}
              onChange={(e) => {
                const volume = parseFloat(e.target.value);
                onChange({ volume, muted: volume === 0 ? true : false });
              }}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </div>

          {/* Touch / Look Sensitivity */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label
                htmlFor="settings-sensitivity"
                className="flex items-center gap-2 text-sm font-medium text-stone-200"
              >
                <Gauge className="w-4 h-4 text-sky-300" />
                <span>Touch Sensitivity</span>
              </label>
              <span className="text-xs tabular-nums text-stone-300">
                {settings.touchSensitivity.toFixed(1)}×
              </span>
            </div>
            <input
              id="settings-sensitivity"
              type="range"
              min={0.4}
              max={2.0}
              step={0.1}
              value={settings.touchSensitivity}
              onChange={(e) => onChange({ touchSensitivity: parseFloat(e.target.value) })}
              className="w-full accent-sky-400 cursor-pointer"
            />
          </div>

          {/* Graphics Quality */}
          <div>
            <div className="flex items-center gap-2 text-sm font-medium text-stone-200 mb-2">
              <Monitor className="w-4 h-4 text-emerald-300" />
              <span>Graphics Quality</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {QUALITY_OPTIONS.map((opt) => {
                const active = settings.graphicsQuality === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChange({ graphicsQuality: opt.id })}
                    className={`py-2 rounded border text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-amber-400 border-amber-300 text-stone-950'
                        : 'bg-white/5 border-white/15 text-stone-200 hover:bg-white/15'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Save Data Backup (Export / Import JSON) */}
          <div className="pt-4 border-t border-white/10 space-y-2.5">
            <div className="text-xs font-semibold uppercase tracking-wider text-amber-300/90">
              Save Backup (JSON)
            </div>
            <p className="text-[11px] text-stone-400 leading-snug">
              Download your full save (stats, gold, inventory, quests, farm, horses, ships, skills &amp; reputation) or restore from a backup file.
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleExportClick}
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-bold transition-colors cursor-pointer"
              >
                <FileDown className="w-4 h-4 shrink-0" />
                <span>Export Save (.json)</span>
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded border border-emerald-400/45 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-200 text-xs font-bold transition-colors cursor-pointer"
              >
                <FileUp className="w-4 h-4 shrink-0" />
                <span>Import Save (.json)</span>
              </button>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleImportFile}
              className="hidden"
            />
            {saveFeedback && (
              <div
                className={`px-3 py-2 rounded border text-xs font-medium ${
                  saveFeedback.ok
                    ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200'
                    : 'border-rose-400/40 bg-rose-500/15 text-rose-200'
                }`}
              >
                {saveFeedback.text}
              </div>
            )}
          </div>

          {/* Install App / Download PWA */}
          <div className="pt-4 border-t border-white/10">
            {isInstalled ? (
              <div className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded border border-emerald-400/35 bg-emerald-500/15 text-emerald-200 text-sm font-medium">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>App Installed</span>
              </div>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handleInstallClick}
                  className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded bg-sky-500 hover:bg-sky-400 text-stone-950 text-sm font-bold transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4 shrink-0" />
                  <span>Install App / Download PWA</span>
                </button>
                {(isIOS || showInstallHelp) && (
                  <div className="mt-2.5 p-3 rounded border border-white/10 bg-black/35 text-xs text-stone-300 leading-relaxed">
                    {isIOS ? (
                      <div className="flex items-start gap-2">
                        <Share className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" />
                        <p>
                          On iPhone or iPad Safari, tap <strong className="text-white">Share</strong>{' '}
                          then select <strong className="text-white">Add to Home Screen</strong> to
                          launch Fjordfall fullscreen without a browser bar.
                        </p>
                      </div>
                    ) : (
                      <p>
                        Open your browser menu and choose <strong className="text-white">Install app</strong>{' '}
                        or <strong className="text-white">Add to Home Screen</strong> to run Fjordfall
                        fullscreen.
                      </p>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 w-full py-2.5 rounded bg-white/10 hover:bg-white/20 text-stone-100 text-sm font-semibold transition-colors cursor-pointer"
        >
          Done
        </button>
      </div>
    </div>
  );
}
