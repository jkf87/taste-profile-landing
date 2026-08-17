import CircularProgress from '@mui/material/CircularProgress';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

export function LoadingBlock({ label = 'Loading profile', ...props }) { return <Stack direction="row" spacing={1.5} alignItems="center" {...props}><CircularProgress size={24} aria-hidden="true" /><Typography role="status">{label}</Typography></Stack>; }
