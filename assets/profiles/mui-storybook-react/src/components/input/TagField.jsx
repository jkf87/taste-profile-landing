import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';

export function TagField({ label = 'Tags', options = ['MUI', 'Storybook', 'Vitest'], ...props }) { return <Autocomplete multiple freeSolo options={options} defaultValue={[options[0]]} renderInput={(params) => <TextField {...params} label={label} />} {...props} />; }
