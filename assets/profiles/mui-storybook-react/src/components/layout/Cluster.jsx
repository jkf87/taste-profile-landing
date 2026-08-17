import Stack from '@mui/material/Stack';

export function Cluster({ children = ['Alpha', 'Beta', 'Gamma'], gap = 1, ...props }) { return <Stack direction="row" useFlexGap flexWrap="wrap" gap={gap} {...props}>{children}</Stack>; }
