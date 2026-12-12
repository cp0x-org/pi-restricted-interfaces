import { ReactNode } from 'react';
import Chip, { ChipProps } from '@mui/material/Chip';
import Tooltip from '@mui/material/Tooltip';
import { TONES, Tone } from '../tones';

export { countryStatusTone, levelTone, statusTone, vpnTone } from '../tones';
export type { Tone } from '../tones';

interface ToneChipProps extends Omit<ChipProps, 'color' | 'variant'> {
  tone: Tone;
  tooltip?: ReactNode;
}

/** A chip whose colours carry a meaning (see tones.ts). Its text is data, so it keeps its own case. */
export default function ToneChip({ tone, tooltip, size = 'small', sx, ...rest }: ToneChipProps) {
  const { fg, bg } = TONES[tone];
  const chip = (
    <Chip
      size={size}
      sx={{
        color: fg,
        backgroundColor: bg,
        fontSize: 12,
        fontWeight: 600,
        textTransform: 'none',
        borderRadius: 'var(--r-tag)',
        height: 'auto',
        '& .MuiChip-label': { px: '8px', py: '2px' },
        // Matches pi-ui's default-chip hover specificity so a tone keeps its own text colour on hover.
        '&.MuiChip-colorDefault.MuiChip-clickable:hover': { backgroundColor: bg, color: fg },
        ...sx
      }}
      {...rest}
    />
  );
  return tooltip ? (
    <Tooltip title={tooltip} arrow placement="top">
      <span style={{ display: 'inline-flex' }}>{chip}</span>
    </Tooltip>
  ) : (
    chip
  );
}
