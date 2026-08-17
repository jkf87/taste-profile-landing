import TextField from '@mui/material/TextField';

export function SearchInput({ label = 'Search', ...props }) { return <TextField label={label} type="search" {...props} />; }
