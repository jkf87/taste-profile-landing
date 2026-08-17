import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';

export function BentoGrid({ items = ['One', 'Two', 'Three', 'Four'], ...props }) { return <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))' }, gap: 2 }} {...props}>{items.map((item, index) => <Paper key={item} sx={{ p: 2, gridColumn: index === 0 ? { sm: 'span 2' } : undefined }}>{item}</Paper>)}</Box>; }
