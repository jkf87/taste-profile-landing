import Chip from '@mui/material/Chip';

export function CodeBadge({ label = 'pnpm check', ...props }) { return <Chip label={label} variant="outlined" sx={{ fontFamily: 'monospace' }} {...props} />; }
