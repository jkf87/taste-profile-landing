import Backdrop from '@mui/material/Backdrop';
import CircularProgress from '@mui/material/CircularProgress';

export function ProgressOverlay({ label = 'Working', open = true, ...props }) { return <Backdrop open={open} aria-label={label} sx={{ color: 'common.white', position: 'absolute' }} {...props}><CircularProgress color="inherit" /></Backdrop>; }
