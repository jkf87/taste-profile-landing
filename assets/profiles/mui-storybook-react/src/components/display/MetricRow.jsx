import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

export function MetricRow({ label = 'Coverage', value = '92%', ...props }) { return <Stack direction="row" justifyContent="space-between" gap={2} {...props}><Typography>{label}</Typography><Typography fontWeight={800}>{value}</Typography></Stack>; }
