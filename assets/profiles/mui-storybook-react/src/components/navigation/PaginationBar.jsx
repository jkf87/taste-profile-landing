import Pagination from '@mui/material/Pagination';

export function PaginationBar({ label = 'Result pages', count = 5, ...props }) { return <Pagination aria-label={label} count={count} {...props} />; }
