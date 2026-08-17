import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';

export function BreadcrumbNav({ items = [['Home', '#home'], ['Workshop', '#workshop']], current = 'Components', ...props }) { return <Breadcrumbs aria-label="Breadcrumb" {...props}>{items.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}<Typography aria-current="page">{current}</Typography></Breadcrumbs>; }
