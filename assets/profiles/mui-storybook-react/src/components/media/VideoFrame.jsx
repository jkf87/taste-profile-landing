import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

export function VideoFrame({ label = 'Video preview', src, poster, videoProps = {}, ...props }) { const { style: videoStyle, ...mediaProps } = videoProps; return <Box sx={{ position: 'relative', aspectRatio: '16 / 9', bgcolor: 'grey.900', color: 'common.white', display: 'grid', placeItems: 'center', borderRadius: 2, overflow: 'hidden' }} {...props}><video controls aria-label={label} src={src} poster={poster} {...mediaProps} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', ...videoStyle }} />{!src && <Typography>{label}</Typography>}</Box>; }
