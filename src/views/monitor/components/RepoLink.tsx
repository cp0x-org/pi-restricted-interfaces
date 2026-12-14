import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import GitHubIcon from '@mui/icons-material/GitHub';
import { InterfaceRow } from 'types/restrictions';
import { repoShortLabel } from 'utils/restrictions';
import { useI18n } from 'i18n';
import { TONES } from '../tones';
import { displayName } from 'utils/restrictions';

interface RepoLinkProps {
  /** A dashboard row; the interface page passes the whole record, whose repo_status fills the tooltip. */
  entry: InterfaceRow & { repo_status?: string };
  /** Show the full owner/repo/subdir label instead of the state only. */
  full?: boolean;
  /** Table mode: a GitHub icon linking to the repository, or a dash when there is no public code. */
  compact?: boolean;
  /** Page-header fact: the state or repository link is set in the h5 value style, like the other facts. */
  large?: boolean;
}

export default function RepoLink({ entry, full = false, compact = false, large = false }: RepoLinkProps) {
  const { t, L } = useI18n();
  const state = L.REPO_STATE_LABELS[entry.repo_state];
  if (compact) {
    if (!entry.frontend_repo) {
      return (
        <Typography variant="body2" color="text.secondary" component="span">
          —
        </Typography>
      );
    }
    return (
      <Tooltip title={`${repoShortLabel(entry.frontend_repo)} · ${state}`} arrow placement="top">
        <Link
          href={entry.frontend_repo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.chips.frontendCodeOf(displayName(entry))}
          onClick={(e) => e.stopPropagation()}
          sx={{ display: 'inline-flex', color: entry.repo_state === 'open' ? TONES.good.fg : 'text.secondary' }}
        >
          <GitHubIcon sx={{ fontSize: 20 }} />
        </Link>
      </Tooltip>
    );
  }
  if (!entry.frontend_repo) {
    return (
      <Tooltip title={entry.repo_status} arrow placement="top">
        <Typography variant={large ? 'h5' : 'body2'} color="text.secondary" component="span" sx={{ cursor: 'help' }}>
          {state}
        </Typography>
      </Tooltip>
    );
  }
  return (
    <Tooltip title={entry.repo_status} arrow placement="top">
      <Stack direction="row" spacing={0.5} alignItems="center" component="span" sx={{ display: 'inline-flex', ...(large && { fontSize: 'h5.fontSize' }) }}>
        <GitHubIcon sx={{ fontSize: large ? '1em' : 16, color: 'text.secondary' }} />
        <Link
          href={entry.frontend_repo}
          target="_blank"
          rel="noopener noreferrer"
          underline="hover"
          variant={large ? 'h5' : 'body2'}
          onClick={(e) => e.stopPropagation()}
        >
          {full ? repoShortLabel(entry.frontend_repo) : state}
        </Link>
      </Stack>
    </Tooltip>
  );
}
