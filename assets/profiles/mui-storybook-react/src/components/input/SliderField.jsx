import Slider from '@mui/material/Slider';

export function SliderField({ label = 'Progress', ...props }) { return <Slider aria-label={label} defaultValue={48} valueLabelDisplay="auto" {...props} />; }
