import LinearProgress from '@mui/material/LinearProgress';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';

export function ProgressCard({ label = 'Profile completion', value = 68, ...props }) { return <Paper variant="outlined" sx={{ p: 2 }} {...props}><Typography gutterBottom>{label}: {value}%</Typography><LinearProgress variant="determinate" value={value} /></Paper>; }
