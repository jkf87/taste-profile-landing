import TextField from '@mui/material/TextField';

export function TextInput({ label = 'Name', ...props }) { return <TextField label={label} {...props} />; }
