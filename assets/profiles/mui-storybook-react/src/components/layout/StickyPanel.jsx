import Paper from '@mui/material/Paper';

export function StickyPanel({ children = 'Sticky tools', offset = 16, ...props }) { return <Paper sx={{ position: 'sticky', top: offset, p: 2 }} {...props}>{children}</Paper>; }
