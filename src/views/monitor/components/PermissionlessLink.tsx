import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import LaunchIcon from '@mui/icons-material/Launch';
import { InterfaceRow } from 'types/restrictions';

/** Link(s) to our permissionless interface for this protocol (from pi.cp0x.com), or a dash. */
export default function PermissionlessLink({ entry }: { entry: InterfaceRow }) {
  if (entry.alternatives.length === 0) {
    return (
      <Typography variant="body2" color="text.secondary" component="span">
        —
      </Typography>
    );
  }
  return (
    <Stack spacing={0.5} alignItems="flex-start">
      {entry.alternatives.map((a) => (
        <Chip
          key={a.url}
          component="a"
          href={a.url}
          target="_blank"
          rel="noopener noreferrer"
          clickable
          size="small"
          label={a.name}
          icon={<LaunchIcon />}
          onClick={(e: React.MouseEvent) => e.stopPropagation()}
          sx={{
            // Our link is a quiet tint, not an ad: the accent fill belongs to the main action only.
            color: 'var(--accent)',
            backgroundColor: 'var(--accent-bg)',
            borderRadius: 'var(--r-pill)',
            fontSize: 12.5,
            fontWeight: 600,
            textTransform: 'none',
            transition: 'background-color 150ms, box-shadow 150ms',
            '&.MuiChip-clickable:hover, &.MuiChip-clickable:focus-visible': {
              backgroundColor: 'var(--accent-border)',
              boxShadow: 'inset 0 0 0 1px var(--accent-border)'
            },
            '& .MuiChip-icon': { fontSize: 14, order: 1, ml: -0.5, mr: 0.75, color: 'inherit' }
          }}
        />
      ))}
    </Stack>
  );
}
