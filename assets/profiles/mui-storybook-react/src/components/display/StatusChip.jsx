import Chip from '@mui/material/Chip';

export function StatusChip({ label = 'Ready', color = 'success', ...props }) { return <Chip label={label} color={color} {...props} />; }
