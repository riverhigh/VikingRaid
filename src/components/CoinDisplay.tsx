import { SILVER_PER_GOLD } from '../game/types';

interface CoinDisplayProps {
  gold: number;
  silver?: number;
  size?: 'xs' | 'sm' | 'md';
  showZeroGold?: boolean;
  showZeroSilver?: boolean;
  className?: string;
}

function CoinDot({ kind, sizeClass }: { kind: 'gold' | 'silver'; sizeClass: string }) {
  if (kind === 'gold') {
    return (
      <span
        aria-hidden="true"
        className={`inline-flex shrink-0 rounded-full ${sizeClass}`}
        style={{
          background: 'radial-gradient(circle at 32% 30%, #FFF3B0 0%, #FFD700 48%, #B8860B 100%)',
          boxShadow: '0 0 0 1px rgba(20, 14, 4, 0.55), 0 1px 2px rgba(0, 0, 0, 0.5)',
        }}
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 rounded-full ${sizeClass}`}
      style={{
        background: 'radial-gradient(circle at 32% 30%, #F4F7FB 0%, #C0C5CE 52%, #7D8590 100%)',
        boxShadow: '0 0 0 1px rgba(15, 20, 28, 0.55), 0 1px 2px rgba(0, 0, 0, 0.5)',
      }}
    />
  );
}

const SIZE_MAP = {
  xs: { text: 'text-[10.5px]', dot: 'w-2.5 h-2.5', gap: 'gap-1.5', itemGap: 'gap-0.5' },
  sm: { text: 'text-xs', dot: 'w-2.5 h-2.5', gap: 'gap-2', itemGap: 'gap-1' },
  md: { text: 'text-sm', dot: 'w-3 h-3', gap: 'gap-2', itemGap: 'gap-1' },
} as const;

/** Side-by-side metallic Gold (#FFD700) and crisp Silver (#C0C5CE) balance readout */
export function CoinDisplay({
  gold,
  silver = 0,
  size = 'sm',
  showZeroGold = true,
  showZeroSilver = true,
  className = '',
}: CoinDisplayProps) {
  const totalSilver = Math.max(0, Math.round(gold) * SILVER_PER_GOLD + Math.round(silver));
  const g = Math.floor(totalSilver / SILVER_PER_GOLD);
  const s = totalSilver % SILVER_PER_GOLD;
  const st = SIZE_MAP[size];

  const displayGold = showZeroGold || g > 0;
  const displaySilver = showZeroSilver || s > 0 || g === 0;

  return (
    <span
      className={`inline-flex items-center tabular-nums font-semibold leading-none whitespace-nowrap ${st.text} ${st.gap} ${className}`}
      style={{ textShadow: '0 1px 2px rgba(0, 0, 0, 0.72)' }}
    >
      {displayGold && (
        <span className={`inline-flex items-center ${st.itemGap}`} style={{ color: '#FFD700' }}>
          <CoinDot kind="gold" sizeClass={st.dot} />
          <span>{g.toLocaleString()}g</span>
        </span>
      )}
      {displaySilver && (
        <span className={`inline-flex items-center ${st.itemGap}`} style={{ color: '#C0C5CE' }}>
          <CoinDot kind="silver" sizeClass={st.dot} />
          <span>{s}s</span>
        </span>
      )}
    </span>
  );
}

/** Displays a total Silver value split into metallic Gold and Silver coins (omitting zero Gold when < 1g) */
export function SilverValueDisplay({
  totalSilver,
  size = 'xs',
  className = '',
}: {
  totalSilver: number;
  size?: 'xs' | 'sm' | 'md';
  className?: string;
}) {
  const abs = Math.max(0, Math.round(totalSilver));
  const g = Math.floor(abs / SILVER_PER_GOLD);
  const s = abs % SILVER_PER_GOLD;
  return (
    <CoinDisplay
      gold={g}
      silver={s}
      size={size}
      showZeroGold={g > 0}
      showZeroSilver={s > 0 || g === 0}
      className={className}
    />
  );
}
