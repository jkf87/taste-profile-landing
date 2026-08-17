import Box from '@mui/material/Box';

export function ScrollArea({ children = 'Scrollable content', maxHeight = 160, ...props }) { return <Box tabIndex={0} role="region" aria-label="Scrollable content" sx={{ maxHeight, overflow: 'auto', p: 2, border: '1px solid', borderColor: 'divider' }} {...props}>{children}</Box>; }
