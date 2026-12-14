import { Fragment } from 'react';
import Box from '@mui/material/Box';

// The colour of the 0 in the official cp0x logo (pi-ui's `secondary` is a light grey, not the brand colour).
const BRAND_ZERO = '#2CFFFE';

// The 0 of cp0x takes the brand colour, as in the logo; the translated phrase stays whole.
export default function BrandText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(cp0x)/).map((part, n) =>
        part === 'cp0x' ? (
          <Fragment key={n}>
            cp
            <Box component="span" sx={{ color: BRAND_ZERO }}>
              0
            </Box>
            x
          </Fragment>
        ) : (
          part
        )
      )}
    </>
  );
}
