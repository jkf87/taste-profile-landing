import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';

export function SkeletonCard({ width = 320, ...props }) { return <Stack aria-label="Loading card" spacing={1} width={width} {...props}><Skeleton variant="rounded" height={160} /><Skeleton width="70%" /><Skeleton width="45%" /></Stack>; }
