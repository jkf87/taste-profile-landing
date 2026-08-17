import Button from '@mui/material/Button';

export function SecondaryAction({ label = 'Learn more', ...props }) { return <Button variant="outlined" {...props}>{label}</Button>; }
