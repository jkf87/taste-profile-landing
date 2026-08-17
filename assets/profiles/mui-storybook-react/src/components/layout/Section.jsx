import Box from '@mui/material/Box';

export function Section({ children = 'Section content', ...props }) { return <Box component="section" sx={{ py: 4 }} {...props}>{children}</Box>; }
