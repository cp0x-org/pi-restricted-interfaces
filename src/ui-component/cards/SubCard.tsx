import React, { ReactNode } from 'react';

// material-ui
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import Typography from '@mui/material/Typography';

interface SubCardProps {
  children: ReactNode | string | null;
  content?: boolean;
  className?: string;
  contentClass?: string;
  secondary?: ReactNode | string;
  sx?: {};
  contentSX?: {};
  footerSX?: {};
  title?: ReactNode | string;
  actions?: ReactNode | string;
  /** Element for the title (e.g. 'h2') so pages keep a correct heading outline; the visual style stays subtitle1. */
  titleComponent?: React.ElementType;
}

// ==============================|| CUSTOM SUB CARD ||============================== //

/** A pi-ui card: fill and shadow from the theme, no frame, no rule lines (padding separates header and content). */
export default function SubCard({
  children,
  className,
  content = true,
  contentClass,
  secondary,
  sx = {},
  contentSX = {},
  footerSX = {},
  title,
  actions,
  titleComponent,
  ...others
}: SubCardProps) {
  return (
    <Card className={className} sx={sx} {...others}>
      {/* card header and action */}
      {title && (
        <CardHeader
          sx={{ p: 2.5, pb: content ? 0 : 2.5 }}
          title={
            <Typography variant="subtitle1" component={titleComponent ?? 'h5'} sx={{ fontSize: 14, fontWeight: 600 }}>
              {title}
            </Typography>
          }
          action={secondary}
        />
      )}

      {/* card content */}
      {content && (
        <CardContent sx={{ p: 2.5, ...contentSX }} className={contentClass || ''}>
          {children}
        </CardContent>
      )}
      {!content && children}

      {actions && <CardActions sx={{ p: 2.5, pt: 0, ...footerSX }}>{actions}</CardActions>}
    </Card>
  );
}
