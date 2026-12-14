// One map from a meaning (a tone) to its colours, built from pi-ui tokens. Chips and charts both read it.
// Imported by Node in a contract check: no run-time imports here, types only.
import type {CountryStatus, Level, Status, VpnStatus} from 'types/restrictions';

export type Tone = 'bad' | 'warn' | 'mild' | 'good' | 'neutral' | 'unknown';

export const TONES: Record<Tone, {fg: string; bg: string}> = {
  bad: {fg: 'var(--red)', bg: 'var(--red-bg)'},
  warn: {fg: 'var(--orange)', bg: 'var(--orange-bg)'},
  mild: {fg: 'var(--amber)', bg: 'var(--amber-bg)'},
  good: {fg: 'var(--green)', bg: 'var(--green-bg)'},
  neutral: {fg: 'var(--muted)', bg: 'var(--surface3)'},
  unknown: {fg: 'var(--dim)', bg: 'transparent'}
};

export const statusTone = (s: Status): Tone =>
  ({yes: 'bad', reported: 'warn', optional: 'mild', tos_only: 'neutral', no: 'good', unknown: 'unknown'})[s] as Tone;

export const vpnTone = (s: VpnStatus): Tone =>
  ({block: 'bad', detect: 'warn', optional: 'mild', tos_only: 'neutral', no: 'good', unknown: 'unknown'})[s] as Tone;

export const levelTone = (l: Level): Tone => ({D: 'bad', C: 'warn', B: 'mild', A: 'good', 'n/a': 'unknown'})[l] as Tone;

export const countryStatusTone = (s: CountryStatus): Tone =>
  ({blocked: 'bad', close_only: 'warn', feature_limited: 'mild', regional: 'mild', tos_only: 'neutral', unknown: 'unknown', ok: 'good'})[
    s
  ] as Tone;

/** Chart colour of a rating: its tone, the faintest grey for n/a. */
export const levelColor = (level: Level): string => (level === 'n/a' ? 'var(--faint)' : TONES[levelTone(level)].fg);
