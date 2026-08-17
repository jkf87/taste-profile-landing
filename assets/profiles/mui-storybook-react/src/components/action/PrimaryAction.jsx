import Button from '@mui/material/Button';

export function PrimaryAction({ label = 'Continue', ...props }) { return <Button variant="contained" {...props}>{label}</Button>; }
