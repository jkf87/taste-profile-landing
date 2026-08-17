import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

export function AvatarLabel({ label = 'Taste Profile', initials = 'TP', ...props }) { return <Stack direction="row" spacing={1.5} alignItems="center" {...props}><Avatar>{initials}</Avatar><Typography fontWeight={700}>{label}</Typography></Stack>; }
