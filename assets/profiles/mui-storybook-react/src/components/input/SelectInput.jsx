import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';

export function SelectInput({ label = 'Category', options = ['Design', 'Development'], ...props }) { return <TextField select label={label} defaultValue={options[0]} {...props}>{options.map((option) => <MenuItem key={option} value={option}>{option}</MenuItem>)}</TextField>; }
