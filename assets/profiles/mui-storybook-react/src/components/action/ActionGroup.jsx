import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';

export function ActionGroup({ primaryLabel = 'Save', secondaryLabel = 'Cancel', onPrimary, onSecondary, ...props }) { return <Stack direction="row" spacing={1} {...props}><Button variant="contained" onClick={onPrimary}>{primaryLabel}</Button><Button variant="outlined" onClick={onSecondary}>{secondaryLabel}</Button></Stack>; }
