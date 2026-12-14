import { useState } from 'react';
import Chip from '@mui/material/Chip';
import ToneChip from './ToneChip';
import Stack from '@mui/material/Stack';
import { CountryToken } from 'types/restrictions';
import { tokenLabel } from 'data/countries';
import { useI18n } from 'i18n';

// "+N more" / "less" are actions, not data: accent text, no fill, a tint on hover.
const ACTION_CHIP_SX = {
  color: 'var(--accent)',
  backgroundColor: 'transparent',
  fontSize: 12,
  fontWeight: 600,
  textTransform: 'none',
  borderRadius: 'var(--r-tag)',
  '&.MuiChip-clickable:hover': { backgroundColor: 'var(--accent-bg)' }
} as const;

interface CountryTokenChipsProps {
  tokens: CountryToken[];
  /** Collapse the list beyond this many chips. */
  max?: number;
}

export default function CountryTokenChips({ tokens, max = 12 }: CountryTokenChipsProps) {
  const { t, L } = useI18n();
  const [expanded, setExpanded] = useState(false);
  if (tokens.length === 0) return null;
  const shown = expanded ? tokens : tokens.slice(0, max);
  const hidden = tokens.length - shown.length;
  return (
    <Stack direction="row" spacing={0.5} sx={{ flexWrap: 'wrap', rowGap: 0.5 }}>
      {shown.map((tok) => (
        <ToneChip key={tok} tone="neutral" label={tokenLabel(tok, t.intlLocale, L.REGION_LABELS)} />
      ))}
      {hidden > 0 && (
        <Chip size="small" sx={ACTION_CHIP_SX} label={t.chips.more(hidden)} onClick={() => setExpanded(true)} />
      )}
      {expanded && tokens.length > max && (
        <Chip size="small" sx={ACTION_CHIP_SX} label={t.chips.less} onClick={() => setExpanded(false)} />
      )}
    </Stack>
  );
}
