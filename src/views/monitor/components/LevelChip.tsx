import { Level } from 'types/restrictions';
import { useI18n } from 'i18n';
import ToneChip, { levelTone } from './ToneChip';

interface LevelChipProps {
  level: Level;
  size?: 'small' | 'medium';
  withTooltip?: boolean;
  onClick?: () => void;
  selected?: boolean;
}

export default function LevelChip({ level, size = 'small', withTooltip = true, onClick, selected }: LevelChipProps) {
  const { L } = useI18n();
  return (
    <ToneChip
      tone={levelTone(level)}
      label={L.LEVEL_LABELS[level]}
      size={size}
      tooltip={withTooltip ? L.LEVEL_DESCRIPTIONS[level] : undefined}
      onClick={onClick}
      aria-pressed={onClick ? !!selected : undefined}
      sx={{
        minWidth: 28,
        justifyContent: 'center',
        '& .MuiChip-label': { fontSize: 13, fontWeight: 700, textAlign: 'center' },
        // Pressed ring also on .Mui-focusVisible, where the theme resets box-shadow.
        '&[aria-pressed="true"], &[aria-pressed="true"].Mui-focusVisible': { boxShadow: 'inset 0 0 0 1.5px currentColor' },
        // Forced colors drop box-shadow: a border marks the pressed chip, so the outline stays the focus ring.
        '@media (forced-colors: active)': { '&[aria-pressed="true"]': { border: '2px solid CanvasText' } }
      }}
    />
  );
}
