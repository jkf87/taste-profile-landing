import AddRoundedIcon from '@mui/icons-material/AddRounded';
import IconButton from '@mui/material/IconButton';

export function IconAction({ label = 'Add item', ...props }) { return <IconButton aria-label={label} {...props}><AddRoundedIcon /></IconButton>; }
