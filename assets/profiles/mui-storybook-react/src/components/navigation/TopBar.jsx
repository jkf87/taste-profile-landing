import AppBar from '@mui/material/AppBar';
import Button from '@mui/material/Button';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';

export function TopBar({ title = 'Taste Profile', actionLabel = 'Sign in', ...props }) { return <AppBar position="static" color="transparent" elevation={0} {...props}><Toolbar><Typography fontWeight={800} sx={{ flexGrow: 1 }}>{title}</Typography><Button>{actionLabel}</Button></Toolbar></AppBar>; }
