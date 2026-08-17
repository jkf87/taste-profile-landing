import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';

export function SideNav({ label = 'Section navigation', items = ['Overview', 'Components', 'Rules'], active = 0, ...props }) { return <Stack component="nav" aria-label={label} spacing={0.5} {...props}>{items.map((item, index) => <Button key={item} variant={index === active ? 'contained' : 'text'}>{item}</Button>)}</Stack>; }
