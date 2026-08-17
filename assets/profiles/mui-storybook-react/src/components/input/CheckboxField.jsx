import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';

export function CheckboxField({ label = 'Include stories', ...props }) { return <FormControlLabel control={<Checkbox {...props} />} label={label} />; }
