import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';

export function ImageCard({ title = 'Design direction', description = 'A local placeholder keeps the story deterministic.', ...props }) { return <Paper component="article" variant="outlined" sx={{ overflow: 'hidden' }} {...props}><Box role="img" aria-label={`${title} placeholder`} sx={{ aspectRatio: '4 / 3', bgcolor: 'secondary.main' }} /><Box sx={{ p: 2 }}><Typography variant="h6">{title}</Typography><Typography variant="body2" color="text.secondary">{description}</Typography></Box></Paper>; }
