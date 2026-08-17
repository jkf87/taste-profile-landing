import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

export function Figure({ label = 'System diagram', caption = 'Generated locally', ...props }) { return <Box component="figure" sx={{ m: 0 }} {...props}><Box role="img" aria-label={label} sx={{ aspectRatio: '3 / 2', bgcolor: 'grey.200', borderRadius: 2 }} /><Typography component="figcaption" variant="caption">{caption}</Typography></Box>; }
