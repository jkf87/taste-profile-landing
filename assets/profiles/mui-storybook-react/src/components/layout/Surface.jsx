import Paper from '@mui/material/Paper';

export function Surface({ children = 'Surface content', outlined = true, ...props }) { return <Paper variant={outlined ? 'outlined' : 'elevation'} sx={{ p: 2 }} {...props}>{children}</Paper>; }
