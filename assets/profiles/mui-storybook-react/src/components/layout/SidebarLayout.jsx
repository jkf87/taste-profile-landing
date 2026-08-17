import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';

export function SidebarLayout({ sidebar = 'Sidebar', children = 'Main content', ...props }) { return <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'minmax(180px, 280px) minmax(0, 1fr)' }, gap: 2 }} {...props}><Paper component="aside" sx={{ p: 2 }}>{sidebar}</Paper><Paper component="section" sx={{ p: 2 }}>{children}</Paper></Box>; }
