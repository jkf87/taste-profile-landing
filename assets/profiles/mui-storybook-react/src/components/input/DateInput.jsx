import TextField from '@mui/material/TextField';

export function DateInput({ label = 'Date', ...props }) { return <TextField label={label} type="date" defaultValue="2026-09-12" slotProps={{ inputLabel: { shrink: true } }} {...props} />; }
