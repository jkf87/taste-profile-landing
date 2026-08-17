import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';

export function SwitchField({ label = 'Enable preview', ...props }) { return <FormControlLabel control={<Switch {...props} />} label={label} />; }
