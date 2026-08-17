import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';

export function SplitLayout({ primary = 'Primary', secondary = 'Secondary', ...props }) { return <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' }, gap: 2 }} {...props}><Paper sx={{ p: 2 }}>{primary}</Paper><Paper sx={{ p: 2 }}>{secondary}</Paper></Box>; }
