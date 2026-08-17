import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';

export function ConfirmPanel({ title = 'Create workshop?', open = true, onCancel, onConfirm, ...props }) { return <Dialog open={open} onClose={onCancel} {...props}><DialogTitle>{title}</DialogTitle><DialogContent>This will generate the selected assets.</DialogContent><DialogActions><Button onClick={onCancel}>Cancel</Button><Button variant="contained" onClick={onConfirm}>Confirm</Button></DialogActions></Dialog>; }
