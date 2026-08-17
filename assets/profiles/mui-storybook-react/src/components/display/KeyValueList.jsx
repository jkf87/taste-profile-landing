import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

export function KeyValueList({ items = [['Status', 'Ready'], ['Stories', '57']], ...props }) { return <Box component="dl" sx={{ m: 0 }} {...props}>{items.map(([key, value]) => <Box key={key} sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}><Typography component="dt" color="text.secondary">{key}</Typography><Typography component="dd" sx={{ m: 0 }}>{value}</Typography></Box>)}</Box>; }
