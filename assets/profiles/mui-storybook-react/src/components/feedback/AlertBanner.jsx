import Alert from '@mui/material/Alert';

export function AlertBanner({ label = 'Profile verified', severity = 'info', ...props }) { return <Alert severity={severity} {...props}>{label}</Alert>; }
