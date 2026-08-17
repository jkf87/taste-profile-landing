import Avatar from '@mui/material/Avatar';
import MuiAvatarGroup from '@mui/material/AvatarGroup';

export function AvatarGroup({ names = ['Ada Lovelace', 'Grace Hopper', 'Alan Turing'], max = 4, ...props }) { return <MuiAvatarGroup max={max} {...props}>{names.map((name) => <Avatar key={name} alt={name}>{name.split(' ').map((part) => part[0]).join('')}</Avatar>)}</MuiAvatarGroup>; }
