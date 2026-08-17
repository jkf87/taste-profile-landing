import MuiBadge from '@mui/material/Badge';
import Box from '@mui/material/Box';

export function Badge({ label = 'Notifications', count = 3, ...props }) { return <MuiBadge badgeContent={count} color="primary" {...props}><Box aria-label={label} sx={{ width: 40, height: 40, bgcolor: 'grey.200', borderRadius: 1 }} /></MuiBadge>; }
