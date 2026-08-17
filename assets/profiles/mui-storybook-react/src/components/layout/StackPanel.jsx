import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';

export function StackPanel({ children = ['First', 'Second', 'Third'], spacing = 2, ...props }) { return <Paper variant="outlined" sx={{ p: 2 }} {...props}><Stack spacing={spacing}>{children}</Stack></Paper>; }
