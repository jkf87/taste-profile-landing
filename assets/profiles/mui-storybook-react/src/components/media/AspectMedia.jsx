import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

export function AspectMedia({ label = 'Media preview', ratio = '16 / 9', ...props }) { return <Box role="img" aria-label={label} sx={{ aspectRatio: ratio, display: 'grid', placeItems: 'center', bgcolor: 'primary.main', color: 'primary.contrastText', borderRadius: 2 }} {...props}><Typography>{label}</Typography></Box>; }
