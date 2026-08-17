import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

export function VideoFrame({ label = 'Video preview', poster, ...props }) { return <Box sx={{ position: 'relative', aspectRatio: '16 / 9', bgcolor: 'grey.900', color: 'common.white', display: 'grid', placeItems: 'center', borderRadius: 2 }} {...props}><video controls aria-label={label} poster={poster} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} /><Typography>{label}</Typography></Box>; }
