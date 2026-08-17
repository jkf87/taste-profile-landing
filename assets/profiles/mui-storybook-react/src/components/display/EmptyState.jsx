import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

export function EmptyState({ title = 'No components yet', actionLabel = 'Create component', onAction, ...props }) { return <Paper variant="outlined" sx={{ p: 3, textAlign: 'center' }} {...props}><Stack spacing={2} alignItems="center"><Typography variant="h6">{title}</Typography><Button variant="contained" onClick={onAction}>{actionLabel}</Button></Stack></Paper>; }
