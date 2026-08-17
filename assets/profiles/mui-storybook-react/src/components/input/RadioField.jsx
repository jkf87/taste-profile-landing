import FormControlLabel from '@mui/material/FormControlLabel';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';

export function RadioField({ label = 'Density', options = ['Comfortable', 'Compact'], ...props }) { return <RadioGroup aria-label={label} defaultValue={options[0]} {...props}>{options.map((option) => <FormControlLabel key={option} value={option} control={<Radio />} label={option} />)}</RadioGroup>; }
