import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';

export function QuoteBlock({ quote = 'Build from a clear system.', cite = 'Workshop note', ...props }) { return <Paper component="figure" variant="outlined" sx={{ p: 2, m: 0 }} {...props}><Typography component="blockquote" sx={{ m: 0 }}>“{quote}”</Typography><Typography component="figcaption" variant="caption">{cite}</Typography></Paper>; }
