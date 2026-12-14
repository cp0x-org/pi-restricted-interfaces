import { ElementType, ReactNode } from 'react';
import Typography from '@mui/material/Typography';

interface StatValueProps {
  children: ReactNode;
  /** Paint the figure in the accent colour. */
  accent?: boolean;
  /** Element to render; a paragraph by default. */
  component?: ElementType;
}

/** A key figure at the pi-ui amount step: the one style shared by the monitor tiles and the summary tiles. */
export default function StatValue({ children, accent = false, component = 'p' }: StatValueProps) {
  return (
    <Typography
      component={component}
      sx={{
        fontSize: 'var(--t-amount-size)',
        fontWeight: 'var(--t-amount-weight)',
        letterSpacing: 'var(--t-amount-tracking)',
        lineHeight: 1.2,
        fontVariantNumeric: 'tabular-nums',
        whiteSpace: 'nowrap',
        ...(accent && { color: 'var(--accent)' })
      }}
    >
      {children}
    </Typography>
  );
}
