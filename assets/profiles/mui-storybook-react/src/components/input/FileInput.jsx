import Button from '@mui/material/Button';

export function FileInput({ label = 'Choose file', accept, ...props }) { return <Button component="label" variant="outlined" {...props}>{label}<input hidden type="file" accept={accept} /></Button>; }
