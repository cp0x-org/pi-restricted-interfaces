import '@mui/material/styles';

// Shadow presets the template's leftover drawer and horizontal bar still read; pi-ui's theme does not provide them.
type LegacyShadows = Record<string, string>;

declare module '@mui/material/styles' {
  export interface ThemeOptions {
    customShadows?: LegacyShadows;
    customization?: TypographyOptions | ((palette: Palette) => TypographyOptions);
    darkTextSecondary?: string;
    textDark?: string;
    darkTextPrimary?: string;
    grey500?: string;
  }
  interface Theme {
    customShadows: LegacyShadows;
    customization: Typography;
    darkTextSecondary: string;
    textDark: string;
    grey500: string;
    darkTextPrimary: string;
  }
}
