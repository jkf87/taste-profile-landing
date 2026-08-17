import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';

export function ToastNotice({ label = 'Saved', open = true, onClose, ...props }) { return <Snackbar open={open} onClose={onClose} {...props}><Alert severity="success" onClose={onClose}>{label}</Alert></Snackbar>; }
