import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';

export function StatTile({ label = 'Components', value = '52', ...props }) { return <Paper variant="outlined" sx={{ p: 2 }} {...props}><Typography variant="body2" color="text.secondary">{label}</Typography><Typography variant="h4">{value}</Typography></Paper>; }
