import Button from '@mui/material/Button';

export function LinkAction({ label = 'Read guide', href = '#guide', ...props }) { return <Button component="a" href={href} variant="text" {...props}>{label}</Button>; }
